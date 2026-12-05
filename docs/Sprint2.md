# Sprint 2 — Presentation Shell & Navigation

> SlideVesa · Sprint Completion Report · 2026-12-05

| Field | Value |
|---|---|
| Status | Product Owner approved — closure publication is the final checkpoint |
| Implementation checkpoint | [d246e7849f796d493216e73ff671c0c6c79e6d90](https://github.com/blackvesa/slidevesa/commit/d246e7849f796d493216e73ff671c0c6c79e6d90) |
| Commit message | feat: implement presentation shell and navigation engine |
| Runtime QA | Owner-confirmed; 60 pre-closure checks passed, final documentation checkpoint requires published report |
| Source review | Owner confirms assistant GitHub review completed |
| Live URL | https://sunumvesacons.web.app/ |
| Blocking issues | None reported at closure |
| Gate B | PENDING — Sprint 3 required |

## Delivered

- Seven presentation routes and independent unmatched-path 404 view.
- Central route registry, single native window scroll owner, stable six-scene shell, shared toolbar and keyboard navigation.
- Explicit navigation uses pushState; passive scene crossings replaceState; direct links and browser history restore scene starts.
- Client-side 404 retains the requested path; SPA document response is normally HTTP 200.
- Existing dependencies and Firebase target preserved; only the presentation site deployed.
- Previous sprint reports retained. No automated test files or GSAP timelines added.

## Verification and limitations

Local lint/build, local preview, live browser QA and target isolation were approved by the Product Owner. Source review was confirmed by the owner; this report does not assert an independent automated browser or security audit. Final documentation publication is a separate checkpoint. F11 remains browser-native; viewport resize restores the current scene start in this sprint. At small/highly zoomed viewports, static pages may scroll to retain readability.

## Carryovers

| ID | Item | Status |
|---|---|---|
| S1-01 | apps/presentation/src/assets/hero.png | Removed; absent at closure. |
| S1-02 | apps/presentation/src/assets/vite.svg | Removed; absent at closure. |
| S1-03 | apps/presentation/public/favicon.svg | Removed; absent at closure. |
| S1-04 | apps/presentation/public/icons.svg | Removed; absent at closure. |
| S1-05 | Nested .gitignore | Retained intentionally; contains unique rules. |
| S1-06 | README status | Updated; completion-report link added at closure. |
| S1-07 | Unknown-route handling | Implemented and owner-approved. |
| S0-01 | Analytics setting | Not independently verified; non-blocking. |
| S0-02 | Firebase CLI update | Optional maintenance; not required for Sprint 2. |
| S0-03 | Firebase account isolation | Explicit account/project/target used for deployment. |

## Next

Sprint 3 — Scroll & Content Animation Engine. Extend the coordinate resolver and active-scene provider without duplicating route/history ownership. Gate B is not yet accepted.

See [Sprint0.md](Sprint0.md) and [Sprint1.md](Sprint1.md). The SHA above refers to the implementation commit, not this documentation commit.
