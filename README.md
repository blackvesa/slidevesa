<!-- file-path: README.md -->

# SlideVesa

An interactive web presentation experience for the PermittaPortal leave management system concept.

## Project status

Sprint 5 — Placeholder Integration & Foundation QA: runtime accepted by the Product Owner. This documentation checkpoint is authorized only after owner confirmation of foundation preview, production release, live acceptance and the recorded evidence limitations.

Sprint 5.5 gallery runtime and documentation closure are recorded in [Sprint5.5.md](docs/Sprint5.5.md). Sprint 6 Turkish presentation copy was accepted by the Product Owner. The ten final visual assets are integrated in this candidate; visual acceptance and release verification remain pending.

| Sprint / Gate | Status |
|---|---|
| Sprint 0 — Firebase Project Initialization | PASSED |
| Sprint 1 — Monorepo & Project Foundation | PASSED |
| Sprint 2 — Presentation Shell & Navigation | PASSED |
| Sprint 3 — Scroll & Content Animation Engine | PASSED |
| Sprint 3.5 — 3D Scene Transition Engine | PASSED |
| Gate A — Foundation | PASSED |
| Gate B — Presentation Engine | PASSED |
| Sprint 4 — Layered 2.5D Scene Production | PASSED |
| Sprint 5 — Placeholder Integration & Foundation QA | PASSED — owner acceptance and remote closure verified |
| Gate C — Foundation Acceptance | PASSED — owner accepted; annotated foundation tag verified |
| Sprint 5.5 — Spatial Gallery | PASSED — owner acceptance and remote documentation closure |
| Sprint 6 — Real Presentation Content Integration | Text acceptance reported; final visual integration candidate — visual acceptance and release pending |

Accepted Sprint 5 runtime: [`cf5330d8e6d281913ef2eedbed5bb7edf0f41d39`](https://github.com/blackvesa/slidevesa/commit/cf5330d8e6d281913ef2eedbed5bb7edf0f41d39). See [Sprint 5 completion report](docs/Sprint5.md) for acceptance, evidence boundaries and the foundation tag procedure. The annotated tag is intended to point to the documentation closure commit, not the runtime parent.

## Technology stack

React · TypeScript · Vite · Tailwind CSS · GSAP · Lucide React · npm Workspaces · Firebase Hosting.

## Architecture

A monorepo-ready modular frontend monolith in `apps/presentation`.

- `/` — standalone start page, with a finite START-only wave handoff and extracted homepage copy.
- `/slide1` through `/slide6` — one persistent presentation shell with native document scrolling, a central registry and shared navigation.
- Unmatched paths — independent application-level 404 view; Firebase SPA fallback normally returns HTTP 200.
- Explicit navigation creates history entries; passive scrolling replaces the current entry. Back/Forward and refresh restore scene starts.
- GSAP ScrollTrigger provides reversible, weighted content timelines.
- Scene geometry and navigation readiness are coordinated through a central registry.
- Background, effects, overlay and foreground content are independently structured.
- Five spatial gallery transitions connect the six presentation scenes.
- Scene transitions use deterministic, reversible native scroll progress with a 200vh measured target distance (100vh native stage exit + 100vh gallery passage).
- Toolbar and keyboard navigation retain instant placement behavior.
- Visual carrier and surface wrappers isolate transition transforms from pinned stage geometry.
- Transition rendering integrates with the existing navigation frame and registry lifecycle.
- Reduced-motion and insufficient-space conditions use a readable normal-flow fallback.
- Transition-specific failures retain native scene travel without unnecessarily disabling valid content pins.
- Seven production visual scenes: cinematic homepage, old factory, modern factory, software laboratory, office team, unexpected office and celebration.
- Shared 1600×900 isometric SVG artwork and local CSS/GSAP motion are coordinated by the accepted scene activity contract. Slides 3–5 use a common finite camera entry and coordinated local loops.
- LaboratoryWorld is shared by Slides 3 and 5; ModernFactoryWorld is shared by Slides 2 and 6. Decorative animations do not own scroll geometry or routing.
- Ten real-copy content steps, forty approved Turkish bullets and ten square image slots across Slides 1–5; two equally weighted steps per slide, alternating image/text placement. Five content pins retain a 170vh target each; the closing slide has no pin. The engine remains data-driven.
- Visible Turkish slide/card headings, captions and takeaway copy use natural sizing. Ten final visuals use aspect-preserving containment with a non-overlapping caption track; the existing fit guard remains in effect.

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
- [Sprint 4 — Layered 2.5D Scene Production](docs/Sprint4.md)
- [Sprint 5 — Placeholder Integration & Foundation QA](docs/Sprint5.md)
- [Sprint 5.5 — Spatial Gallery & Rendering Optimization](docs/Sprint5.5.md)
- [Sprint 6 — Turkish Content Handoff](docs/Sprint6-Handoff.md)
- [Sprint 6 — Final Visual Integration](docs/Sprint6-Visuals.md)

## Project scope

SlideVesa is a standalone presentation application. The actual PermittaPortal backend, database, authentication and business logic are not included in this repository. Sprint 6 integrates approved copy and visual assets. Visual acceptance and deployment verification remain pending.
