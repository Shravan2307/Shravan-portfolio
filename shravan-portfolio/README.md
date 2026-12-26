# Shravan.world — Illustrated Developer Portfolio

A playful, storybook-illustrated portfolio (70% playful / 30% professional) built on the
existing React + TypeScript + Vite foundation of the original portfolio. Warm cream paper,
pastel planets, sticker cards with hard-offset shadows, Fredoka + Nunito + Red Hat Mono.

## Pages
- **Home** — "Hey! I'm Shravan", custom 3D astronaut mascot (transparent, floating), Featured Worlds (Nexora + NovakinMind), GSSoC 2026 stats, Say Hello card.
- **Project Universe** (`#/projects`) — 7 worlds with working category filters: Nexora (featured), NovakinMind, TRUSTORA / Checkout Guardian, AI Cloud Load Balancer, DPSO-GA Resource Optimizer, UTM AEROSHIELD, Data Density Heatmap. No NightBuddy, no duplicate Nexora/ConceptFix cards.
- **Nexora Case Study** (`#/nexora`) — Problem, Solution, Technical Architecture, Challenges/Testing, Demo stage. Devpost: https://devpost.com/software/nexora-e5dmys - GitHub: https://github.com/Shravan2307/Nexora - Live: https://nexora-learning-hub-2026.vercel.app/#/
- **About & Skills** (`#/about`) — About, Skills Garden (no fake percentages), Achievement Adventure + honors, Coding Journey · LeetCode 91 Decode Ways (Medium, DP + String, "226" → BBF · VF · BZ). Future Progress sync is labelled "Planned Feature — Not Yet Implemented" (no APIs, no fake counts).
- **Contact** (`#/contact`) — sp236903@gmail.com with copy-to-clipboard, GitHub, LinkedIn.

Verified figures only: GSSoC #536 / Top 2% / 7,720 points / 42 merged PRs / 12 badges (user-reported), JEE Main 96.41 %ile.

## Run locally
```bash
npm install
npm run dev
```

## Build & deploy (existing Vercel project)
```bash
npm run build   # tsc + vite production build
```
Push this source to the same GitHub repository connected to your existing Vercel project
(shravan-portfolio-one.vercel.app) — Vercel auto-detects Vite. No new Vercel project or
config change is needed; routing uses hash paths (`#/projects`, `#/nexora`, `#/about`, `#/contact`).

## Assets
- `public/assets/mascot.webp` — transparent 3D mascot, optimized (116 KB)
- `public/assets/nexora-world.jpg`, `novakinmind-world.jpg` — optimized illustrations (~70 KB each)

## Notes
- Add your resume PDF to `public/` and link it from the Contact page when ready.
- LeetCode profile URL / Progress-page sync are intentionally left as planned placeholders.
