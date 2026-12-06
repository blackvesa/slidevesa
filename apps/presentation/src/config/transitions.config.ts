// file-path: apps/presentation/src/config/transitions.config.ts
import type { TransitionPair, TransitionPreset } from '../types/transition.types'

export const GALLERY_PRESET = Object.freeze({
  id: 'white-cube-gallery',
  distanceVh: 100,
  perspectiveRatio: 1.5,
  minimumScale: 0.35,
  panelSpacingRatio: 1.28,
  zoomOutEnd: 0.30,
  travelEnd: 0.70,
  tolerancePx: 2,
} satisfies TransitionPreset)

export const TRANSITION_PAIRS: readonly TransitionPair[] = Object.freeze(
  [1, 2, 3, 4, 5].map((from) => Object.freeze({ from, to: from + 1, preset: GALLERY_PRESET })),
)
