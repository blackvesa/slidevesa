<!-- file-path: README.md -->

# SlideVesa

An interactive web presentation experience for the PermittaPortal leave management system concept.

## Project status

Sprint 3.5 — 3D Scene Transition Engine accepted.

Sprint 4 — Layered 2.5D Scene Production is next.

| Sprint / Gate | Status |
|---|---|
| Sprint 0 — Firebase Project Initialization | PASSED |
| Sprint 1 — Monorepo & Project Foundation | PASSED |
| Sprint 2 — Presentation Shell & Navigation | PASSED |
| Sprint 3 — Scroll & Content Animation Engine | PASSED |
| Sprint 3.5 — 3D Scene Transition Engine | PASSED |
| Gate A — Foundation | PASSED |
| Gate B — Presentation Engine | PASSED |
| Sprint 4 — Layered 2.5D Scene Production | NEXT |

## Technology stack

React · TypeScript · Vite · Tailwind CSS · GSAP · Lucide React · npm Workspaces · Firebase Hosting.

## Architecture

A monorepo-ready modular frontend monolith in `apps/presentation`.

- `/` — standalone start page.
- `/slide1` through `/slide6` — one persistent presentation shell with native document scrolling, a central registry and shared navigation.
- Unmatched paths — independent application-level 404 view; Firebase SPA fallback normally returns HTTP 200.
- Explicit navigation creates history entries; passive scrolling replaces the current entry. Back/Forward and refresh restore scene starts.
- GSAP ScrollTrigger provides reversible, weighted content timelines.
- Scene geometry and navigation readiness are coordinated through a central registry.
- Background, effects, overlay and foreground content are independently structured.
- Full-scene 3D Perspective Page Turn transitions connect all five adjacent scene boundaries.
- Scene transitions use deterministic, reversible native scroll progress with a 100vh target distance.
- Toolbar and keyboard navigation retain instant placement behavior.
- Visual carrier and surface wrappers isolate transition transforms from pinned stage geometry.
- Transition rendering integrates with the existing navigation frame and registry lifecycle.
- Reduced-motion and insufficient-space conditions use a readable normal-flow fallback.
- Transition-specific failures retain native scene travel without unnecessarily disabling valid content pins.
- Production 2.5D scenes are reserved for Sprint 4.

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
- [Sprint 3 — Scroll & Content Animation Engine](docs/Sprint3.md)
- [Sprint 3.5 — 3D Scene Transition Engine](docs/Sprint3.5.md)

## Project scope

SlideVesa is a standalone presentation application. The actual PermittaPortal backend, database, authentication and business logic are not included in this repository.