// file-path: apps/presentation/src/engine/sceneRegistry.ts
import type { TransitionBridge } from '../types/transition.types'

export interface StepGeometry {
  readonly id: string
  readonly start: number
  readonly end: number
}

export interface SceneGeometry {
  readonly index: number
  readonly start: number
  readonly pinEnd: number
  readonly nextStart: number
  readonly boundary: number
  readonly steps: readonly StepGeometry[]
  readonly pinned: boolean
}

export interface GeometrySnapshot {
  readonly generation: number
  readonly mode: 'motion' | 'flow'
  readonly viewport: number
  readonly maxScroll: number
  readonly scenes: readonly SceneGeometry[]
}

interface LogicalPosition {
  index: number
  stepId?: string
  fraction: number
  kind: 'step' | 'gap' | 'scene'
}

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value))
const ratio = (y: number, start: number, end: number) => clamp((y - start) / Math.max(1, end - start), 0, 1)

export function resolveGeometryScene(snapshot: GeometrySnapshot, y: number, previous?: number): number {
  const { scenes, maxScroll } = snapshot
  if (y <= 0) return scenes[0].index
  if (y >= maxScroll - 1) return scenes[scenes.length - 1].index
  const candidate = scenes.find((scene) => y < scene.boundary) ?? scenes[scenes.length - 1]
  // Hysteresis is only for passive scroll; never for explicit placement.
  if (previous !== undefined && candidate.index !== previous) {
    const old = scenes.find((scene) => scene.index === previous)
    if (old && ((candidate.index === previous + 1 && y < old.boundary + 4) ||
      (candidate.index === previous - 1 && y >= candidate.boundary - 4))) return previous
  }
  return candidate.index
}

function capture(snapshot: GeometrySnapshot, y: number): LogicalPosition {
  // Preserve the physical stage's interval even in the transition gap.
  const physical = [...snapshot.scenes].reverse().find((item) => y >= item.start) ?? snapshot.scenes[0]
  const owner = snapshot.scenes.find((item) => item.index === resolveGeometryScene(snapshot, y)) ?? physical
  const scene = snapshot.mode === 'flow' && owner.index > physical.index ? owner : physical
  if (scene.pinned && y >= scene.pinEnd) return {
    index: scene.index, kind: 'gap', fraction: ratio(y, scene.pinEnd, scene.nextStart),
  }
  const step = [...scene.steps].reverse().find((item) => y >= item.start)
  if (step) return { index: scene.index, stepId: step.id, kind: 'step', fraction: ratio(y, step.start, step.end) }
  return { index: scene.index, kind: 'scene', fraction: ratio(y, scene.start, scene.nextStart) }
}

function restore(snapshot: GeometrySnapshot, position: LogicalPosition): number {
  const scene = snapshot.scenes.find((item) => item.index === position.index)
  if (!scene) return 0
  let target = scene.start
  if (position.kind === 'step') {
    const step = scene.steps.find((item) => item.id === position.stepId)
    if (step) target = step.start + (step.end - step.start) * position.fraction
  } else if (position.kind === 'gap') {
    if (scene.pinned) target = scene.pinEnd + (scene.nextStart - scene.pinEnd) * position.fraction
    else if (position.fraction >= 0.5) target = scene.nextStart
    else target = scene.steps[scene.steps.length - 1]?.start ?? scene.start
  } else if (position.kind === 'scene' && !scene.pinned) {
    target = scene.start + (scene.nextStart - scene.start) * position.fraction
  }
  return clamp(target, 0, snapshot.maxScroll)
}

// One instance belongs to the existing App/navigation lifetime. Each shell mount
// obtains a generation lease; stale shell callbacks cannot publish geometry.
export class SceneRegistry {
  private generation = 0
  private revision = 0
  private domRecovery = false
  private snapshot: GeometrySnapshot | null = null
  private logical: LogicalPosition | null = null
  private restoreTop: number | null = null
  private notify: (() => void) | null = null
  private fallback: (() => void) | null = null
  private lastY: number | null = null
  private transition: TransitionBridge | null = null

  connect(notify: () => void, fallback: () => void): number {
    this.resetTransition()
    this.transition = null
    this.generation += 1
    this.domRecovery = false
    this.snapshot = null
    this.logical = null
    this.restoreTop = null
    this.lastY = null
    this.notify = notify
    this.fallback = fallback
    return this.generation
  }

  isCurrent(lease: number): boolean { return this.generation === lease }
  getSnapshot(): GeometrySnapshot | null { return this.snapshot }
  canUseDomRecovery(): boolean { return this.domRecovery }

  setTransitionBridge(lease: number, bridge: TransitionBridge): void {
    if (!this.isCurrent(lease)) return
    this.resetTransition()
    this.transition = bridge
  }

  resetTransition(): void { this.transition?.reset() }

  renderTransition(y: number, owner: number | null): void {
    if (this.snapshot?.mode === 'motion') this.transition?.render(this.snapshot, y, owner)
    else this.resetTransition()
  }

  enableDomRecovery(lease: number): void {
    if (!this.isCurrent(lease)) return
    this.resetTransition()
    this.domRecovery = true
    this.logical = null
    this.restoreTop = null
    this.notify?.()
  }
  noteScroll(y: number): void { if (this.snapshot) this.lastY = y }

  begin(lease: number): void {
    if (!this.isCurrent(lease)) return
    this.resetTransition()
    if (this.snapshot && !this.logical) {
      const changedViewport = this.snapshot.viewport !== window.innerHeight
      this.logical = capture(this.snapshot, changedViewport ? this.lastY ?? window.scrollY : window.scrollY)
    }
    this.domRecovery = false
    this.snapshot = null
    this.restoreTop = null
    this.notify?.()
  }

  publish(lease: number, snapshot: Omit<GeometrySnapshot, 'generation'>): void {
    if (!this.isCurrent(lease)) return
    this.domRecovery = false
    this.snapshot = Object.freeze({ ...snapshot, generation: ++this.revision })
    this.restoreTop = this.logical ? restore(this.snapshot, this.logical) : null
    this.notify?.()
  }

  takeRestoration(): number | null {
    const value = this.restoreTop
    this.restoreTop = null
    this.logical = null
    return value
  }

  requestFallback(): void { this.fallback?.() }

  disconnect(lease: number): void {
    if (!this.isCurrent(lease)) return
    this.resetTransition()
    this.transition = null
    this.generation += 1
    this.domRecovery = false
    this.snapshot = null
    this.logical = null
    this.restoreTop = null
    this.lastY = null
    this.notify = null
    this.fallback = null
  }
}
