# SlideVesa

An interactive web presentation experience for the PermittaPortal leave management system concept.

## Project status

Sprint 2 — Presentation Shell & Navigation accepted. Sprint 3 — Scroll & Content Animation Engine is next.

## Technology stack

React · TypeScript · Vite · Tailwind CSS · GSAP · Lucide React · npm Workspaces · Firebase Hosting.

## Architecture

A monorepo-ready modular frontend monolith in `apps/presentation`.

- `/` — standalone start page.
- `/slide1` through `/slide6` — one persistent presentation shell with native document scrolling, a central registry and shared navigation.
- Unmatched paths — independent application-level 404 view; Firebase SPA fallback normally returns HTTP 200.
- Explicit navigation creates history entries; passive scrolling replaces the current entry. Back/Forward and refresh restore scene starts.
- ScrollTrigger timelines and dynamic content animation are reserved for Sprint 3; 2.5D scenes are reserved for Sprint 4.

## Local development

From the repository root:

    npm ci
    npm run dev

Development URL: http://127.0.0.1:5173

## Production build

    npm run lint
    npm run build
    npm run preview

Preview URL: http://127.0.0.1:4173

## Hosting

Firebase Hosting target: `presentation`. Live URL: https://sunumvesacons.web.app/

## Development history

- [Sprint 0 — Firebase Project Initialization](docs/Sprint0.md)
- [Sprint 1 — Monorepo & Project Foundation](docs/Sprint1.md)
- [Sprint 2 — Presentation Shell & Navigation](docs/Sprint2.md)

## Project scope

SlideVesa is a standalone presentation application. The actual PermittaPortal backend, database, authentication and business logic are not included in this repository.
