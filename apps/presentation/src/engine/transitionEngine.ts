// file-path: apps/presentation/src/engine/transitionEngine.ts
import { TRANSITION_PAIRS } from '../config/transitions.config'
import type { GeometrySnapshot } from './sceneRegistry'
import type { TransitionBridge, TransitionFrame, TransitionPair, TransitionSceneRef } from '../types/transition.types'

type Geometry = Omit<GeometrySnapshot, 'generation'>
interface PreparedPair {
  readonly config: TransitionPair
  readonly outgoing: TransitionSceneRef
  readonly incoming: TransitionSceneRef
  readonly gallery: HTMLElement | null
  readonly start: number
  readonly end: number
}

// Preserve the existing pure frame helper contract for compatibility. The
// gallery renderer consumes only progress; no live plane transform is applied.
export function resolveTransitionFrame(pair: Pick<PreparedPair, 'start' | 'end' | 'config'>, y: number): TransitionFrame | null {
  const { start, end, config: { preset } } = pair
  if (!Number.isFinite(y) || !Number.isFinite(start) || !Number.isFinite(end) || end <= start || y <= start || y >= end) return null
  const progress = Math.min(1, Math.max(0, (y - start) / (end - start)))
  return {
    progress,
    outgoingY: y - start,
    incomingY: y - end,
    rotation: progress * preset.rotationDegrees,
    shade: Math.sin(Math.PI * progress) * preset.shadeMax,
  }
}

/** Existing registry bridge, now used solely for scene-activity markers and
 * optional local artwork zoom. Native document flow owns all movement. */
export function createTransitionEngine(): TransitionBridge & {
  prepare(scenes: readonly TransitionSceneRef[], geometry: Geometry): void
} {
  const warned = new Set<string>()
  let pairs: PreparedPair[] = []
  let preparedGeometry: Geometry['scenes'] | null = null
  let active: PreparedPair | null = null
  let lastZoom = ''

  function warnOnce(key: string, message: string) {
    if (warned.has(key)) return
    warned.add(key)
    console.warn(`SlideVesa: gallery transition ${message}`)
  }

  function reset() {
    if (active) {
      delete active.outgoing.anchor.dataset.transitionRole
      delete active.incoming.anchor.dataset.transitionRole
      active.gallery?.style.removeProperty('--gallery-zoom')
      active = null
    }
    lastZoom = ''
  }

  function prepare(scenes: readonly TransitionSceneRef[], geometry: Geometry) {
    reset()
    pairs = []
    preparedGeometry = null
    if (geometry.mode !== 'motion') return
    for (const config of TRANSITION_PAIRS) {
      const from = geometry.scenes.find(scene => scene.index === config.from)
      const to = geometry.scenes.find(scene => scene.index === config.to)
      const outgoing = scenes.find(scene => scene.index === config.from)
      const incoming = scenes.find(scene => scene.index === config.to)
      if (!from || !to || !outgoing || !incoming || !Number.isFinite(from.pinEnd) ||
          !Number.isFinite(to.start) || to.start <= from.pinEnd) {
        warnOnce(`gap:${config.from}`, `${config.from}→${config.to} has invalid geometry; native travel retained.`)
        continue
      }
      const sibling = outgoing.anchor.nextElementSibling
      const gallery = sibling instanceof HTMLElement && sibling.dataset.galleryFrom === String(config.from) &&
        sibling.dataset.galleryTo === String(config.to) ? sibling : null
      const expectedHeight = geometry.viewport * config.preset.distanceVh / 100
      const expectedGap = geometry.viewport + expectedHeight
      if (!gallery || Math.abs(gallery.offsetHeight - expectedHeight) > config.preset.tolerancePx ||
          Math.abs(to.start - from.pinEnd - expectedGap) > config.preset.tolerancePx) {
        warnOnce(`layout:${config.from}`, `${config.from}→${config.to} passage geometry differs from target; native travel retained.`)
      }
      // Even without decorative artwork, pause decorative scene motion through
      // the measured gap. Never hide, pin, translate, or rotate either scene.
      pairs.push({ config, outgoing, incoming, gallery, start: from.pinEnd, end: to.start })
    }
    preparedGeometry = geometry.scenes
  }

  function render(snapshot: GeometrySnapshot, y: number) {
    if (snapshot.mode !== 'motion' || snapshot.scenes !== preparedGeometry) { reset(); return }
    const pair = pairs.find(item => y > item.start && y < item.end)
    const frame = pair ? resolveTransitionFrame(pair, y) : null
    if (!pair || !frame) { reset(); return }
    if (active !== pair) {
      reset()
      active = pair
      // The existing SceneMotionProvider observes these markers to pause
      // both decorative scene timelines until a stable landing.
      pair.outgoing.anchor.dataset.transitionRole = 'outgoing'
      pair.incoming.anchor.dataset.transitionRole = 'incoming'
    }
    // Small, bounded perspective-art zoom only. No layout reads, extra scroll
    // listener, timing tween or competing rAF; reversal uses absolute progress.
    const travel = Math.max(0, Math.min(1, (frame.progress - .15) / .7))
    const zoom = (1 + .16 * travel).toFixed(4)
    if (pair.gallery && zoom !== lastZoom) {
      pair.gallery.style.setProperty('--gallery-zoom', zoom)
      lastZoom = zoom
    }
  }

  return { prepare, render, reset }
}
