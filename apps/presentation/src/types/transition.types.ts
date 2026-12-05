// file-path: apps/presentation/src/types/transition.types.ts
import type { GeometrySnapshot } from '../engine/sceneRegistry'

export interface TransitionPreset {
  readonly id: 'perspective-page-turn'
  readonly distanceVh: number
  readonly perspectiveRatio: number
  readonly rotationDegrees: number
  readonly shadeMax: number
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
  readonly outgoingY: number
  readonly incomingY: number
  readonly rotation: number
  readonly shade: number
}

export interface TransitionBridge {
  render(snapshot: GeometrySnapshot, y: number, owner: number | null): void
  reset(): void
}
