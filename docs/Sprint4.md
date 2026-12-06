<!-- file-path: docs/Sprint4.md -->

# Sprint 4 — Layered 2.5D Scene Production

> SlideVesa · Sprint Completion Report · 2026-12-06

| Field | Value |
|---|---|
| Status | PASSED — Product Owner accepted implementation and reported successful production release; documentation checkpoint pending remote verification |
| Project / product | SlideVesa / PermittaPortal Presentation |
| Repository / branch | `blackvesa/slidevesa` / `main` |
| Baseline | [`e75852f60a4904e3971783917e9f7e0b5cb63435`](https://github.com/blackvesa/slidevesa/commit/e75852f60a4904e3971783917e9f7e0b5cb63435) |
| Runtime checkpoint | [`a3325c52c17503566ac4a40ddd3311784edc37b6`](https://github.com/blackvesa/slidevesa/commit/a3325c52c17503566ac4a40ddd3311784edc37b6) |
| Final runtime commit | feat: produce remaining layered 2.5D scenes |
| Sprint implementation commits | 5, linear ancestry; ahead 5 / behind 0 against initial baseline |
| Entire sprint manifest | 49 distinct changed paths: 34 added, 15 modified, 0 deleted |
| Unchanged baseline files | 62 of 77; final runtime tree contains 111 blobs |
| Combined 4.5–4.8 manifest | 25 paths: 15 added, 10 modified, 0 deleted; +821 / −113 lines |
| Local lint/build | Successful — Product Owner terminal transcript reviewed |
| Manual QA | Product Owner reported all manual tests successful and approved |
| Production release | Successful — Product Owner report; raw Firebase release log not supplied |
| Source review | Remote HEAD, commit chain, recursive trees, manifests, targeted source and hosting configuration verified |
| Blocking issues | None reported by Product Owner or identified in reviewed source |
| Gate A / Gate B | PASSED / PASSED — unchanged |
| Live URL | https://sunumvesacons.web.app/ |
| Next sprint | Sprint 5 — NEXT, not implemented |

## Objective

Deliver seven coherent production scenes using the established React SVG, CSS and GSAP presentation architecture. Preserve native scrolling, weighted foreground content, reversible full-scene Page Turn transitions, instant explicit navigation and accessible normal-flow fallbacks. Keep production business content and further sprint scope separate.

## Implementation checkpoints

All five commits and their linear parent chain were independently retrieved from GitHub during the closure review. The `main` HEAD matched the final runtime SHA exactly (ahead 0, behind 0, no changed paths relative to the runtime checkpoint).

| Sprint | Commit SHA | Scope | Acceptance |
|---|---|---|---|
| 4.1 | [`d05a0fe8754a01301fb9433bcac332c400d5ed79`](https://github.com/blackvesa/slidevesa/commit/d05a0fe8754a01301fb9433bcac332c400d5ed79) | Shared visual system | Owner accepted; remote checkpoint verified |
| 4.2 | [`bac59a100aae9373cf50499f8ec6ac1a08a4865f`](https://github.com/blackvesa/slidevesa/commit/bac59a100aae9373cf50499f8ec6ac1a08a4865f) | Interactive cinematic homepage | Owner accepted; remote checkpoint verified |
| 4.3 | [`2a1ae42c85baf7bd14c92e1a03ac5aa5075fe4e5`](https://github.com/blackvesa/slidevesa/commit/2a1ae42c85baf7bd14c92e1a03ac5aa5075fe4e5) | Old Factory Scene | Owner accepted; remote checkpoint verified |
| 4.4 | [`19e7160861dd85394e3e008f9c4599b86ebb64f3`](https://github.com/blackvesa/slidevesa/commit/19e7160861dd85394e3e008f9c4599b86ebb64f3) | Modern Factory Scene | Owner accepted; remote checkpoint verified |
| 4.5–4.8 | [`a3325c52c17503566ac4a40ddd3311784edc37b6`](https://github.com/blackvesa/slidevesa/commit/a3325c52c17503566ac4a40ddd3311784edc37b6) | Four remaining scenes, combined runtime commit | Owner accepted; remote checkpoint verified |
| 4.9 | Same runtime checkpoint | Integrated regression and performance review | Owner accepted; raw performance measurements not supplied |
| 4.10 | Same runtime checkpoint | Manual acceptance and production release | Owner reports success; documentation closure pending remote verification |

## Delivered visual scenes

| Route | Scene / semantic heading | Content steps | Pin distance target |
|---|---|---:|---:|
| `/` | Interactive cinematic homepage | — | No pin |
| `/slide1` | Old Factory / Problem Analysis | 3 | 255vh |
| `/slide2` | Modern Factory / Requirement Analysis | 4 | 340vh |
| `/slide3` | Software Laboratory / Business Process Design | 5 | 510vh |
| `/slide4` | Office Team / Role & Responsibility Analysis | 3 | 255vh |
| `/slide5` | Unexpected Office / Exception Handling & Risk Analysis | 4 | 340vh |
| `/slide6` | Celebration / Thank You | 0 | No pin |

Pin values are accepted design targets, not newly measured browser geometry. All 19 placeholder content steps and existing weights, layout, identifiers and content images are retained.

- **4.1:** Corporate Layered Isometric visual language, 1600×900 canvas, 30-degree projection, reusable artwork primitives, scene-local motion adapter and provider bridge.
- **4.2:** Cinematic welcome experience with explicit Start, existing homepage motion hook and the actual accepted local VesaCons WebP branding asset. No wheel-driven automatic start. The branding asset is an accepted implementation difference from the earlier logo-placeholder plan.
- **4.3:** Overcast old factory, chimney smoke, pumpjack, muted terrain and tired workers.
- **4.4:** Same factory silhouette and placement with sunny sky, roof and ground solar panels, rotating wind turbine, greenery, birds and happy workers. Retains the finite 1.05-second sunlight reveal.
- **4.5:** Shared laboratory world with three seated coders, three computers, two server racks and one AI robot. Periodic speech/status bubbles, representative arm and monitor motion, 1.2-second finite scene-local camera entry.
- **4.6:** Warm meeting room, four seated participants, one board presenter, discussion bubbles, board strokes and opt-in head motion; one 10-second discussion timeline.
- **4.7:** The exact shared Slide 3 laboratory composition with bear, snake and lion replacing human occupants, damage overlays, and the same robot in panic pose with a six-second pacing loop. Supersedes the historical Slide 4 office reuse and employee entry/exit storyboard.
- **4.8:** The exact shared Slide 2 factory composition with seven happy workers, seven distinct balloon colors, and 24 deterministic shared confetti pieces. One 14-second cycle with two falling confetti bursts, quiet holds and rotor-only factory motion. Supersedes the historical one-shot confetti requirement. Semantic `Thank You` remains unchanged; uppercase styling is local.

## Approved architectural decisions

| Decision | Outcome |
|---|---|
| D01 | APPROVED — pure ModernFactoryWorld extraction, preserving existing Slide 2 artwork, entry, workers and CSS |
| D02 | APPROVED — optional `headTarget` on Worker, default false, opt-in head group marker only |
| D03 | APPROVED — character and device counts as delivered above |
| D04 | APPROVED — scene-local geometry, palettes, timelines and permitted alignment refinement |
| D05 | APPROVED — one combined 4.5–4.8 implementation commit; separate documentation closure |
| D06 | APPROVED — finite, scene-local laboratory camera approach; no new scroll coupling |

Final local alignment refinements: lab and meeting room origin `(800,340,2.5)` rather than `(800,345,2.5)`; lab robot raw anchor `(132,22)` rather than `(104,35)`; raised laboratory seating with 24-unit occupant lift; meeting participant 1 moved to `(126,50)` from `(48,108)`. Both laboratory variants use the same anchors. These in-scope adjustments were disclosed with implementation and subsequently accepted as part of the Product Owner's manual QA.

## Architecture and regression preservation

- One native document scroll authority, central scene registry and existing route/history ownership.
- Six persistent presentation anchors, five content pins/spacers, five natural transition gaps targeting 100vh (±2 CSS px), and the closing scene without pinning.
- Existing 0–90-degree Perspective Page Turn, left hinge, midpoint/hysteresis, instant toolbar/keyboard navigation and no wrapping.
- Decorative artwork uses existing background/effects slots and independent overlay/foreground layers; no new artwork transform on pin, stage, carrier or foreground.
- Shared `SceneMotionProvider` and `useSceneMotion` govern committed stable ownership, visibility, ready geometry, transition freeze, pause/resume and static reversion. Motion mode retains existing size/fit/reduced-motion conditions. Homepage has its separate accepted motion hook.
- Pure `LaboratoryWorld` and `ModernFactoryWorld` compose reusable artwork without a second scene canvas or motion owner. Scene wrappers own their finite entry or single coordinated GSAP loop.
- No new npm dependencies, WebGL, Three.js, canvas renderer, backend, authentication, database, automated test files or CI/CD workflows.

## Manifest and source review

The independent recursive Git tree comparison (both trees untruncated) found 77 baseline blobs and 111 final blobs: 34 additions, 15 modifications, 62 unchanged paths and zero deletions. The 49-path aggregate is the distinct-path count across the entire sprint, not the sum of repeated changes across individual commits.

All changes were confined to the shared visual system and presentation shell bridge, scene artwork, homepage/slide integration and the accepted branding asset. Navigation, scroll and transition engine sources, route/content configuration, content files, existing package manifests, dependency lockfile, hosting configuration and previous sprint reports were unchanged across the entire sprint. The approved `PresentationShell` bridge was introduced in 4.1; it was not altered by 4.5–4.8.

The last combined runtime commit matched the approved 25-path manifest exactly. No unrelated paths were present. Its baseline is the accepted 4.4 SHA; ahead 1, behind 0.

### Combined 4.5–4.8 manifest

Paths relative to `apps/presentation/src/`.

| Operation | Path |
|---|---|
| Added | `components/scenes/laboratory/laboratoryGeometry.ts` |
| Added | `components/scenes/laboratory/LaboratoryWorld.tsx` |
| Added | `components/scenes/laboratory/ServerRack.tsx` |
| Added | `components/scenes/laboratory/AIRobot.tsx` |
| Added | `components/scenes/laboratory/LaboratoryScene.tsx` |
| Added | `components/scenes/laboratory/laboratoryScene.css` |
| Added | `components/scenes/shared/SpeechBubble.tsx` |
| Added | `components/scenes/office-team/OfficeTeamScene.tsx` |
| Added | `components/scenes/office-team/officeTeamScene.css` |
| Added | `components/scenes/unexpected-office/AnimalVisitors.tsx` |
| Added | `components/scenes/unexpected-office/UnexpectedOfficeScene.tsx` |
| Added | `components/scenes/unexpected-office/unexpectedOfficeScene.css` |
| Added | `components/scenes/modern-factory/ModernFactoryWorld.tsx` |
| Added | `components/scenes/celebration/CelebrationScene.tsx` |
| Added | `components/scenes/celebration/celebrationScene.css` |
| Modified | `components/scenes/modern-factory/ModernFactoryScene.tsx` |
| Modified | `pages/slides/slide3/slide3.tsx` |
| Modified | `pages/slides/slide3/slide3.css` |
| Modified | `pages/slides/slide4/slide4.tsx` |
| Modified | `pages/slides/slide4/slide4.css` |
| Modified | `pages/slides/slide5/slide5.tsx` |
| Modified | `pages/slides/slide5/slide5.css` |
| Modified | `pages/slides/slide6/slide6.tsx` |
| Modified | `pages/slides/slide6/slide6.css` |
| Modified | `components/scenes/shared/Worker.tsx` |

### Targeted source equivalence checks

- Reversing the factory world's conditional motion switches and comparing the moved art blocks against the original 4.4 source yields an exact match. The original sunlight entry and worker blocks also match exactly. Slide 2 retains the `full` motion variant; Slide 6 selects `rotor-only`.
- Reversing the three Worker opt-in edits yields the exact original 4.4 source. Default rendering and pose definitions remain unchanged.
- Both Slide 3 and Slide 5 use `LaboratoryWorld` and the same geometry module; normal/damaged variants and assist/panic poses are explicit.
- The accepted lifecycle adapter and CSS gate remain frozen after 4.1. Scene 3 has a finite 1.2-second entry, with scoped CSS motion; Scene 4 uses a ten-second loop; Scene 5 uses a six-second loop; Scene 6 uses a 14-second loop plus rotor motion. These are configured durations, not independently measured runtime frame rates.
- No additional public artwork was added by the last combined commit. The entire sprint added one existing accepted branding asset, `apps/presentation/public/assets/branding/vesacons.webp`, 2,918 bytes (Git tree metadata). Source bytes, public asset bytes and built bundle bytes are distinct metrics.

## Build and performance evidence

Local terminal output supplied by the Product Owner for the final implementation recorded successful `npm.cmd run lint` and `npm.cmd run build` (`tsc -b && vite build`), Vite 8.4.1, and a successful push. The transcript showed a clean working tree after commit and matching local/remote tracking SHA.

| Metric | Recorded candidate value | Evidence |
|---|---|---|
| Lint | Successful, no ESLint errors shown | Owner terminal transcript |
| TypeScript / Vite build | Successful | Owner terminal transcript |
| Modules transformed | 2,291 | Vite output |
| Build elapsed | 840 ms | Vite output |
| JS bundle | 431.45 kB; gzip 140.41 kB | `dist/assets/index-DPpizfda.js` |
| CSS bundle | 28.45 kB; gzip 6.83 kB | `dist/assets/index-Cpr6XM6a.css` |
| HTML | 0.59 kB; gzip 0.34 kB | `dist/index.html` |
| Dev startup | 331 ms | Vite output; localhost:5173 |
| Baseline gzip comparison | Not recorded in supplied evidence | No numeric delta claimed |
| FPS/frame duration, CPU/GPU, heap, long tasks, compositor layers | Not independently measured; owner acceptance reported | Raw traces and environment details not supplied |
| Geometry, contrast, viewports, computed motion gate | Owner acceptance reported; raw individual measurements not supplied | No independent numeric PASS claimed |

The npm `store-dir` environment-config warning and Git LF/CRLF conversion notices did not prevent lint/build, staging or push. They are nonblocking observations; no dependency or line-ending configuration was changed for closure.

The approved 60 FPS at 60 Hz (~16.7 ms/frame), no recurring long tasks over 50 ms, WCAG AA and geometry tolerances remain design/acceptance targets. This report does not fabricate measurements or guarantee these targets on arbitrary hardware. The original Old Factory motion includes a synchronized pumpjack beam/rod and separate chimney effects; no new across-all-scenes numeric running-animation count is asserted from source alone.

## Manual acceptance record

The final updated acceptance matrix has 68 controls. The Product Owner reported completing all manual tests successfully and approved the runtime. In a subsequent message the Product Owner reported a successful release and requested closure. No individual test result log, browser traces, production release log or route-by-route live QA record was supplied with that statement.

Status notation: **OWNER PASS** means included in the Product Owner's aggregate manual acceptance, not an independently executed test. **SOURCE PASS** means independently verified at source/manifest level only. **OWNER REPORTED** means the owner reported the relevant result but detailed evidence is unavailable. **PENDING** means the operation has not yet been independently verified. D03 is not a numerical performance PASS; D06 and D07 do not imply an independently verified Firebase artifact or individual live test. D08 cannot pass before this documentation is committed and checked remotely.

| Group | Controls |
|---|---:|
| A — Original visual acceptance | 16 |
| B — Geometry/navigation/engine regression | 12 |
| C — Activity, accessibility, resilience | 12 |
| D — Build, performance, release | 8 |
| E — New scene-specific acceptance | 20 |
| Total | 68 |


### A — Visual acceptance

| ID | Control | Recorded status |
|---|---|---|
| A01 | Homepage subtle start animation; no change from 4.2. | OWNER PASS — aggregate report |
| A02 | Slide 1 old factory/overcast/smoke/pumpjack/unhappy workers unchanged. | OWNER PASS — aggregate report |
| A03 | Slide 2 colorful modern factory, clean air, turbine, solar, happy workers unchanged. | OWNER PASS — aggregate report |
| A04 | Slide 1/2 same factory silhouette/placement/world continuity. | OWNER PASS — aggregate report |
| A05 | Slide 3 lab and local approach effect. | OWNER PASS — aggregate report |
| A06 | Slide 4 office meeting, board and discussion. | OWNER PASS — aggregate report |
| A07 | Slide 5 same lab as Slide 3, bear/snake/lion (approved species), damaged devices and panicked robot pacing. | OWNER PASS — aggregate report |
| A08 | Slide 6 same modern factory as Slide 2, larger crowd releasing colored balloons and periodic confetti. | OWNER PASS — aggregate report |
| A09 | THANK YOU readable and stable; quiet intervals, no distracting continuous full-screen effects. | OWNER PASS — aggregate report |
| A10 | Eligible scene loops progress without scrolling. | OWNER PASS — aggregate report |
| A11 | Inactive loops pause; no offscreen autonomous animation. | OWNER PASS — aggregate report |
| A12 | All five reverse scroll transitions work. | OWNER PASS — aggregate report |
| A13 | Overlays keep foreground readable. | OWNER PASS — aggregate report |
| A14 | Toolbar accessible on every slide. | OWNER PASS — aggregate report |
| A15 | No missing asset or console error/warning. | OWNER PASS — aggregate report |
| A16 | Lightweight SVG 2.5D scope preserved, no forbidden runtime/dependency. | OWNER PASS — aggregate report |

### B — Geometry/navigation/engine regression

| ID | Control | Recorded status |
|---|---|---|
| B01 | Homepage wheel never starts; native click/Enter/Space start; focus. | OWNER PASS — aggregate report |
| B02 | Six direct routes, F5, Back/Forward, 404, trailing slash behavior unchanged. | OWNER PASS — aggregate report |
| B03 | Toolbar Prev/Next and arrow keys instant; no wrap; modifier/editable guards. | OWNER PASS — aggregate report |
| B04 | Six anchors, five pins/spacers; Slide 6 no pin. | OWNER PASS — aggregate report |
| B05 | Five gaps H±2px and pin targets 255/340/510/255/340vh; no layout drift. | OWNER PASS — aggregate report |
| B06 | 19 content steps, IDs, weights, JPG, layout/hold and reverse unchanged. | OWNER PASS — aggregate report |
| B07 | Page Turn 0/25/50/75/100%, stop/reverse no blank/flash/mirror. | OWNER PASS — aggregate report |
| B08 | Midpoint + 4px hysteresis URL/title/counter; rapid scroll. | OWNER PASS — aggregate report |
| B09 | Mid-gap resize/F11 restores logical fraction. | OWNER PASS — aggregate report |
| B10 | Mid-content resize restores logical step. | OWNER PASS — aggregate report |
| B11 | Explicit navigation wins over geometry refresh; no stale visual. | OWNER PASS — aggregate report |
| B12 | No horizontal overflow at desktop viewports. | OWNER PASS — aggregate report |

### C — Activity, accessibility, resilience

| ID | Control | Recorded status |
|---|---|---|
| C01 | Active+ready+motion+visible gate, single committed eligible owner. | OWNER PASS — aggregate report |
| C02 | Both transition planes freeze decoration; Page Turn unaffected. | OWNER PASS — aggregate report |
| C03 | Hidden tab/resume pauses without duplicate entry or wall-clock catch-up. | OWNER PASS — aggregate report |
| C04 | Reduced-motion initial and mid-gap toggle gives readable static art. | OWNER PASS — aggregate report |
| C05 | 899px, short viewport, mobile portrait, 200% zoom flow fallback. | OWNER PASS — aggregate report |
| C06 | Decorative SVG aria-hidden/nonfocusable, no pointer interception, focus visible. | OWNER PASS — aggregate report |
| C07 | Slide 2 entry/reveal unchanged after extraction; no flash/replay spam. | OWNER PASS — aggregate report |
| C08 | Slide 3 camera local, finite once per stable episode, no pin transform/layout change. | OWNER PASS — aggregate report |
| C09 | Slide 5 robot pacing two cycles, exact reset, interruption/hidden/re-entry behavior. | OWNER PASS — aggregate report |
| C10 | Slide 6 periodic cycle pause/resume, no duplicate timeline on resize/visibility, true leave/re-enter starts correctly; static mode meaningful. | OWNER PASS — aggregate report |
| C11 | StrictMode/HMR and five Home/Start cycles; cleanup/no accumulation. | OWNER PASS — aggregate report |
| C12 | Simulated missing placeholder asset fallback; no geometry lock, usable foreground. | OWNER PASS — aggregate report |

### D — Build, performance, release

| ID | Control | Recorded status |
|---|---|---|
| D01 | `npm.cmd run lint` and `npm.cmd run build` exit 0; actual production preview. | OWNER PASS — lint/build transcript; preview covered by aggregate report |
| D02 | Unique SVG IDs, source/public/bundle gzip bytes recorded, no external art requests. | OWNER PASS — candidate gzip and branding bytes recorded; remaining individual evidence unavailable |
| D03 | Baseline/candidate frame/CPU/memory/layers/long tasks measured; no refresh storm. | OWNER REPORTED — integration accepted; numerical trace evidence NOT RECORDED |
| D04 | Frozen engine/config/lockfile/content unchanged, D01/D02-design exceptions approved and reviewed (not checklist IDs). | SOURCE PASS — frozen scope and approved exceptions verified |
| D05 | Combined runtime SHA/manifest and baseline compare verified via GitHub, no unrelated files. | SOURCE PASS — verified 25-path manifest, SHA and compare |
| D06 | Correct Firebase account/project/target/site verified; explicit owner authorization, successful deploy log. | OWNER REPORTED — successful release; target config SOURCE PASS; raw deploy log unavailable |
| D07 | Live smoke/full agreed acceptance all scenes, five transition pairs, routes/nav/flow; no console/network errors. | OWNER REPORTED — successful release and overall acceptance; individual live results not recorded |
| D08 | README + docs/Sprint4.md closure evidence accurate, remote closure diff verified and PO accepted. | PENDING — documentation commit and remote verification |

### E — New scene-specific acceptance

| ID | Control | Recorded status |
|---|---|---|
| E01 | Slide 3 three coders seated at correct stations, computers/keyboard/monitors visible and plausible paint order. | OWNER PASS — aggregate report |
| E02 | Two server racks visible and same model/palette, no unintended blinking. | OWNER PASS — aggregate report |
| E03 | AI robot assist pose visibly touches rack, robot bubble appears intermittently. | OWNER PASS — aggregate report |
| E04 | Coder speech bubbles over heads, clear tails, no fake business copy, periodic appearance. | OWNER PASS — aggregate report |
| E05 | One arm and monitor animate subtly; suppressed idle truly disabled; ≤4 continuous groups. | OWNER PASS — aggregate report |
| E06 | Slide 3 all five weighted steps (.5/1/2/1.5/1) and forward/reverse restoration, 510vh target. | OWNER PASS — aggregate report |
| E07 | Slide 4 team around same table with seated participants and separate standing presenter. | OWNER PASS — aggregate report |
| E08 | Board writing reveal visible, completed static board meaningful. | OWNER PASS — aggregate report |
| E09 | Speech/question bubbles show misunderstanding, two full coordinated cycles and reset. | OWNER PASS — aggregate report |
| E10 | Independent neutral head shakes and unchanged Worker defaults across earlier/other scenes (D02 APPROVED; mandatory). | OWNER PASS — aggregate report |
| E11 | Slide 3 vs 5 screenshots and anchors match room/walls/desks/chairs/racks/robot placement exactly. | OWNER PASS — aggregate report |
| E12 | Slide 5 recognizable bear/snake/lion at stations instead of humans; gentle comic style. | OWNER PASS — aggregate report |
| E13 | Equipment damage obvious (screen + server), no geometry displacement, no violence/physics. | OWNER PASS — aggregate report |
| E14 | Same robot silhouette, arms raised, smooth back-and-forth movement with no collisions or jumps. | OWNER PASS — aggregate report |
| E15 | Slide 2 before/after extraction screenshot, paths/colors/paint order and 4 existing loops + sunlight entry equivalent. | OWNER PASS — aggregate report |
| E16 | Slide 6 same sun/terrain/factory/turbine/solar/greenery/birds and original worker anchors as Slide 2. | OWNER PASS — aggregate report |
| E17 | Seven proposed/approved celebrants, each releases distinct colored balloon with moving string; reset while hidden and no visible teleport. | OWNER PASS — aggregate report |
| E18 | Exactly 24 existing confetti pieces (or approved revised budget), at least two timed top-down bursts per agreed cycle, quiet holds, no extra hook. | OWNER PASS — aggregate report |
| E19 | Slide 6 title semantic Thank You, uppercase visual, no pin/extra gap, Next disabled, Prev/Home direct navigation. | OWNER PASS — aggregate report |
| E20 | New scenes at 4:3/16:10/ultrawide/mobile, actual overlay contrast, static fallback shows story and all content; no local CSS leakage. | OWNER PASS — aggregate report |

## Firebase production release

| Field | Value |
|---|---|
| Project | `sunumvesa` |
| Hosting target | `presentation` |
| Hosting site | `sunumvesacons` |
| Build output | `apps/presentation/dist` |
| SPA rewrite | `**` → `/index.html` |
| Live URL | https://sunumvesacons.web.app/ |
| Runtime SHA | `a3325c52c17503566ac4a40ddd3311784edc37b6` (intended, verified GitHub runtime checkpoint) |
| Release outcome | Successful, reported by Product Owner on 2026-12-06 |
| Firebase release version / timestamp / log | Not supplied; not independently verified |
| Deployed artifact hash / independent live browser QA | Not verified during this source review |

The final runtime `.firebaserc` and `firebase.json` were independently read from GitHub and match the accepted project/site/target and output path. The assistant did not perform a Firebase write or deploy. The Product Owner performed release operations. No second deployment is required for the documentation-only closure commit.

## Carryovers and limitations

| ID | Sprint 3.5 carryover | Sprint 4 outcome |
|---|---|---|
| S3.5-01 | GPU/compositing cost | Owner accepted integrated behavior; raw frame, CPU/GPU, layer and heap evidence not supplied. Retain measurement evidence for later regression comparisons. |
| S3.5-02 | Scene activity | Shared provider/adapter implemented, verified in source; owner manual acceptance reported. |
| S3.5-03 | Clipping and responsive fit | Owner manual acceptance reported; actual viewport, contrast and geometry measurements not independently captured. |

No release-blocking defect was reported or found within the reviewed source. The remaining evidence gaps are expressly recorded; they are not claimed to be independent runtime verification. The final source review compared commit ancestry, complete Git trees, approved manifests and selected critical sources; it did not execute the full repository build, a browser benchmark or a production artifact checksum. Previous isolated static JSX/SVG and syntax checks are not substitutes for browser runtime verification. The Product Owner's acceptance is the basis of the PASSED status.

## Documentation closure and next sprint

Only `README.md` (modified) and `docs/Sprint4.md` (added) are in the proposed documentation checkpoint. Commit message: `docs: record Sprint 4 acceptance`. The runtime SHA above remains the release checkpoint, not the future documentation SHA.

Sprint 4 is accepted by the Product Owner and release success has been reported. Formal closure is complete only after the two-file documentation commit is pushed and independently verified against the runtime SHA. The documentation verification must confirm exactly one new commit, two documentation paths and no runtime changes. Until then D08 remains PENDING.

Gate A: PASSED.

Gate B: PASSED.

Sprint 5: NEXT — planning and implementation are outside this closure scope. Start from the verified documentation HEAD, preserving the accepted runtime and project isolation.

See [Sprint3.5.md](Sprint3.5.md) for the accepted 3D Scene Transition Engine baseline.
