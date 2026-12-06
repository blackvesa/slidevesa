// file-path: apps/presentation/src/types/transition.types.ts
import type { GeometrySnapshot } from '../engine/sceneRegistry'

export interface TransitionPreset {
  readonly id: 'white-cube-gallery'
  /** In-flow passage only. Together with the native stage exit this is 200vh. */
  readonly distanceVh: number
  readonly perspectiveRatio: number
  readonly minimumScale: number
  readonly panelSpacingRatio: number
  readonly zoomOutEnd: number
  readonly travelEnd: number
  readonly tolerancePx: number
}

export interface TransitionPair {
  readonly from: number
  readonly to: number
  readonly preset: TransitionPreset
}

export interface TransitionSceneRef {
  readonly index: number
  readonly anchor: HTMLElement
  readonly stage: HTMLElement
  readonly visual: HTMLElement | null
  readonly surface: HTMLElement | null
}

export interface TransitionFrame {
  readonly progress: number
  readonly cameraX: number
  readonly cameraZ: number
}

export interface TransitionBridge {
  render(snapshot: GeometrySnapshot, y: number, owner: number | null): void
  reset(): void
}
