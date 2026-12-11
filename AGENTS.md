# AGENTS.md

## Project

Personal site of Francesc Castell, Cloud Engineer (AWS, Terraform, AI operations).
One repository, three Astro sites and three Workers, so a bad deploy of one
cannot take the others down:

| Surface | Site | Worker | Audience | Job |
| :--- | :--- | :--- | :--- | :--- |
| `francastell.com` | `sites/portfolio` | `portfolio` | Hiring managers, recruiters | Portfolio, get interviews |
| `aiops.francastell.com` | `sites/aiops` | `aiops-landing` | CTOs, platform leads | Service landing, open a conversation |
| `mydrone.francastell.com` | `sites/drone` | `drone` | Businesses and people in Menorca and Barcelona | Aerial photography, get commissions |

Static output. No backend, no database, no client-side framework. Shared design
tokens live in `packages/ui` (`@francastell/ui`), consumed by npm workspaces.
`sites/drone` is the exception: it has its own identity, its own tokens and its
own `AGENTS.md` (in Spanish). Read `sites/drone/AGENTS.md` before touching it.

## Stack

| Layer | Choice |
| :--- | :--- |
| Framework | Astro 5.18 (static); `sites/drone` uses Astro 7.5 |
| Styling | Tailwind CSS v4 (`@theme`, `@utility`; no `tailwind.config.ts`) |
| Language | TypeScript strict |
| Fonts | Self-hosted woff2 in `public/fonts/` |
| Runtime | Cloudflare Workers + Static Assets |
| Deploy | Workers Builds on push to `main` |

## Commands

Node 24 is required. Run from the repo root (npm workspaces).

```bash
export PATH="$HOME/.nvm/versions/node/v24.12.0/bin:$PATH"

npm install
npm run dev            # portfolio, http://localhost:4321
npm run dev:aiops      # AIOps landing, http://localhost:4321
npm run dev:drone      # drone site, http://localhost:4321
npm run build          # all three sites, must pass before commit
npm run build:aiops    # only sites/aiops
npm run build:drone    # only sites/drone
npm run check          # astro check per workspace (aiops is red on main; portfolio and drone must stay at 0 errors)
```

## Structure

```
sites/portfolio/     # portfolio worker: pages, layouts, components, data
  src/pages/         # one file per route (no aiops page any more)
  src/worker.ts      # workers.dev → apex, /aiops → 301 to the subdomain
  src/styles/global.css  # imports @francastell/ui/theme.css + @source
  public/            # fonts, og-image, favicons
sites/aiops/         # AIOps worker: landing only
  src/pages/index.astro     # service landing + canvas script
  src/layouts/LandingLayout.astro  # minimal, noindex
  public/            # fonts and favicons the landing preloads
sites/drone/         # drone worker: Cota 120, es/ca/en, own tokens and AGENTS.md
  src/i18n/          # languages and every UI string
  src/content/vuelos/  # one .yaml + .jpg per photo
  wrangler.toml      # Custom Domain mydrone.francastell.com
packages/ui/         # @francastell/ui → theme.css (tokens, @theme, @utility)
```

- `sites/portfolio/src/pages/` — one file per route.
- `sites/portfolio/src/layouts/` — `BaseLayout` (portfolio shell),
  `PageLayout` (inner pages).
- `sites/portfolio/src/components/` — nav, footer, theme toggle, scroll chrome, SEO.
- `sites/portfolio/src/data/` — typed content: `site`, `focus`, `experience`,
  `projects`, `skills`, `certifications`.
- `packages/ui/theme.css` — OKLCH tokens, fonts, base, utilities.
- `.agents/skills/` — project skills. Read the relevant one before editing.

## Content rules

Full policy in `.agents/skills/site-content/SKILL.md`. Summary:

1. No metrics without evidence.
2. No client names. Sectors only.
3. Personal work in first person; team work as environment ("the platform I work on").
4. Only `active` certifications are claimed; `in-progress` is "currently studying".
5. No "LLMOps" for operations. It is AIOps.
6. Portfolio in English; AIOps landing in Spanish; drone site in Spanish, Catalan and English.
7. The AIOps landing stays `noindex` until the commercial decision is explicit.
8. The drone site stays `noindex` (`indexar = false`) while it shows sample illustrations.

## Design system

Full reference in `.agents/skills/design-system/SKILL.md`. Essentials:

- OKLCH tokens in `src/styles/global.css`; dark theme via `.dark` on `<html>`.
- Display: Inter Tight. Body: Inter. Utility: JetBrains Mono.
- Accent is amber (`--color-accent`). Do not invent new colors.
- Small radii, 1px borders, generous section spacing.
- Every animation respects `prefers-reduced-motion`.

## Deploy

Push to `main`; Workers Builds deploys each worker on its own. Details in
`.agents/skills/deploy-cloudflare/SKILL.md`.

`portfolio` — `sites/portfolio/wrangler.toml`, root directory `/sites/portfolio/`:

```toml
name = "portfolio"
main = "src/worker.ts"

[assets]
directory = "./dist"
binding = "ASSETS"
html_handling = "drop-trailing-slash"
run_worker_first = true
```

`aiops-landing` — `sites/aiops/wrangler.toml`, root directory `/sites/aiops/`.
Static assets only, no worker script, route declared in the repo:

```toml
name = "aiops-landing"

[assets]
directory = "./dist"
html_handling = "drop-trailing-slash"

[[routes]]
pattern = "aiops.francastell.com/*"
zone_name = "francastell.com"
```

Routing lives in four places: the apex is a Workers Custom Domain managed in
the dashboard, `www` is a CNAME to the apex, the AIOps route is declared in
`sites/aiops/wrangler.toml`, and `mydrone.francastell.com` is a Custom Domain
declared in `sites/drone/wrangler.toml` (`custom_domain = true`: Cloudflare
creates the DNS record and certificate on deploy). `sites/portfolio/src/worker.ts` redirects `francastell.com/aiops`
with a 301 so old links keep working.

`drone` — `sites/drone/wrangler.toml`, root directory `/sites/drone/`, watch
path `sites/drone/**` (it does not use `packages/`). Static assets only,
`not_found_handling = "404-page"` (one 404 per language), `workers_dev = false`.

## Gotchas

1. **Assets before worker.** Without `run_worker_first = true` in
   `sites/portfolio`, the asset router serves `/` and every existing route
   before the worker runs, so the `/aiops` redirect never fires. The AIOps
   worker has no script at all: it relies on the asset router only.
2. **Theme + View Transitions.** `ClientRouter` replaces `<html>` attributes on
   navigation. The anti-FOUC script in `BaseLayout` re-applies `.dark` on
   `astro:after-swap`; any new script touching the document must do the same.
3. **Mobile menu stacking.** `MobileMenu` must be a sibling of `Nav`, not a
   child. The fixed header creates a stacking context that traps `z-index`.
4. **Self-hosted fonts.** No Google Fonts. Preload only the critical faces.
5. **OKLCH contrast.** L=50% is not 50% luminance. Check WCAG AA against
   `--color-surface-2` in both themes.
6. **Tailwind v4 utilities.** No pseudo-elements in `@utility` names; nest them
   inside the block.
7. **Trailing slashes.** `drop-trailing-slash` keeps `/about` at 200 and
   redirects `/about/` to `/about`. Keep sitemap and canonical URLs consistent.
   `sites/drone` uses `auto-trailing-slash` instead: its pages are folder
   indexes (`/ca/`, `/en/`).
8. **Two Astro majors.** `sites/drone` pins Astro 7.5; the other sites use 5.18.
   npm nests Astro 7 in `sites/drone/node_modules`. Do not hoist or align them
   without testing all three builds.
9. **Workspace root deploy.** `npx wrangler deploy` fails from the repo root
   ("application detection ... root of a workspace"). Every Workers Builds
   trigger needs a site root directory.
10. **Branch builds never deploy.** Non-production triggers must run
    `npx wrangler versions upload`, never `npx wrangler deploy`: the latter
    would publish any branch to production.

## AIOps animation

`sites/aiops/src/pages/index.astro`. A canvas scene with four states:

| State | Time | Visual |
| :--- | :--- | :--- |
| 0 | 0 ms | 30 alert particles, noise |
| 1 | 900 ms | beams draw to three sources |
| 2 | 2300 ms | particles absorbed, packets travel |
| 3 | 3900 ms | shockwave, cause and result |

- Started by `IntersectionObserver` at 35% visibility, once.
- Replay button restarts the timeline.
- `prefers-reduced-motion` jumps to state 3 and draws a static frame.
- `visibilitychange` pauses `requestAnimationFrame`.
- Canvas colors are fixed hex (`#f0a32a`, `#e5484d`), not OKLCH, for 2D context compatibility.

## Verification

Before commit:

```bash
npm run build
```

Manual checks:

- `/` and `/about`, `/experience`, `/projects`, `/stack`, `/contact` return 200.
- `aiops.francastell.com` returns 200 and shows the landing.
- `mydrone.francastell.com`, `/ca/` and `/en/` return 200; `/ca/x` returns the Catalan 404.
- `francastell.com/aiops` returns 301 to the subdomain.
- `sites/aiops/dist/` contains `index.html` (the landing is the site root now).
- Both themes on the portfolio.
- 390px viewport: nav, hero, canvas and result card.
- Reduced motion: canvas shows the final frame, no animation.

## Changelog

Every meaningful change is recorded in `CHANGELOG.md` with the date and the
reason. The changelog is part of the deliverable, not an afterthought.
