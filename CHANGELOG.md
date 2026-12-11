# Changelog

All notable changes to this project are documented here.

Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).
Versions are dates because the site deploys continuously.

## 2026-12-11

### Changed

- The drone site moves to `mydrone.francastell.com` (Custom Domain in
  `sites/drone/wrangler.toml`); `drone.francastell.com` is retired.
- `sites/drone` redesign: the page is now a drone flight animated with anime.js
  5.0.1 (take-off, captures, a scroll-driven route, Menorca, landing). New
  palette and type (Big Shoulders, B612). Details in `sites/drone/CHANGELOG.md`.
- Workers Builds trigger "Deploy non-production branches" of `portfolio`: root
  directory `/` → `/sites/portfolio/`, path filter `*` → `sites/portfolio/**`
  and `packages/**`, and deploy command `npx wrangler deploy` →
  `npx wrangler versions upload`. Before, it failed on every branch; once fixed,
  `wrangler deploy` would have sent any branch to production. Verified with a
  build of `feat/drone-cota-120`: version uploaded, production still on
  `8a64414a` at 100 %.

### Added

- `sites/drone` (`@francastell/drone`): Cota 120, an aerial photography site
  for drone commissions, in Spanish (`/`), Catalan (`/ca/`) and English (`/en/`).
  Astro 7.5 with its own design tokens (it does not use `@francastell/ui`). The
  site's own history is in `sites/drone/CHANGELOG.md`.
- Third Worker, `drone` (static assets only), with the Custom Domain
  `drone.francastell.com` declared in `sites/drone/wrangler.toml`.
- Root scripts `dev:drone` and `build:drone`; `build` now builds all three sites.

### Notes

- The drone site ships with `noindex` (`indexar = false` in
  `sites/drone/src/config.ts`) until the sample illustrations are replaced by
  real photos.

## 2026-12-10

### Changed

- Repo restructured as an npm workspaces monorepo: `sites/portfolio`,
  `sites/aiops` and `packages/ui`. One Astro project per surface, one Worker per
  surface, independent deploys.
- The AIOps landing moved from `francastell.com/aiops` to its own Worker
  (`aiops-landing`), so a broken AIOps deploy can no longer take the portfolio
  down. `francastell.com/aiops` keeps its 301.
- Design tokens, fonts and Tailwind utilities moved to `@francastell/ui`
  (`packages/ui/theme.css`); each site imports the theme and declares its own
  `@source` paths.
- Root scripts now delegate with `-w`: `dev`, `dev:aiops`, `build`,
  `build:portfolio`, `build:aiops`, `check`.
- Docs updated for the new layout: `README.md`, `AGENTS.md` and the
  `deploy-cloudflare`, `design-system`, `aiops-landing` and `site-content`
  skills.

### Added

- `[[routes]]` for `aiops.francastell.com/*` in `sites/aiops/wrangler.toml`: the
  route is now declared in the repo instead of living only in the dashboard.
- Explicit types in `sites/portfolio/src/worker.ts` (`Request`, `Env`) so
  `astro check` passes for the portfolio workspace.

### Removed

- `src/worker.ts` no longer rewrites the `aiops` hostname: that worker never
  sees it any more. It keeps the `workers.dev` redirect and the `/aiops` 301.
- Cloudflare Tunnel `medkus`, its ingress hostnames and the two `Medkus Beta`
  Zero Trust Access apps. The beta instance stays reachable over Tailscale only.

## 2026-11-27

### Added

- AIOps landing at `aiops.francastell.com`: hero, service offer, use cases,
  memory and feedback loop, pilot flow and contact.
- Canvas simulation of an incident investigation: alert particles, beams to
  three sources, pulsing agent core, data packets and shockwave. Four states,
  replay button, `prefers-reduced-motion` support.
- Use cases beyond on-call: incidents, alert noise, postmortems, onboarding,
  cost and audit.
- Memory section: semantic memory, episodic memory and the evals/skills loop,
  with a circular animated diagram.
- `focus.ts` data: Cloud & Platform, AI Operations, Observability.
- Project `role` and `outcome` fields, rendered on the projects page.
- Experience summary: 100+ repository estate, AWS Organizations, IAM Identity
  Center, Terraform and centralized GitHub Actions.
- `.agents/skills/`: `site-content`, `design-system`, `deploy-cloudflare`,
  `aiops-landing`.
- Rewritten `README.md`, `AGENTS.md` and this `CHANGELOG.md`.

### Changed

- Positioning from "DevOps engineer & LLMOps consultant" to Cloud Engineer
  (AWS, Terraform, AI operations).
- Availability from consulting engagements to Cloud/Platform Engineer roles.
- Contact address to `hola@francastell.com` (Cloudflare Email Routing).
- Hero simplified: smaller name, eyebrow, proof bar, no scroll cue.
- Project cards link to their anchor instead of the projects index.
- Trailing slashes normalized with `drop-trailing-slash`.

### Fixed

- Removed the unbacked "6 days to minutes" claim.
- Corrected the Security – Specialty certification: it is in progress, not held.
- Regenerated the Open Graph image: wrong domain (`francesccastell.dev`) and
  LLMOps wording removed.
- Repository URL corrected after GitHub moved it to lowercase.
- Worker now runs before assets (`run_worker_first = true`), fixing the
  subdomain rewrite.

### Removed

- Consulting framing from the portfolio.
- "LLMOps" as a synonym for operations.
- "Self-healing" language, which contradicted the read-only design.

## 2026-07-23

### Changed

- Redesigned project cards with gradient header and GitHub links.
- Restructured the stack page into categories.
- Added Docker, Jira, Git and FastAPI to the stack.
- Expanded the iThinkUPC summary to mention multi-cloud and NGO clients.

### Added

- AgentForge project.

## 2026-07-21

### Added

- CloudIA project page.

## 2026-07-20

### Added

- Cloudflare Workers observability configuration (logs enabled, traces disabled).
- Favicon set (32/48/96/256) and `favicon.ico`.

### Fixed

- Added the `ASSETS` binding required by the worker.
