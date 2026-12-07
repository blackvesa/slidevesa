<!-- file-path: docs/Sprint5.5.md -->

# Sprint 5.5 — Spatial Gallery & Rendering Optimization
## Completion Report — Gallery V1 → V2 → V2.1

SlideVesa / PermittaPortal Presentation · 2026-12-07

**Status:** Runtime accepted by the Product Owner; GitHub source verified. Documentation closure is pending the commit of this report and its subsequent remote verification. Sprint 5 and Gate C remain closed/passed; this refinement does not reopen or move the Foundation checkpoint.

| Item | Recorded state |
|---|---|
| Repository / branch | [`blackvesa/slidevesa`](https://github.com/blackvesa/slidevesa) / `main` |
| Foundation checkpoint | [`3a886c6fde0c39b64fe416c73dcb74917da47f59`](https://github.com/blackvesa/slidevesa/commit/3a886c6fde0c39b64fe416c73dcb74917da47f59) |
| Foundation tag | [`v0.1.0-foundation`](https://github.com/blackvesa/slidevesa/tree/v0.1.0-foundation) — annotated, unchanged and independently verified |
| Accepted Sprint 5.5 runtime | [`9a0665730662f6d74d173cbd728b4a53cab054fd`](https://github.com/blackvesa/slidevesa/commit/9a0665730662f6d74d173cbd728b4a53cab054fd) |
| Runtime commit message | `perf: refine gallery visuals and reduce transition rendering overhead` |
| Functional acceptance | PASSED — Product Owner reported that the final application works as intended |
| Remote source verification | PASSED — exact V2.1 parent, change set, four candidate blob hashes and recursive trees |
| Firebase release evidence | Release logs, release ID and deployed artifact SHA not independently verified in this review |
| Documentation closure | Pending; expected single addition `docs/Sprint5.5.md` |
| Next | Sprint 6 — Real Presentation Content Integration |

## 1. Objective and development history

Replace the original horizontal Page Turn effect with a reversible spatial gallery experience. The initial vertical garage-door experiment changed the rotation axis but did not meet the owner's visual and scroll-fluidity expectations; it was rejected locally and is not part of the committed history. The final design separates live presentation surfaces from the gallery camera and keeps the original native-scroll architecture.

| Checkpoint | SHA | Result |
|---|---|---|
| Sprint 5 Foundation | `3a886c6fde0c39b64fe416c73dcb74917da47f59` | Accepted, protected |
| Gallery V1 | `048399b22e3683d42ca827b397a8061b9c47e6a7` | In-flow SVG gallery prototype; committed for iteration, superseded visually |
| Gallery V2 | `fd23d338f2c22a3ea1ffcf11d17c74ddc9cecf34` | CSS 3D spatial camera, frozen visual proxies and five artwork variations; owner accepted |
| Gallery V2.1 | `9a0665730662f6d74d173cbd728b4a53cab054fd` | Final visual polish and rendering optimization; owner accepted |

V1 introduced five independent 100vh gallery passages in native document flow, removed the old live-scene scroll-compensation/rotation approach and established a 200vh measured transition interval (native stage exit plus passage). V2 replaced the static corridor artwork with a single shared spatial compositor, without adding another scroll owner or pin. V2.1 retains this compositor and its camera path while removing decorative exhibit labels, separating wall/floor colors and reducing unnecessary rendering work.

## 2. Approved design contract (G01–G11)

| ID | Final delivered behavior |
|---|---|
| G01 | Modern minimalist gallery: white ceiling and side walls, light-gray tiled floor, pastel sage exhibit wall (V2.1 refinement), subtle lighting. |
| G02 | Zoom out from the current slide, camera travel to the right, zoom in to the next slide; full-screen live slide handoff. |
| G03 | Absolute progress drives the identical camera path in reverse; no direction-dependent timeline. |
| G04 | CSS 3D perspective and spatial planes; React/TypeScript integration, no WebGL or new dependency. |
| G05 | Two frozen visual DOM proxies rather than moving the live pinned slide or mounting duplicate React scenes. |
| G06 | 200vh measured transition per adjacent pair: 100vh released-stage interval plus 100vh in-flow gallery passage. |
| G07 | 30% zoom out / 40% lateral travel / 30% zoom in; deterministic quintic interpolation. |
| G08 | Thin-framed digital exhibit surfaces; V2.1 removes both decorative title/number labels, not semantic slide headings. |
| G09 | One reusable parametric gallery for all five transitions with distinct artwork. |
| G10 | Reduced-motion and normal-flow fallback; transition-specific failures retain native navigation. |
| G11 | Foundation annotated tag and accepted historical Sprint 5 documentation remain unchanged. |

### Exhibition program

| Pair | Decorative art |
|---|---|
| 1 → 2 | Fluted Roman column pedestal, red cloth, gilt Roman portrait head/neck |
| 2 → 3 | Classical pedestal, red cloth, wooden easel and small framed landscape painting |
| 3 → 4 | Abstract bronze sculpture |
| 4 → 5 | Glazed blue-white ceramic vessel |
| 5 → 6 | Gold geometric sculpture |

The artwork consists of original shaded SVG illustrations placed in CSS 3D space. The camera provides spatial parallax; these are not volumetric WebGL meshes. The original art program is unchanged in V2.1.

### Camera and geometry

Progress is derived from the existing registry's measured outgoing `pinEnd` and incoming `start`. The original gallery camera parameters remain: perspective = 1.5 × viewport height, minimum scale = 0.35, panel spacing = 1.28 × slide width, phase boundaries = 0.30 and 0.70. World translation is the inverse of the lateral camera position, with the Z position derived from perspective and scale. No time-dependent smoothing, wheel interception, new scroll writer or additional animation clock is introduced.

Current placeholder content has ten weight-1 steps across Slides 1–5, five 170vh pin targets (850vh total), and five 200vh gallery intervals (1000vh total). Motion-mode max-scroll target is 1850vh; document-height target is 1950vh including the final scene. These are geometry-contract targets, not independently measured values from the deployed application. Future content weights remain data-driven. The homepage and closing THANK YOU scene are not additional gallery transitions.

## 3. Runtime architecture and V2.1 optimization

- `GalleryPassage` supplies measured document-flow distance and a readable fallback. `GalleryViewport` supplies one fixed, decorative, inert and aria-hidden compositor beneath the existing navigation.
- `gallerySnapshot` clones only the existing visual surface and a fresh layout wrapper. It does not mount another React scene, pin spacer or GSAP timeline. SVG IDs/local references are remapped; CSS animation poses are sampled, motion disabled, and visible raster images copied to canvases (2048px maximum intrinsic longest edge). Inactive card images use 1px canvas allocations. Outgoing uses the final card; incoming uses the first card; Slide 6 has no card. Unsupported content or unavailable visible image pixels retain the native fallback.
- `transitionEngine` is driven by the existing registry/navigation frame. It sets the existing two transition-role markers to pause scene motion during traversal. Reset clears proxy hosts, transient compositor state and role markers. The live slide stage/surface is not transformed by the gallery camera.
- V2.1 caches the gallery-world element during preparation and replaces two inherited camera CSS variable writes with a single direct, non-inherited `translate3d` transform on changed camera samples. Unchanged samples do not write again. Reset removes the inline transform. Camera coordinates and rounding are unchanged.
- V2.1 is a narrowly scoped exception to the frozen Scroll Engine: its existing MutationObserver ignores a batch only if every record target is inside the dedicated decorative gallery overlay. Real-scene, mixed and root structural batches retain the original validation path. Resize, font, asset, pin and registry handling remain unchanged.
- V2.1 removes the two exhibit label elements and their update/cleanup/style logic. Real slide headings, routes, toolbar counters and fallback identification remain available. The front-wall gradient uses `#B8CFC3`, `#D6E6DB`, `#C9DFD5`, `#B9CEC1`, with baseboard `#A8BDB1`; floor, side-wall and ceiling colors are unchanged.

## 4. Exact repository scope

Independent recursive Git tree review on 2026-12-07 (all returned trees nontruncated):

| Comparison | Before → after blobs | Added | Modified | Deleted | Unchanged |
|---|---:|---:|---:|---:|---:|
| Foundation → V1 | 117 → 118 | 1 | 3 | 0 | 114 |
| V1 → V2 | 118 → 122 | 4 | 6 | 0 | 112 |
| V2 → V2.1 | 122 → 122 | 0 | 4 | 0 | 118 |
| Foundation → V2.1 (net) | 117 → 122 | 5 | 6 | 0 | 111 |

All net source changes are below `apps/presentation/src/`:

| Operation vs Foundation | Path |
|---|---|
| ADD | `components/presentation/GalleryArt.tsx` |
| ADD | `components/presentation/GalleryPassage.tsx` |
| ADD | `components/presentation/GalleryViewport.tsx` |
| ADD | `engine/galleryCamera.ts` |
| ADD | `engine/gallerySnapshot.ts` |
| MODIFY | `components/presentation/PresentationShell.tsx` |
| MODIFY | `config/transitions.config.ts` |
| MODIFY | `engine/scrollEngine.ts` |
| MODIFY | `engine/transitionEngine.ts` |
| MODIFY | `styles/transitions.css` |
| MODIFY | `types/transition.types.ts` |

The V2.1 commit has exactly one parent, `fd23d338f2c22a3ea1ffcf11d17c74ddc9cecf34`, and is one commit ahead, zero behind. Its four changed blobs match the delivered `GalleryV21-Manifest.json` exactly:

| Path (relative to src/) | Expected and actual final Git blob SHA |
|---|---|
| `components/presentation/GalleryViewport.tsx` | `5c1330110f62ff2c0694c5daf7d976cf32316e2b` |
| `engine/scrollEngine.ts` | `162f4cbbc1180553c196ba18cc870660245c4ad5` |
| `engine/transitionEngine.ts` | `f9fc9b9e86352223247b84df069bd3780870842a` |
| `styles/transitions.css` | `a53ed2c97d75872512a7fee0e9ae632df937606e` |

Preserved byte-for-byte vs Foundation: Scene Registry, Navigation Engine, SceneMotionProvider, character/background art sources, homepage START wave, real content files, package manifests/lockfile, Firebase configuration, README and prior sprint documentation. No automated test files, delivery helpers, backups, new dependencies or generated artwork fixtures were committed. The annotated Foundation tag object `6d8548bfbaa9e5f9669f72db9492e44180b9151f` still resolves to `3a886c6fde0c39b64fe416c73dcb74917da47f59`.

## 5. Acceptance and evidence boundaries

| Verification area | Result / basis |
|---|---|
| V2 local lint / TypeScript / Vite production build | PASSED — earlier owner terminal transcript |
| V2 manual QA | PASSED — owner reported all manual controls successful |
| V2.1 final application acceptance | PASSED — owner explicitly reported everything works as intended on 2026-12-07 |
| V2.1 remote scope and integrity | PASSED — exact 4/4 expected Git blobs; 118/118 other blobs unchanged |
| V2.1 full local build transcript and device-level trace | Not supplied in this closure review; no independent numerical runtime claim |
| Firebase preview / production release verification | Not independently verified; no release ID, log or deployed artifact hash recorded |

The owner's functional acceptance covers the delivered gallery experience. No fabricated per-item test log, browser trace, FPS result or deployment evidence is substituted for that acceptance. Earlier V2 isolated tests reported 280/280 forward/reverse progress samples and 40/40 near-endpoint geometry checks across four synthetic viewports. These are not actual React/GSAP application tests.

The V2.1 implementation report records 140 matching forward/reverse camera matrices, stable synthetic extent, cleanup and decorative-only/real/mixed mutation predicate checks at two viewports. Its isolated Chromium CDP style-resolution benchmark used two synthetic 600-circle slide proxies, 240 synchronous updates with forced style reads, three trials per viewport:

| Viewport | V2 median RecalcStyleDuration | V2.1 median RecalcStyleDuration |
|---|---:|---:|
| 1366 × 657 | 235.06 ms | 1.23 ms |
| 1920 × 1080 | 249.89 ms | 1.21 ms |

These results measure deliberately isolated style recalculation, not total rendering time, real-device FPS, GPU cost or production speedup. Full workspace and real-browser integration were not independently run by the assistant. Snapshot capture and rasterization still have a cost. If a hitch recurs, profile entry/exit separately from camera travel before modifying the accepted architecture. Retain native scroll, deterministic progress and current handoff quality.

## 6. Release and closure procedure

Firebase configuration remains `sunumvesa` / hosting target `presentation` / site `sunumvesacons` / build directory `apps/presentation/dist`. Production URL: https://sunumvesacons.web.app/. The intended release workflow uses a preview channel and explicit production approval; source verification is not proof of a hosting release. This documentation-only closure does not require another Firebase deploy.

Expected closure: a single commit with parent `9a0665730662f6d74d173cbd728b4a53cab054fd` adding `docs/Sprint5.5.md` only, message `docs: record Sprint 5.5 gallery acceptance`. Expected tree: 123 blobs, all 122 runtime-baseline blobs unchanged. Verify remote main and the unchanged Foundation tag after push. No new tag, retag, dependency update or runtime modification is authorized by this report.

The README and Sprint5.md intentionally remain historical records of the accepted Foundation. Their earlier Page Turn/100vh descriptions and pending historical closure language do not describe the current runtime. This report supersedes those descriptions for Sprint 5.5; update the current project summary during Sprint 6 planning rather than silently changing more files in this documentation-only commit.

## 7. Sprint 6 handoff — Real Presentation Content Integration

Use the verified post-documentation-closure HEAD as the new working baseline; retain the accepted V2.1 runtime SHA for source comparison. Sprint 6 introduces real presentation copy and images, not a new animation engine. Preserve the native scroll/navigation/registry contracts, gallery camera/proxy lifecycle, artwork and scene animation behavior unless separately approved. Keep the dynamic content model and weighted steps; verify natural fit after introducing real content. Check the gallery proxy's supported content/media and image readiness when adding actual assets. Validate first/last-card visual equivalence, all five handoffs forward/reverse, mouse/trackpad, toolbar/keyboard routes, resize/reduced-motion, actual content layout and START/THANK YOU regressions. The Product Owner retains design and final manual acceptance authority.

**Closure decision:** Sprint 5.5 runtime accepted and remote source verified; documentation-only closure authorized for owner commit. Formal remote documentation verification remains the final checkpoint before Sprint 6 implementation.
