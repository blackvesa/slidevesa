<!-- file-path: docs/Sprint6-Visuals.md -->
# Sprint 6 — Final Visual Integration

Baseline: `2146420bdba194eace9c3aafe47296c5773c2cb2` (`main`, `feat: integrate approved Turkish presentation content`). Product Owner reports all previous text checks passed. This package is a visual integration candidate, not a declaration of final Sprint acceptance.

- Exactly ten input assets copied byte-for-byte from `PermittaPortal-Sprint6-Visuals.zip`; SHA-256 checked against the previous handoff, and both original WebPs compared directly.
- Destination: `apps/presentation/public/assets/images/permittaportal/`. URL base: `/assets/images/permittaportal/`. Vite public assets are copied to dist without re-encoding.
- Only five content files, one CSS file, README and this document are changed/added in addition to the ten assets. Existing captions, forty bullets, IDs, layouts, weights, role labels, homepage, slide6, Firebase config, dependencies and engine files are preserved.
- `object-fit: contain` with centered placement, non-overlapping caption row, same outer square footprint and existing viewport cap. The same selector covers gallery canvases; existing gallerySnapshot copies computed object-fit/position and image dimensions; no change to scroll or gallery logic. The existing placeholder-caption conditional removes `Planlanan görsel:` automatically for the ten new image URLs.
- Existing image error fallback remains; no new modal, zoom gesture, route or control. Small details in dense tables or 442–447px mockups may require browser zoom or opening the asset separately. No promise of perfect legibility at every viewport. Neither the WebPs nor the PNGs are edited or regenerated. All mockups are conceptual/representative; not working SAP screens.
- Privacy: names in original tables are replaced with person labels, but actual shift patterns and sensitive leave labels remain; re-identification cannot be ruled out. Owner explicitly requested exact copies. Confirm authorization before public GitHub/Firebase publication. Do not include non-anonymized `veri1.webp` or `veri2.webp`.

## Asset mapping and integrity

| Step ID | File | Dimensions | SHA-256 |
|---|---|---|---|
| `s1-step-1` | `veri1_anonim.webp` | 1370 × 1050 | `3911bb243be780ac5d2d9fb7aa2d92aea159151a3f95044553bb4f1a39b6e790` |
| `s1-step-2` | `veri2_anonim.webp` | 1259 × 1087 | `3bdaec73e72b58adcfd8b401df83fecaa4d62c56d0347fa1446587b2b8e7840d` |
| `s2-step-1` | `slide2-a-dijital-izin-yonetimi.png` | 447 × 447 | `1e41b9fa987f524f3b985391342b96282217dad744c2cb46b97c5098dd56a763` |
| `s2-step-2` | `slide2-b-erp-entegrasyonu.png` | 447 × 447 | `42c582d37d4407a49f83bdb656c3f00a49480ae0f4f7f99353b5e1c82c7d2e03` |
| `s3-step-1` | `slide3-a-operasyonel-onay.png` | 447 × 447 | `22441ffa5919e97447f8d47ca9bc70c6cb8bf6f7860d7b056f8fbb09ec98ba3b` |
| `s3-step-2` | `slide3-b-izin-hakki-dogrulama.png` | 447 × 447 | `084f9a350a231b05bfda89a7aa2d37daef23f130f19f04e0e4433d21450a99f2` |
| `s4-step-1` | `slide4-a-calisan-paneli.png` | 443 × 443 | `25ae59540c5246840a7c4ab63ecd9a167e9cff7dd09621e0bdb30585785f0257` |
| `s4-step-2` | `slide4-b-yonetici-ik-paneli.png` | 444 × 444 | `ee34a565f00559bedea8b455315814003f02a7756822defb28278d8b16111908` |
| `s5-step-1` | `slide5-a-karar-matrisi.png` | 445 × 445 | `3e4cacc8b261c23c03174f267dd3fe803891677fc3f10170dafb80fa7d87d876` |
| `s5-step-2` | `slide5-b-istisna-denetim.png` | 442 × 442 | `c37730c33e4b28a03d8aeba5d0f68b146cba5acf1c4174102e11e8c803797f10` |

## Manual acceptance (owner)

- [ ] Local clean baseline preflight, installation, `npm ci`, `npm run lint`, `npm run build`; verify all ten files exist in `apps/presentation/dist/assets/images/permittaportal/` with identical hashes.
- [ ] `/slide1`: both original tables, dates/headers, last row and last column completely visible; no cropping, overlays or distortion. Confirm authorization for public use (including sensitive leave labels).
- [ ] `/slide2`–`/slide5`: each pair matches its caption; no placeholder label or missing image; eight mockups checked for Turkish text, status colors, decision matrix, dates and conceptual correctness. Verify PP-0042, 16–18.12.2026, 3 days, balance 11→8 where shown. Existing mockup small-text quality is not improved by this integration.
- [ ] At 1920×1080, 1366×768, 1366×657, 1280×720 and 1024×600, verify card/caption/toolbar fit and all four bullets per step; no clipping or unexpected normal-flow fallback on accepted desktop configurations. At 900×560, 390×844, 320×568, landscape mobile, 125%/150% zoom and reduced motion, ensure content stays accessible; normal flow is acceptable when existing fit guard requires it.
- [ ] Five galleries: forward and reverse, trackpad/wheel, fast scroll, resize mid-transition; outgoing last card and incoming first card have the correct image and matching caption; no crop, blank texture or gallery freeze. Cold load, hard reload and deep links, toolbar and keyboard navigation, back/forward. Existing homepage and slide6 animations unchanged.
- [ ] Preview channel: all seven routes and direct asset URLs return the intended content; inspect browser console/network (no missing assets). Full rehearsal within ten minutes; check real projector legibility and have local backup.
- [ ] Production only after owner approval and privacy check; verify live routes and visual integrity. Record final commit and owner acceptance in a separate closure document, retaining foundation tag.

## Isolated layout verification

Chromium fixture with real image bytes, approved card text and the relevant baseline CSS plus the new rule: 90/90 media checks passed (10 assets × 9 viewport/mode combinations). Desktop motion fit: 30/30 content scenes, including 1920×1080, 1366×768, 1366×657, 1280×720, 1024×600, 900×560. Flow: 390×844, 320×568, 844×390, with no horizontal overflow. Every image decoded, had positive dimensions, used `contain` and remained above the caption. Isolated img-to-canvas conversion using the existing snapshot property-copy behavior preserved all ten image dimensions within 1px and retained `contain` at 1366×657. This fixture does not run the actual React/GSAP navigation, renderer or gallery timeline. No automated test files are shipped in the repository payload.

## Evidence boundary

Baseline source and asset bytes were verified. Isolated DOM layout and installer checks are development evidence only; full React/GSAP runtime, workspace build and hosting acceptance are performed locally by the owner. No remote changes were made by the assistant. Existing image generation artifacts remain unchanged.
