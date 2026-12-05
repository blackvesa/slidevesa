// file-path: apps/presentation/src/config/transitions.config.ts
import type { TransitionPair, TransitionPreset } from '../types/transition.types'

export const PAGE_TURN_PRESET = Object.freeze({
  id: 'perspective-page-turn',
  distanceVh: 100,
  perspectiveRatio: 1.5,
  rotationDegrees: 90,
  shadeMax: 0.22,
  tolerancePx: 2,
} satisfies TransitionPreset)

// Explicitly allow only the five approved adjacent boundaries. No wrap.
export const TRANSITION_PAIRS: readonly TransitionPair[] = Object.freeze(
  [1, 2, 3, 4, 5].map((from) => Object.freeze({ from, to: from + 1, preset: PAGE_TURN_PRESET })),
)
