# SASMIRA — The Science of Transformation

## Institutional Context
- **Institution**: The Synthetic & Art Silk Mills' Research Association (SASMIRA), established in 1950.
- **Status**: Approved Body of the Ministry of Textiles, Government of India; Centre of Excellence (COE Agrotech); A2LA & NABL Accredited Testing Laboratory.
- **Location**: SASMIRA Marg, Worli, Mumbai — 400030, India (`info@sasmira.org`, `+91 22 6977 6000`).
- **Primary Identity**: Scientific textile research, advanced material engineering, testing & analytical laboratories, technical textiles, agrotextiles, technology transfer, and industry-oriented higher education.

## Project Architecture
- **Framework**: Next.js 16 App Router, TypeScript, React 19, Tailwind CSS v4.
- **Animation & 3D**: GSAP + ScrollTrigger (`@gsap/react`), Three.js (selective hero research thread with SVG fallback), CSS ambient keyframes.
- **Fonts**: `Instrument Serif` (display), `Manrope` (UI/body), `IBM Plex Mono` (scientific annotations/metadata).
- **Sections**:
  - `01` Hero (`src/components/sections/hero/`)
  - `02` Institutional Manifesto (`src/components/sections/manifesto/`)
  - `03` Interactive Research Atlas (`src/components/sections/research-atlas/`)
  - `04` Laboratories & Scientific Testing (`src/components/sections/laboratories/`)
  - `05` Institutional Heritage Archive (`src/components/sections/heritage/`)
  - `06` Research Applications (`src/components/sections/applications/`)
  - `07` Education & Human Development (`src/components/sections/education/`)
  - `08` Institutional Impact (`src/components/sections/impact/`)
  - `09` Research Journal & Publications (`src/components/sections/journal/`)
  - `10` Collaboration & Institutional Footer (`src/components/sections/collaboration/`, `src/components/layout/SiteFooter.tsx`)

## Non-Negotiable Rules
1. **Asset Authenticity**: Never fabricate SASMIRA machinery, laboratories, students, or historical photos. Preserve originals under `public/assets/sasmira/*/original/` and document conceptual assets in `public/assets/sasmira/metadata/asset-manifest.json`.
2. **Design System**: Use tokens in `src/styles/tokens.css` (`#101C24`, `#203744`, `#A6B5BD`, `#C4B59D`, `#EDE6DA`, `#191B1C`). No neon glows, generic bento grids, or glassmorphic cards.
3. **Motion & Accessibility**: Use nested wrappers for intro/scroll/parallax transforms, respect `prefers-reduced-motion`, and maintain keyboard navigation + WCAG contrast.
4. **Verification**: Run `npm run typecheck`, `npm run lint`, `npm run build`, and Playwright visual QA before declaring completion.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
