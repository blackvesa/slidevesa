// file-path: apps/presentation/src/engine/galleryCamera.ts
import type { TransitionFrame, TransitionPreset } from '../types/transition.types'

const clamp = (x: number) => Math.max(0, Math.min(1, x))
// Zero velocity/acceleration at phase boundaries. No elapsed time or direction state.
const ease = (x: number) => { const t = clamp(x); return t * t * t * (t * (t * 6 - 15) + 10) }

export function resolveGalleryCamera(progress: number, width: number, height: number, preset: TransitionPreset): TransitionFrame {
  const p = clamp(progress)
  const perspective = height * preset.perspectiveRatio
  const far = perspective * (1 - 1 / preset.minimumScale)
  const zoom = p <= preset.zoomOutEnd
    ? ease(p / preset.zoomOutEnd)
    : p >= preset.travelEnd ? 1 - ease((p - preset.travelEnd) / (1 - preset.travelEnd)) : 1
  const travel = ease((p - preset.zoomOutEnd) / (preset.travelEnd - preset.zoomOutEnd))
  return { progress: p, cameraX: width * preset.panelSpacingRatio * travel, cameraZ: far * zoom }
}
