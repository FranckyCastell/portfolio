<div align="center">

<img src="sites/portfolio/public/logo.png" width="72" height="72" alt="Francesc Castell logo" />

# Francesc Castell · Portfolio

Personal site and AIOps service landing for a Cloud Engineer working on
multi-account AWS, Terraform and AI operations.

[Portfolio](https://francastell.com) · [AIOps](https://aiops.francastell.com) · [Drone](https://mydrone.francastell.com) · [Stack](#stack) · [Deploy](#deploy)

</div>

---

## Overview

Three surfaces, one repository, three deployments:

| Surface | Audience | Job | Worker |
| :--- | :--- | :--- | :--- |
| `francastell.com` | Hiring managers, recruiters, engineers | Show the work and get interviews | `portfolio` |
| `aiops.francastell.com` | CTOs, platform leads, SRE leads | Explain a read-only AIOps service and open a conversation | `aiops-landing` |
| `mydrone.francastell.com` | Businesses and people in Menorca and Barcelona | Aerial photography (Cota 120) in es/ca/en, get commissions | `drone` |

The portfolio is a static, editorial site: home, about, experience, projects,
stack, contact, 404, plus dynamic `robots.txt` and `sitemap.xml`. The AIOps
landing is a single page with a canvas simulation of an incident investigation.

No client-side framework. No database. Two workers serving static assets, one
`<canvas>` animation and a shared design system.

Why separate workers: a broken deploy of one site must not be able to take the
others down. Portfolio and AIOps share `packages/ui` (tokens, fonts); the drone
site has its own visual identity and does not use it. Each site builds and
deploys on its own. The drone site is documented in
[`sites/drone/README.md`](sites/drone/README.md) (in Spanish).

## Stack

| Layer | Choice |
| :--- | :--- |
| Framework | Astro 5.18 (static output); Astro 7.5 for `sites/drone` |
| Styling | Tailwind CSS v4 (`@theme`, `@utility`, `@custom-variant`) |
| Language | TypeScript (strict) |
| Fonts | Inter, Inter Tight, JetBrains Mono (self-hosted woff2) |
| Runtime | Cloudflare Workers + Static Assets |
| Deploy | Workers Builds, one project per worker, on every push to `main` |
| Repo layout | npm workspaces (`sites/*`, `packages/*`) |

## Structure

```
.
├── sites/
│   ├── portfolio/                  # Worker `portfolio` → francastell.com + www
│   │   ├── public/
│   │   │   ├── fonts/              # self-hosted woff2
│   │   │   ├── og-image.{svg,png}  # 1200×630 social card
│   │   │   └── favicon*, icon-*    # favicon and PWA icons
│   │   ├── src/
│   │   │   ├── pages/
│   │   │   │   ├── index.astro     # hero, focus, selected work, CTA
│   │   │   │   ├── about.astro     # background, day to day, principles
│   │   │   │   ├── experience.astro# platform scope + career timeline
│   │   │   │   ├── projects.astro  # role and outcome per project
│   │   │   │   ├── stack.astro     # skill groups
│   │   │   │   ├── contact.astro   # channels
│   │   │   │   ├── 404.astro
│   │   │   │   ├── robots.txt.ts
│   │   │   │   └── sitemap.xml.ts
│   │   │   ├── layouts/
│   │   │   │   ├── BaseLayout.astro# portfolio shell: nav, footer, SEO, theme
│   │   │   │   └── PageLayout.astro# inner page: eyebrow, heading, lede
│   │   │   ├── components/
│   │   │   │   ├── Nav.astro
│   │   │   │   ├── MobileMenu.astro
│   │   │   │   ├── ThemeToggle.astro
│   │   │   │   ├── ScrollChrome.astro
│   │   │   │   ├── Footer.astro
│   │   │   │   └── Seo.astro
│   │   │   ├── data/               # typed content
│   │   │   │   ├── site.ts
│   │   │   │   ├── focus.ts
│   │   │   │   ├── experience.ts
│   │   │   │   ├── projects.ts
│   │   │   │   ├── skills.ts
│   │   │   │   └── certifications.ts
│   │   │   ├── styles/global.css   # imports the shared theme + Tailwind sources
│   │   │   └── worker.ts           # workers.dev + /aiops redirects
│   │   └── wrangler.toml
│   ├── aiops/                      # Worker `aiops-landing` → aiops.francastell.com
│   │   ├── public/                 # fonts + favicons used by the landing
│   │   ├── src/
│   │   │   ├── pages/index.astro   # service landing + canvas animation
│   │   │   ├── layouts/LandingLayout.astro
│   │   │   └── styles/global.css
│   │   └── wrangler.toml           # declares the route in the repo
│   └── drone/                      # Worker `drone` → mydrone.francastell.com
│       ├── src/i18n/               # es / ca / en strings
│       ├── src/content/vuelos/     # one .yaml + .jpg per photo
│       ├── docs/                   # architecture diagram
│       └── wrangler.toml           # Custom Domain declared in the repo
├── packages/
│   └── ui/                         # @francastell/ui
│       ├── theme.css               # OKLCH tokens, @theme, @utility, @font-face
│       └── package.json
├── package.json                    # workspaces + scripts
└── .agents/skills/                 # project skills for AI agents
```

## Commands

Node 24 is required. Run them from the repo root.

```bash
export PATH="$HOME/.nvm/versions/node/v24.12.0/bin:$PATH"

npm install
npm run dev            # portfolio on http://localhost:4321
npm run dev:aiops      # AIOps landing on http://localhost:4321
npm run dev:drone      # drone site on http://localhost:4321
npm run build          # builds all three sites
npm run build:aiops    # only the AIOps landing
npm run build:drone    # only the drone site
npm run preview        # serves the workspace you pass with -w
npm run check          # astro check on every workspace
```

## Deploy

Each site is its own Cloudflare Worker connected to this repository through
Workers Builds. Push to `main`, nothing else.

| Worker | Root directory | Build | Deploy |
| :--- | :--- | :--- | :--- |
| `portfolio` | `/sites/portfolio/` | `npm run build` | `npx wrangler deploy` |
| `aiops-landing` | `/sites/aiops/` | `npm run build` | `npx wrangler deploy` |
| `drone` | `/sites/drone/` | `npm run build` | `npx wrangler deploy` |

Build watch paths: `sites/<site>/**` and `packages/**` (`drone` watches only
`sites/drone/**`), so a change in the shared theme rebuilds portfolio and
AIOps, and a page change rebuilds only its site.

Routing:

- `francastell.com` — Workers Custom Domain on `portfolio` (dashboard).
- `www.francastell.com` — CNAME to the apex, `301` handled by Cloudflare.
- `aiops.francastell.com` — route declared in `sites/aiops/wrangler.toml`.
- `mydrone.francastell.com` — Custom Domain declared in `sites/drone/wrangler.toml`; Cloudflare creates the DNS record and certificate on deploy.
- `francastell.com/aiops` — `301` to the subdomain, from `sites/portfolio/src/worker.ts`.

See `.agents/skills/deploy-cloudflare/SKILL.md` for details and verification.

## Content

All copy lives in `sites/portfolio/src/data/*.ts` or at the top of each page.

- No client names. Sectors only.
- No metrics without evidence.
- Personal work in first person; team work as environment.
- Only `active` certifications are claimed.
- `LLMOps` is not used for operations. It is AIOps.

See `.agents/skills/site-content/SKILL.md` for the full policy.

## AIOps landing

`sites/aiops/src/pages/index.astro` contains the offer and the animation. The
canvas draws alert particles, beams to three sources, a pulsing agent core and a
shockwave. It is driven by a small state machine and respects
`prefers-reduced-motion`.

The page carries `noindex, nofollow` until the commercial and legal situation is
resolved. See `.agents/skills/aiops-landing/SKILL.md`.

## Accessibility and performance

- Skip link, visible focus, semantic landmarks.
- `prefers-reduced-motion` disables reveals and the canvas animation.
- Self-hosted fonts with preload; no third-party requests.
- Static HTML, one small CSS bundle, no client-side framework.

## License

Source code is private. The content (bio, experience, projects) is the personal
IP of Francesc Castell.
