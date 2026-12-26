import { useEffect, useState, type ReactNode } from 'react';
import {
  ArrowLeft, ArrowRight, ArrowUpRight, Award, BookOpen, Check, ChevronRight, Code2, Compass,
  Copy, Cpu, ExternalLink, FileText, Github, GraduationCap, Home, Layers, Linkedin, Mail, Menu,
  Network, Play, RefreshCw, Rocket, ShieldCheck, Sparkles, Star, Terminal, Trophy, X, Zap,
} from 'lucide-react';
import { EMAIL, GITHUB, LINKEDIN, NEXORA_DEVPOST, NEXORA_GITHUB, NEXORA_LIVE, LEETCODE_91, projects, skillGroups, honors, type Project } from './data';

type Page = 'home' | 'projects' | 'nexora' | 'about' | 'contact';

interface LeetCodeStats {
  username: string;
  totalSolved: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  ranking: number | null;
  lastSynced: string;
  source: string;
}

function formatRelative(iso: string): string {
  try {
    const d = new Date(iso);
    const now = new Date();
    const diffMs = now.getTime() - d.getTime();
    const diffMin = Math.floor(diffMs / 60000);
    if (diffMin < 1) return 'just now';
    if (diffMin < 60) return `${diffMin} min ago`;
    const diffHr = Math.floor(diffMin / 60);
    if (diffHr < 24) return `${diffHr} hr ago`;
    const diffDay = Math.floor(diffHr / 24);
    return `${diffDay} day${diffDay > 1 ? 's' : ''} ago`;
  } catch {
    return 'recently';
  }
}
const NAV: { id: Page; label: string; short: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Home', short: 'Home', icon: Home },
  { id: 'projects', label: 'Projects', short: 'Worlds', icon: Rocket },
  { id: 'about', label: 'About & Skills', short: 'Skills', icon: Layers },
  { id: 'contact', label: 'Contact', short: 'Say Hi', icon: Mail },
];

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver((entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }), { threshold: 0.08 });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  });
}
function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`reveal ${className}`}>{children}</div>;
}
function Badge({ children, tone = '' }: { children: ReactNode; tone?: string }) {
  return <span className={`badge ${tone}`}>{children}</span>;
}

function Header({ page, go }: { page: Page; go: (p: Page) => void }) {
  const [open, setOpen] = useState(false);
  const active = page === 'nexora' ? 'projects' : page;
  return (
    <header className="topbar">
      <div className="wrap topbar-in">
        <button className="logo" onClick={() => go('home')} aria-label="Shravan.world — go to home">
          <span className="logo-badge"><Rocket size={19} /></span> Shravan.world
        </button>
        <nav className="pill-nav" aria-label="Main navigation">
          {NAV.map(n => <button key={n.id} className={active === n.id ? 'active' : ''} onClick={() => go(n.id)} aria-current={active === n.id ? 'page' : undefined}>{n.label}</button>)}
        </nav>
        <span className="avail"><span className="live-dot" /> Open to Internships</span>
        <a className="icon-btn" href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub — Shravan2307"><Code2 size={18} /></a>
        <button className="icon-btn menu-btn" onClick={() => setOpen(v => !v)} aria-label="Toggle menu" aria-expanded={open}>{open ? <X size={19} /> : <Menu size={19} />}</button>
      </div>
      {open && (
        <div className="mobile-menu">
          {NAV.map(n => <button key={n.id} className={active === n.id ? 'active' : ''} onClick={() => { go(n.id); setOpen(false); }}>{n.label}<ArrowUpRight size={16} /></button>)}
        </div>
      )}
    </header>
  );
}

function Footer({ go }: { go: (p: Page) => void }) {
  return (
    <footer className="site">
      <div className="wrap footer-in">
        <span>Shravan · VIT Chennai · Crafted as an illustrated digital playground</span>
        <nav aria-label="Footer">
          <a href={GITHUB} target="_blank" rel="noreferrer">GitHub</a>
          <a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={`mailto:${EMAIL}`}>Email</a>
          <button className="case-link" onClick={() => go('home')}>Back to top ↑</button>
        </nav>
      </div>
    </footer>
  );
}

function Dock({ page, go }: { page: Page; go: (p: Page) => void }) {
  const active = page === 'nexora' ? 'projects' : page;
  return (
    <nav className="mobile-dock" aria-label="Mobile navigation">
      {NAV.map(n => { const Icon = n.icon; return <button key={n.id} className={`dock-item ${active === n.id ? 'active' : ''}`} onClick={() => go(n.id)}><Icon size={19} /><span>{n.short}</span></button>; })}
    </nav>
  );
}

function ArchitectureRow({ items }: { items: Project['architecture'] }) {
  if (!items) return null;
  return (
    <div className="arch-row" aria-hidden="true">
      {items.map((a, i) => (
        <span key={a.title} style={{ display: 'contents' }}>
          <span className="arch-node"><small className="mono">{a.label}</small><b>{a.title}</b><small>{a.detail}</small></span>
          {i < items.length - 1 && <span className="arch-arrow"><ChevronRight size={18} /></span>}
        </span>
      ))}
    </div>
  );
}

function ProjectCard({ p, go, wide = false }: { p: Project; go: (page: Page) => void; wide?: boolean }) {
  const isNexora = p.id === 'nexora';
  return (
    <article className={`sticker project-card tone-${p.tone} ${wide ? 'wide' : ''}`}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap', alignItems: 'flex-start' }}>
          <span className="badge">{p.planet}</span>
          {p.status && <span className="planet-label" style={{ color: '#006D36' }}>{p.status}</span>}
        </div>
        <h3>{p.title}</h3>
        <p>{p.blurb}</p>
        {p.image && !wide && <img className="project-img" src={p.image} alt={p.imageAlt ?? ''} loading="lazy" />}
        {p.architecture && <ArchitectureRow items={p.architecture} />}
        {p.contribution && (
          <ul className="contrib">
            {p.contribution.map(c => <li key={c}><Check size={15} />{c}</li>)}
          </ul>
        )}
        <div className="chip-row" style={{ marginBottom: 14 }}>{p.stack.map(s => <span className="tag-chip" key={s}>{s}</span>)}</div>
        <div className="spacer" />
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
          {isNexora && <button className="btn btn-primary btn-sm" onClick={() => go('nexora')}>Read Case Study <ArrowRight size={15} /></button>}
          {p.href && <a className="btn btn-sm" href={p.href} target="_blank" rel="noreferrer">{p.hrefLabel ?? 'View'} <ArrowUpRight size={15} /></a>}
          {!isNexora && !p.href && <span className="mono" style={{ fontSize: 12.5, color: 'var(--muted)' }}>Case study coming soon</span>}
        </div>
      </div>
      {p.image && wide && (
        <div className="wide-media"><img className="project-img" style={{ marginBottom: 0 }} src={p.image} alt={p.imageAlt ?? ''} loading="lazy" /></div>
      )}
    </article>
  );
}

function GssocAndHello({ go }: { go: (p: Page) => void }) {
  return (
    <section aria-label="Achievements and contact preview">
      <div className="wrap">
        <div className="gssoc-grid">
          <Reveal>
            <div className="sticker gssoc-card">
              <span className="eyebrow">Achievement Adventure</span>
              <h3>GirlScript Summer of Code 2026</h3>
              <p>Ranked Top 2% globally while collaborating on open-source repositories alongside studies at VIT Chennai. Figures are user-reported from the GSSoC 2026 leaderboard.</p>
              <div className="stat-row">
                <div className="stat-box"><b style={{ color: '#00668A' }}>#536</b><small>Global Rank</small></div>
                <div className="stat-box"><b style={{ color: '#A43073' }}>7,720</b><small>Points</small></div>
                <div className="stat-box"><b style={{ color: '#006D36' }}>42</b><small>Merged PRs</small></div>
                <div className="stat-box"><b>12</b><small>Badges</small></div>
              </div>
              <div style={{ marginTop: 18, display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
                <a className="btn btn-sm" href="https://github.com/dhairyagothi/100_days_100_web_project/pull/7232" target="_blank" rel="noreferrer">Featured merged PR #7232 <ArrowUpRight size={14} /></a>
                <span className="mono" style={{ fontSize: 12, color: 'var(--muted)' }}>Particle Physics + Web Audio Synth Pipeline · 100 Days 100 Web Projects</span>
              </div>
            </div>
          </Reveal>
          <Reveal>
            <div className="sticker hello-card">
              <span className="eyebrow" style={{ color: '#00668A' }}>Say Hello</span>
              <h3>Let’s build something playful &amp; useful.</h3>
              <p>Open to software engineering internships, AI product collaborations, and hackathon teams.</p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <button className="btn btn-berry" onClick={() => go('contact')}><Mail size={16} /> Send a Note</button>
                <a className="btn" href={GITHUB} target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function HomePage({ go }: { go: (p: Page) => void }) {
  const nexora = projects.find(p => p.id === 'nexora')!;
  const novakin = projects.find(p => p.id === 'novakinmind')!;
  return (
    <>
      <section style={{ paddingTop: 28 }}>
        <div className="wrap">
          <div className="hero-grid">
            <Reveal>
              <div className="sticker hero-card">
                <div className="hero-badges">
                  <Badge tone="badge-yellow"><Sparkles size={13} /> VIT Chennai · B.Tech CS</Badge>
                  <Badge tone="badge-lav"><Trophy size={13} /> GSSoC ’26 Top 2% · Rank #536</Badge>
                </div>
                <h1>Hey! I’m Shravan</h1>
                <p className="tagline">I turn curious ideas into real-world technology.</p>
                <p className="lede">Welcome to my illustrated digital playground! I build adaptive AI learning worlds, cloud infrastructure, and safety-first apps — pairing playful storytelling with solid engineering.</p>
                <div className="hero-actions">
                  <button className="btn btn-primary" onClick={() => go('projects')}><Compass size={17} /> Explore Projects</button>
                  <button className="btn btn-yellow" onClick={() => go('about')}><Star size={16} /> About Me</button>
                </div>
                <div className="hero-socials">
                  <a className="btn btn-sm" href={GITHUB} target="_blank" rel="noreferrer"><Github size={15} /> GitHub /Shravan2307</a>
                  <a className="btn btn-sm" href={LINKEDIN} target="_blank" rel="noreferrer"><Linkedin size={15} /> LinkedIn</a>
                  <span className="badge badge-green"><span className="live-dot" /> Open to learning &amp; collaboration · India</span>
                </div>
              </div>
            </Reveal>
            <Reveal>
              <div className="sticker mascot-card tone-sky">
                <div className="mascot-top">
                  <Badge><Sparkles size={13} /> Mascot Companion</Badge>
                  <span className="star-btn" aria-hidden="true"><Star size={16} fill="currentColor" /></span>
                </div>
                <div className="mascot-stage">
                  <img src="/assets/mascot.webp" alt="Shravan’s 3D mascot — a cute astronaut robot with goggles and a backpack, waving and holding a glowing planet" width={900} height={811} fetchPriority="high" />
                </div>
                <div className="mascot-foot">
                  <div><b>Currently Building</b><small>Nexora &amp; NovakinMind AI Worlds</small></div>
                  <span className="active-pill">Active</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section aria-label="Featured projects">
        <div className="wrap">
          <div className="section-head universe-head">
            <div>
              <Badge tone="badge-pink">Featured Worlds</Badge>
              <h2 style={{ marginTop: 12 }}>Project Universe</h2>
            </div>
            <button className="btn" onClick={() => go('projects')}>View All Worlds <ArrowRight size={16} /></button>
          </div>
          <Reveal>
            <div className="sticker featured-card tone-lavender">
              <div className="featured-copy">
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <Badge tone="badge-yellow">Featured Project</Badge>
                  <Badge>Adaptive AI &amp; Diagnostics</Badge>
                </div>
                <h3>Nexora</h3>
                <p>{nexora.blurb}</p>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <a className="btn btn-primary" href={NEXORA_LIVE} target="_blank" rel="noreferrer"><Play size={16} /> Live Demo</a>
                  <button className="btn" onClick={() => go('nexora')}><BookOpen size={16} /> Read Case Study</button>
                  <a className="btn" href={NEXORA_GITHUB} target="_blank" rel="noreferrer"><Github size={15} /> GitHub</a>
                  <a className="btn" href={NEXORA_DEVPOST} target="_blank" rel="noreferrer">Devpost <ExternalLink size={15} /></a>
                </div>
              </div>
              <div className="featured-media">
                <img src="/assets/nexora-world.jpg" alt={nexora.imageAlt} loading="lazy" />
              </div>
            </div>
          </Reveal>
          <div className="project-grid">
            <Reveal>
              <article className="sticker project-card tone-green" style={{ height: '100%' }}>
                <span className="planet-label" style={{ color: '#006D36' }}>Children’s EdTech · AI</span>
                <h3>{novakin.title}</h3>
                <p>{novakin.blurb}</p>
                {novakin.image && <img className="project-img" src={novakin.image} alt={novakin.imageAlt} loading="lazy" />}
                <div className="spacer" />
                <button className="case-link" onClick={() => go('projects')}>Explore {novakin.title} →</button>
              </article>
            </Reveal>
            <Reveal>
              <article className="sticker project-card" style={{ height: '100%' }}>
                <span className="planet-label">Start exploring</span>
                <h3>Every project lives on its own planet</h3>
                <p>Trust &amp; checkout safety, cloud load balancing, resource optimization, aerospace coordination, and open-source work — each with its own visual identity and engineering story.</p>
                <div className="spacer" />
                <button className="btn btn-yellow btn-sm" onClick={() => go('projects')}><Rocket size={15} /> Enter the Project Universe</button>
              </article>
            </Reveal>
          </div>
        </div>
      </section>
      <GssocAndHello go={go} />
    </>
  );
}

const FILTERS = [
  { id: 'all', label: 'All Worlds' },
  { id: 'ai', label: 'AI & Learning' },
  { id: 'trust', label: 'Trust & Safety' },
  { id: 'cloud', label: 'Cloud & Aerospace' },
] as const;
type FilterId = typeof FILTERS[number]['id'];

function ProjectsPage({ go }: { go: (p: Page) => void }) {
  const [filter, setFilter] = useState<FilterId>('all');
  const nexora = projects.find(p => p.id === 'nexora')!;
  const rest = projects.filter(p => p.id !== 'nexora' && (filter === 'all' || p.category === filter));
  const showNexora = filter === 'all' || filter === 'ai';
  return (
    <section style={{ paddingTop: 30 }}>
      <div className="wrap">
        <Badge tone="badge-sky">{projects.length} Interactive Worlds</Badge>
        <div className="section-head" style={{ marginTop: 16 }}>
          <h2>Project Universe</h2>
          <p>Every project lives on its own planet with a distinct visual identity, real engineering architecture, and a full story behind why it exists.</p>
        </div>
        <div className="filters" role="group" aria-label="Filter projects by category">
          {FILTERS.map(f => (
            <button key={f.id} className={`filter-btn ${filter === f.id ? 'active' : ''}`} onClick={() => setFilter(f.id)} aria-pressed={filter === f.id}>
              {f.label}{f.id === 'all' ? ` (${projects.length})` : ''}
            </button>
          ))}
        </div>

        {showNexora && (
          <Reveal>
            <div className="sticker featured-card tone-lavender" style={{ marginBottom: 26 }}>
              <div className="featured-copy">
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <Badge tone="badge-yellow">Featured Spotlight</Badge>
                  <Badge>Adaptive AI &amp; Diagnostics</Badge>
                </div>
                <h3>Nexora</h3>
                <p>An AI-powered adaptive learning and misconception diagnosis platform that pinpoints where a learner’s mental model breaks and transforms static study material into personalized, interactive learning journeys.</p>
                <div className="chip-row">{nexora.stack.map(s => <span className="chip" key={s}>{s}</span>)}</div>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <a className="btn btn-primary" href={NEXORA_LIVE} target="_blank" rel="noreferrer"><Play size={16} /> Live Demo</a>
                  <button className="btn" onClick={() => go('nexora')}>Read Full Case Study <ArrowRight size={16} /></button>
                  <a className="btn" href={NEXORA_GITHUB} target="_blank" rel="noreferrer"><Github size={15} /> GitHub</a>
                  <a className="btn" href={NEXORA_DEVPOST} target="_blank" rel="noreferrer">View on Devpost <ExternalLink size={15} /></a>
                </div>
              </div>
              <div className="featured-media"><img src="/assets/nexora-world.jpg" alt={nexora.imageAlt} loading="lazy" /></div>
            </div>
          </Reveal>
        )}

        {rest.length === 0 && !showNexora && <p style={{ fontWeight: 700, color: 'var(--muted)' }}>No worlds in this category yet — check back soon.</p>}
        <div className="project-grid">
          {rest.map(p => (
            <Reveal key={p.id}>
              <ProjectCard p={p} go={go} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function NexoraPage({ go }: { go: (p: Page) => void }) {
  const nexora = projects.find(p => p.id === 'nexora')!;
  return (
    <section style={{ paddingTop: 28 }}>
      <div className="wrap">
        <button className="back-btn" onClick={() => go('projects')}><ArrowLeft size={16} /> Back to Project Universe</button>
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: -56, marginBottom: 14 }}><Badge tone="badge-yellow">Featured Case Study</Badge></div>
        <Reveal>
          <div className="sticker case-hero tone-lavender">
            <div>
              <span className="eyebrow" style={{ color: '#674BB5' }}>AI Adaptive Learning &amp; Misconception Diagnosis</span>
              <h2>Nexora</h2>
              <p>{nexora.description}</p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 20 }}>
                <a className="btn btn-primary" href={NEXORA_LIVE} target="_blank" rel="noreferrer"><Play size={15} /> Live Demo</a>
                <a className="btn" href={NEXORA_GITHUB} target="_blank" rel="noreferrer"><Github size={15} /> GitHub Repository</a>
                <a className="btn" href={NEXORA_DEVPOST} target="_blank" rel="noreferrer">Devpost Submission <ExternalLink size={15} /></a>
              </div>
              <p className="mono" style={{ fontSize: 12, color: 'var(--muted)', marginTop: 14 }}>github.com/Shravan2307/Nexora · nexora-learning-hub-2026.vercel.app</p>
            </div>
            <img src="/assets/nexora-world.jpg" alt={nexora.imageAlt} />
          </div>
        </Reveal>

        <div className="case-duo">
          <Reveal><div className="sticker case-box">
            <Badge tone="badge-pink">01 · Problem Statement</Badge>
            <h3>Static curricula leave learners behind</h3>
            <p>{nexora.problem}</p>
          </div></Reveal>
          <Reveal><div className="sticker case-box">
            <Badge tone="badge-sky">02 · Proposed Solution</Badge>
            <h3>Adaptive pathways &amp; misconception diagnosis</h3>
            <p>{nexora.solution}</p>
          </div></Reveal>
        </div>

        <Reveal>
          <div className="sticker case-box" style={{ marginTop: 22 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
              <div>
                <span className="eyebrow" style={{ color: '#00668A' }}>System Blueprint</span>
                <h3 style={{ fontSize: 28, marginTop: 8 }}>Technical Architecture &amp; AI Implementation</h3>
              </div>
              <Badge tone="badge-yellow">Verify Stack from Devpost</Badge>
            </div>
            <div className="arch-cards">
              {nexora.architecture?.map((a, i) => (
                <div className="arch-card" key={a.title}>
                  {i === 0 ? <Layers size={20} color="#00668A" /> : i === 1 ? <Cpu size={20} color="#674BB5" /> : <Network size={20} color="#006D36" />}
                  <h4>{a.title}</h4><p>{a.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="case-duo">
          <Reveal><div className="sticker case-box tone-green">
            <h3>Challenges, Process &amp; Testing</h3>
            <ul className="contrib">
              {nexora.contribution?.map(c => <li key={c}><Check size={16} />{c}</li>)}
              <li><Check size={16} />Exact benchmark metrics &amp; contributor split to be populated from the Devpost submission.</li>
            </ul>
          </div></Reveal>
          <Reveal><div className="sticker case-box tone-yellow">
            <h3>Demo Video &amp; Screenshots</h3>
            <p>Dedicated media stage for the product walkthrough video and annotated UI screenshots from the Devpost submission.</p>
            <div className="demo-stage"><Play size={18} style={{ verticalAlign: '-3px', marginRight: 8 }} />Demo Walkthrough Stage</div>
            <div style={{ marginTop: 16, display: 'flex', gap: 10, flexWrap: 'wrap' }}><a className="btn btn-primary btn-sm" href={NEXORA_LIVE} target="_blank" rel="noreferrer"><Play size={14} /> Try Live Demo</a><a className="btn btn-sm" href={NEXORA_GITHUB} target="_blank" rel="noreferrer"><Github size={14} /> GitHub Repository</a><a className="btn btn-sm" href={NEXORA_DEVPOST} target="_blank" rel="noreferrer">Watch on Devpost <ArrowUpRight size={14} /></a></div>
          </div></Reveal>
        </div>
      </div>
    </section>
  );
}

function LeetCodeSection() {
  const [stats, setStats] = useState<LeetCodeStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const fetchStats = async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/leetcode?username=shravanpatel2025`, {
        headers: { Accept: 'application/json' },
        cache: 'no-store',
      });
      const json = await res.json();
      if (!json.ok || !json.data) {
        throw new Error(json.error || 'Failed to load LeetCode statistics.');
      }
      setStats(json.data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Unknown error loading LeetCode data.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return (
    <section aria-label="LeetCode Coding Journey" className="lc-section">
      <div className="wrap">
        <div className="lc-header reveal">
          <div className="lc-eyebrow">My LeetCode Journey</div>
          <h2>LeetCode Achievements & Coding Progress</h2>
          <p className="lc-note">Every problem solved is another step towards becoming a better problem solver.</p>
        </div>

        {error ? (
          <div className="lc-error reveal">
            <span className="lc-error-icon">&#x26A0;</span>
            <div>
              <h3>Unable to sync LeetCode statistics</h3>
              <p>{error}</p>
              <button className="btn btn-primary btn-sm" onClick={() => fetchStats(true)}>
                {refreshing ? <RefreshCw size={14} /> : <RefreshCw size={14} />} Retry
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="lc-dashboard reveal">
              <div className="lc-card lc-hero-card">
                <div className="lc-stat-group">
                  <span className="lc-number">{stats?.totalSolved ?? 0}</span>
                  <span className="lc-label">Problems Solved</span>
                </div>
                <span className="lc-source">
                  {stats ? `Live from LeetCode · Last synced ${formatRelative(stats.lastSynced)}` : 'Loading…'}
                </span>
                <div className="lc-progress-visual" aria-hidden="true">
                  <div className="lc-window">
                    <div className="lc-bar">
                      <span className="lc-dot lc-dot-pink" />
                      <span className="lc-dot lc-dot-yellow" />
                      <span className="lc-dot lc-dot-green" />
                    </div>
                    <div className="lc-code">
                      <div className="lc-line"><span className="tc-kw">const</span> <span className="tc-fn">journey</span> = <span className="tc-num">{stats?.totalSolved ?? 0}</span>;</div>
                      <div className="lc-line"><span className="tc-cmt">// problems solved &amp; counting</span></div>
                      <div className="lc-line">{'}'}</div>
                      <div className="lc-cursor" />
                    </div>
                  </div>
                  <div className="lc-orbs">
                    <span className="lc-orb lc-orb-lav" />
                    <span className="lc-orb lc-orb-pink" />
                    <span className="lc-orb lc-orb-yellow" />
                    <span className="lc-orb lc-orb-green" />
                  </div>
                  <Code2 size={20} className="lc-icon" />
                </div>
              </div>
              <div className="lc-diff-grid">
                {[
                  { label: 'Total', value: stats?.totalSolved ?? 0, tone: 'green' },
                  { label: 'Easy', value: stats?.easySolved ?? 0, tone: 'yellow' },
                  { label: 'Medium', value: stats?.mediumSolved ?? 0, tone: 'pink' },
                  { label: 'Hard', value: stats?.hardSolved ?? 0, tone: 'green' },
                ].map(d => (
                  <div key={d.label} className={`lc-diff-card tone-${d.tone}`}>
                    <span className="lc-diff-label">{d.label}</span>
                    <span className="lc-diff-value">{d.value}</span>
                    <span className="lc-diff-note">{d.label === 'Total' ? 'Live from LeetCode' : 'Difficulty breakdown'}</span>
                  </div>
                ))}
                <a className="lc-profile-link" href="https://leetcode.com/progress/?date=2026-10-03" target="_blank" rel="noreferrer">
                  <span className="lc-profile-text">View My LeetCode Progress <ArrowUpRight size={14} /></span>
                </a>
              </div>
              {loading && <div className="lc-loading">Synchronizing with LeetCode…</div>}
            </div>

            <div className="lc-journey reveal">
              <div className="lc-milestones">
                <h3>Coding Milestones</h3>
                <div className="lc-milestone-track">
                  <div className="lc-milestone">
                    <span className="lc-milestone-number">{stats?.totalSolved ?? 0}</span>
                    <span className="lc-milestone-label">Problems solved (live from LeetCode)</span>
                  </div>
                  <div className="lc-milestone lc-milestone-pending">
                    <span className="lc-milestone-number">—</span>
                    <span className="lc-milestone-label">Next milestone · auto-tracked after Progress page integration</span>
                  </div>
                </div>
              </div>
              <div className="lc-recent">
                <h3>Recent Problem History</h3>
                <div className="lc-history-list">
                  <div className="lc-empty">Solved problems will appear here automatically once the Progress page integration is built.<br /><br />No problem history is assumed or displayed until it can be verified.</div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

function AboutPage({ go }: { go: (p: Page) => void }) {
  return (
    <>
      <section style={{ paddingTop: 30 }}>
        <div className="wrap">
          <Reveal>
            <div className="sticker about-card">
              <Badge tone="badge-pink">About Me</Badge>
              <h2>Curious builder at VIT Chennai</h2>
              <p>I’m Shravan, a computer science student at VIT Chennai who loves turning curious questions into working software — whether that’s an AI learning companion, a safety-first app, or cloud load-balancing experiments.</p>
              <p>I enjoy understanding how systems behave under the hood: where requests travel, how state is coordinated, why models make particular decisions, and what happens when things fail. I learn best by building, testing, reading existing code, and working through problems that don’t have an obvious answer on the first try.</p>
              <div className="about-duo">
                <div className="mini-box" style={{ background: 'var(--sky-soft)' }}>
                  <b>How I Solve Problems</b>
                  <p>Start with the human story, prototype quickly, and back every playful interface with reliable engineering.</p>
                </div>
                <div className="mini-box" style={{ background: 'var(--yellow-soft)' }}>
                  <b>Currently Exploring</b>
                  <p>Adaptive AI systems, interactive web storytelling, and open-source collaboration.</p>
                </div>
              </div>
              <div style={{ marginTop: 22, display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
                <Badge tone="badge-sky">VIT Chennai · Open Source Contributor</Badge>
                <span className="mono" style={{ fontSize: 12.5, color: 'var(--muted)' }}>“Understand the codebase. Make the change useful. Prove it with tests.”</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-label="Skills Garden" style={{ paddingTop: 10 }}>
        <div className="wrap">
          <div className="section-head">
            <Badge tone="badge-green">Illustrated Ecosystem</Badge>
            <h2 style={{ marginTop: 12 }}>Skills Garden</h2>
            <p>Five living habitats organized by domain — no arbitrary progress bars, just verified tools and technologies I have worked with.</p>
          </div>
          <div className="skills-grid">
            {skillGroups.map(g => (
              <Reveal key={g.title}>
                <div className={`sticker skill-card tone-${g.tone}`}>
                  <h3>{g.title === 'AI & ML' ? <Cpu size={21} /> : g.title === 'Backend & Cloud' ? <Network size={21} /> : g.title === 'Engineering Tools' ? <Terminal size={21} /> : g.title === 'Frontend' ? <Layers size={21} /> : <Code2 size={21} />}{g.title}</h3>
                  <div className="skill-tags">{g.items.map(i => <span className="chip" key={i}>{i}</span>)}</div>
                </div>
              </Reveal>
            ))}
            <Reveal>
              <div className="sticker skill-card tone-lavender" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <h3><ShieldCheck size={21} /> Engineering Manifesto</h3>
                <p style={{ color: 'var(--muted)', fontWeight: 600, lineHeight: 1.6, margin: 0 }}>“Understand the codebase. Make the change useful. Prove it with tests.”<br /><span className="mono" style={{ fontSize: 12 }}>— Shravan Patel / Working Principle</span></p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section aria-label="Achievement Adventure" style={{ paddingTop: 10 }}>
        <div className="wrap">
          <div className="section-head">
            <Badge tone="badge-yellow">Verified Milestones</Badge>
            <h2 style={{ marginTop: 12 }}>Achievement Adventure</h2>
            <p>A few markers from academics, competitions, and building with other people.</p>
          </div>
          <div className="achieve-grid">
            <Reveal><div className="sticker achieve-card tone-lavender">
              <span className="mono" style={{ fontSize: 12, fontWeight: 700 }}>Open Source · 2026</span>
              <h3>GirlScript Summer of Code</h3>
              <p>Global Rank #536 (Top 2%) with 7,720 points, 42 merged PRs, and 12 earned badges — across 2 contribution repositories, alongside a 43,000+ participant cohort.</p>
            </div></Reveal>
            <Reveal><div className="sticker achieve-card" style={{ background: 'var(--pink-soft)' }}>
              <span className="mono" style={{ fontSize: 12, fontWeight: 700 }}>Hackathons</span>
              <h3>Rapid Product Builder</h3>
              <p>Shipped hackathon projects including Nexora on Devpost and TrustOra at the PayPal AI Hackathon, tackling real-world learning and safety challenges.</p>
            </div></Reveal>
            <Reveal><div className="sticker achieve-card tone-sky">
              <span className="mono" style={{ fontSize: 12, fontWeight: 700 }}>Education</span>
              <h3>VIT Chennai</h3>
              <p>Pursuing Computer Science &amp; Engineering while building AI, cloud, and aerospace side-projects. JEE Main — 96.41 percentile.</p>
            </div></Reveal>
          </div>

          <div className="honors-grid" style={{ marginTop: 22 }}>
            {honors.map(h => (
              <Reveal key={h.title}>
                <div className="sticker honor-card">
                  <span className={`honor-icon tone-${h.tone}`}>{h.title.includes('JEE') ? <GraduationCap size={20} /> : h.title.includes('HackVerse') ? <Trophy size={20} /> : h.title.includes('PayPal') ? <ShieldCheck size={20} /> : h.title.includes('Datastripe') ? <Zap size={20} /> : <Award size={20} />}</span>
                  <div style={{ flex: 1 }}>
                    <span className="mono" style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 700 }}>{h.label.toUpperCase()}</span>
                    <h3>{h.title}</h3><p>{h.detail}</p>
                  </div>
                  <Badge tone={h.tone === 'lavender' ? 'badge-lav' : h.tone === 'green' ? 'badge-green' : 'badge-sky'}>{h.result}</Badge>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-label="Coding Journey" style={{ paddingTop: 10 }}>
        <div className="wrap">
          <div className="section-head">
            <h2>Coding Journey · LeetCode</h2>
            <p>A dedicated home for algorithmic milestones and problem-solving breakdowns — designed to connect with the future Progress page without fabricated statistics.</p>
          </div>
          <Reveal><LeetCodeSection /></Reveal>
        </div>
      </section>
      <GssocAndHello go={go} />
    </>
  );
}

function ContactPage({ go }: { go: (p: Page) => void }) {
  const [copied, setCopied] = useState(false);
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(EMAIL); } catch { /* clipboard unavailable */ }
    setCopied(true); window.setTimeout(() => setCopied(false), 1800);
  };
  return (
    <section style={{ paddingTop: 30 }}>
      <div className="wrap">
        <div className="contact-grid">
          <Reveal>
            <div className="sticker contact-card">
              <span className="eyebrow" style={{ color: '#00668A' }}>Direct Connection</span>
              <h2>Have an interesting problem?<br />Let’s build something.</h2>
              <p>I’m always glad to connect with engineers, open-source maintainers, and teams working on challenging software problems — internships, AI product collaborations, and hackathon teams included.</p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 20 }}>
                <button className="btn btn-primary" onClick={() => go('projects')}><Rocket size={16} /> Explore Projects</button>
                <button className="btn btn-yellow" onClick={() => go('about')}><Star size={16} /> About Me</button>
              </div>
            </div>
          </Reveal>
          <Reveal>
            <div className="sticker contact-card">
              <span className="eyebrow">Primary Inbox</span>
              <div className="email-box" style={{ margin: '16px 0' }}><Mail size={18} />{EMAIL}</div>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <button className="btn btn-berry btn-sm" onClick={copyEmail}>{copied ? <Check size={15} /> : <Copy size={15} />}{copied ? 'Copied!' : 'Copy Email'}</button>
                <a className="btn btn-sm" href={`mailto:${EMAIL}`}>Send Email <ArrowUpRight size={14} /></a>
              </div>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 18 }}>
                <a className="btn btn-sm" href={GITHUB} target="_blank" rel="noreferrer"><Github size={15} /> GitHub</a>
                <a className="btn btn-sm" href={LINKEDIN} target="_blank" rel="noreferrer"><Linkedin size={15} /> LinkedIn</a>
                <span className="badge badge-green"><span className="live-dot" /> Open to Internships</span>
              </div>
              <p className="mono" style={{ fontSize: 12, color: 'var(--muted)', marginTop: 18 }}>Resume — add your PDF link here when ready. No placeholder file is shipped.</p>
              <a className="btn btn-sm" href={GITHUB} target="_blank" rel="noreferrer"><FileText size={15} /> Resume via GitHub profile</a>
            </div>
          </Reveal>
        </div>
        <div style={{ marginTop: 26 }}>
          <Reveal>
            <div className="sticker mascot-card tone-sky" style={{ flexDirection: 'row', gap: 22, alignItems: 'center', flexWrap: 'wrap' }}>
              <img src="/assets/mascot.webp" alt="" aria-hidden="true" style={{ width: 150, height: 'auto', animation: 'floaty 5s ease-in-out infinite' }} loading="lazy" />
              <div style={{ flex: 1, minWidth: 220 }}>
                <b style={{ fontFamily: '"Fredoka",sans-serif', fontSize: 22 }}>Thanks for visiting my world!</b>
                <p style={{ color: 'var(--muted)', fontWeight: 600, margin: '6px 0 0' }}>Curiosity first. Implementation always. — VIT Chennai · CSE ’29</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [page, setPage] = useState<Page>(() => {
    const h = window.location.hash.replace('#/', '').replace('#', '');
    return (['home', 'projects', 'nexora', 'about', 'contact'] as Page[]).includes(h as Page) ? (h as Page) : 'home';
  });
  useEffect(() => {
    document.title = page === 'nexora' ? 'Nexora Case Study — Shravan.world' : page === 'projects' ? 'Project Universe — Shravan.world' : page === 'about' ? 'About, Skills & Coding Journey — Shravan.world' : page === 'contact' ? 'Say Hello — Shravan.world' : 'Shravan — Welcome to My World';
    window.scrollTo({ top: 0 });
  }, [page]);
  useReveal();
  const go = (p: Page) => { setPage(p); window.history.replaceState(null, '', p === 'home' ? '#/' : `#/${p}`); };

  return (
    <div>
      <Header page={page} go={go} />
      <main key={page}>
        {page === 'home' && <HomePage go={go} />}
        {page === 'projects' && <ProjectsPage go={go} />}
        {page === 'nexora' && <NexoraPage go={go} />}
        {page === 'about' && <AboutPage go={go} />}
        {page === 'contact' && <ContactPage go={go} />}
      </main>
      <Footer go={go} />
      <Dock page={page} go={go} />
    </div>
  );
}
