// file-path: apps/presentation/src/types/sceneVisual.types.ts
export type ScenePaletteName = 'old' | 'modern' | 'lab' | 'office' | 'unexpected' | 'celebration'
export type SceneMotionState = 'paused' | 'running' | 'static'
export type SceneTimelineKind = 'loop' | 'entry'
export type WorkerPose = 'tired' | 'neutral' | 'surprised' | 'happy'
export type WorkerPosture = 'standing' | 'seated'
export interface ArtworkPlacement {
  x?: number
  y?: number
  scale?: number
}
export interface SceneMotionSnapshot {
  readonly state: SceneMotionState
  readonly owner: boolean
  readonly episode: number
}
export interface SceneMotionStore {
  read(index: number): SceneMotionSnapshot
  subscribe(listener: () => void): () => void
  claimEntry(index: number, episode: number): boolean
}
