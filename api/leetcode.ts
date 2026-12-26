import type { VercelRequest, VercelResponse } from '@vercel/node';

interface SubmissionCount {
  difficulty: string;
  count: number;
}

interface LeetCodeStats {
  username: string;
  totalSolved: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  ranking?: number | null;
  lastSynced: string;
  source: string;
}

interface ApiResponse {
  ok: boolean;
  data?: LeetCodeStats;
  error?: string;
  cached?: boolean;
}

const GRAPHQL_QUERY = `
query userProfile($username: String!) {
  matchedUser(username: $username) {
    username
    profile {
      ranking
    }
    submitStats {
      acSubmissionNum {
        difficulty
        count
      }
    }
  }
}
`;

// Simple in-memory cache (persists across warm container invocations)
// TTL: 30 minutes = 1800000 ms
const CACHE_TTL_MS = 30 * 60 * 1000;
const cache = new Map<string, { data: ApiResponse; expiry: number }>();

function getCached(key: string): ApiResponse | null {
  const entry = cache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiry) {
    cache.delete(key);
    return null;
  }
  return { ...entry.data, cached: true };
}

function setCached(key: string, data: ApiResponse): void {
  cache.set(key, { data: { ...data, cached: false }, expiry: Date.now() + CACHE_TTL_MS });
}

function validateUsername(username: string | undefined): string | null {
  if (!username || typeof username !== 'string') return null;
  const trimmed = username.trim();
  if (!trimmed) return null;
  // LeetCode usernames: alphanumeric, underscores, hyphens, 3-50 chars
  if (!/^[a-zA-Z0-9_-]{3,50}$/.test(trimmed)) return null;
  return trimmed;
}

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
): Promise<void> {
  // Only allow GET
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ ok: false, error: 'Method not allowed. Use GET.' });
  }

  const username = validateUsername(req.query.username as string | undefined);
  if (!username) {
    return res.status(400).json({ ok: false, error: 'Invalid or missing username parameter.' });
  }

  const cacheKey = `leetcode:${username.toLowerCase()}`;
  const cached = getCached(cacheKey);
  if (cached) {
    res.setHeader('Cache-Control', 'public, max-age=1800, stale-while-revalidate=3600');
    return res.status(200).json(cached);
  }

  try {
    const graphqlResponse = await fetch('https://leetcode.com/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Origin': 'https://leetcode.com',
        'Referer': `https://leetcode.com/u/${username}/`,
        'User-Agent': 'Mozilla/5.0 (compatible; ShravanPortfolio/1.0)',
      },
      body: JSON.stringify({
        query: GRAPHQL_QUERY,
        variables: { username },
      }),
      // 10 second upstream timeout
      signal: AbortSignal.timeout(10000),
    });

    if (!graphqlResponse.ok) {
      const errRes: ApiResponse = {
        ok: false,
        error: `LeetCode API returned HTTP ${graphqlResponse.status}`,
      };
      setCached(cacheKey, errRes);
      res.setHeader('Cache-Control', 'public, max-age=300');
      return res.status(graphqlResponse.status).json(errRes);
    }

    const result = await graphqlResponse.json();

    if (result.errors || !result.data?.matchedUser) {
      const errRes: ApiResponse = {
        ok: false,
        error: result.errors?.[0]?.message || 'LeetCode user not found or API error.',
      };
      setCached(cacheKey, errRes);
      res.setHeader('Cache-Control', 'public, max-age=300');
      return res.status(404).json(errRes);
    }

    const user = result.data.matchedUser;
    const acList: SubmissionCount[] = user.submitStats?.acSubmissionNum || [];

    const stats: LeetCodeStats = {
      username: user.username,
      totalSolved: acList.find(s => s.difficulty === 'All')?.count ?? 0,
      easySolved: acList.find(s => s.difficulty === 'Easy')?.count ?? 0,
      mediumSolved: acList.find(s => s.difficulty === 'Medium')?.count ?? 0,
      hardSolved: acList.find(s => s.difficulty === 'Hard')?.count ?? 0,
      ranking: user.profile?.ranking ?? null,
      lastSynced: new Date().toISOString(),
      source: 'leetcode.com/graphql',
    };

    const response: ApiResponse = { ok: true, data: stats };
    setCached(cacheKey, response);

    res.setHeader('Cache-Control', 'public, max-age=1800, stale-while-revalidate=3600');
    return res.status(200).json(response);
  } catch (err: unknown) {
    const isAbort = err instanceof Error && err.name === 'AbortError';
    const errRes: ApiResponse = {
      ok: false,
      error: isAbort
        ? 'Request to LeetCode timed out. Please try again.'
        : err instanceof Error ? err.message : 'Unknown error fetching LeetCode data.',
    };
    setCached(cacheKey, errRes);
    res.setHeader('Cache-Control', 'public, max-age=300');
    return res.status(502).json(errRes);
  }
}
