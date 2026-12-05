// file-path: apps/presentation/src/engine/transitionEngine.ts
import { TRANSITION_PAIRS } from '../config/transitions.config'
import type { GeometrySnapshot } from './sceneRegistry'
import type { TransitionBridge, TransitionFrame, TransitionPair, TransitionSceneRef } from '../types/transition.types'

type Geometry = Omit<GeometrySnapshot, 'generation'>
type Plane = TransitionSceneRef & { visual: HTMLElement; surface: HTMLElement }
interface PreparedPair {
  readonly config: TransitionPair
  readonly outgoing: Plane
  readonly incoming: Plane
  readonly start: number
  readonly end: number
  readonly perspective: number
}
interface HiddenScene {
  node: HTMLElement
  inert: boolean
  ariaHidden: string | null
}

// Pure absolute scroll mapping. Reversal never needs direction or elapsed time.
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

function isPlane(scene: TransitionSceneRef | undefined): scene is Plane {
  return Boolean(scene?.visual && scene.surface && scene.anchor.isConnected &&
    scene.stage.parentElement && scene.anchor.contains(scene.stage) &&
    scene.visual.parentElement === scene.stage && scene.surface.parentElement === scene.visual)
}

function near(a: number, b: number, tolerance: number): boolean {
  return Number.isFinite(a) && Number.isFinite(b) && Math.abs(a - b) <= tolerance
}

function fitsPlane(scene: Plane, viewport: number, tolerance: number): boolean {
  return [scene.stage, scene.visual, scene.surface].every((node) =>
    near(node.offsetHeight, viewport, tolerance) &&
    node.offsetWidth > 0 && near(node.offsetWidth, document.documentElement.clientWidth, tolerance),
  )
}

function validAtEntry(pair: PreparedPair, y: number, viewport: number): boolean {
  // Only on pair entry (or new geometry revision), with both planes neutral.
  // The released GSAP stage should have document top = pinEnd; the next
  // stage should have document top = nextStart. Never read rects each frame.
  const tolerance = pair.config.preset.tolerancePx
  const validate = (plane: Plane, expectedTop: number) => {
    if (!isPlane(plane)) return false
    const stage = plane.stage.getBoundingClientRect()
    const visual = plane.visual.getBoundingClientRect()
    const surface = plane.surface.getBoundingClientRect()
    return near(stage.top, expectedTop, tolerance) && near(stage.height, viewport, tolerance) &&
      near(visual.top, stage.top, tolerance) && near(surface.top, stage.top, tolerance) &&
      near(stage.left, 0, tolerance) && near(visual.left, stage.left, tolerance) && near(surface.left, stage.left, tolerance) &&
      near(stage.width, document.documentElement.clientWidth, tolerance) &&
      near(visual.width, stage.width, tolerance) && near(surface.width, stage.width, tolerance) &&
      near(visual.height, viewport, tolerance) && near(surface.height, viewport, tolerance)
  }
  return validate(pair.outgoing, pair.start - y) && validate(pair.incoming, pair.end - y)
}

export function createTransitionEngine(): TransitionBridge & {
  prepare(scenes: readonly TransitionSceneRef[], geometry: Geometry): void
} {
  const warned = new Set<string>()
  let failed = false
  let pairs: PreparedPair[] = []
  let preparedGeometry: Geometry['scenes'] | null = null
  let active: PreparedPair | null = null
  let hidden: HiddenScene | null = null
  let lastOwner: number | null = null

  function warnOnce(key: string, message: string, error?: unknown) {
    if (warned.has(key)) return
    warned.add(key)
    console.warn(`SlideVesa: scene transition ${message}`, error ?? '')
  }

  function showHidden() {
    if (!hidden) return
    const previous = hidden
    hidden = null
    previous.node.inert = previous.inert
    if (previous.ariaHidden === null) previous.node.removeAttribute('aria-hidden')
    else previous.node.setAttribute('aria-hidden', previous.ariaHidden)
  }

  function clearPlane(plane: Plane) {
    delete plane.anchor.dataset.transitionRole
    plane.visual.style.removeProperty('--transition-y')
    plane.surface.style.removeProperty('--transition-perspective')
    plane.surface.style.removeProperty('--transition-angle')
    plane.surface.style.removeProperty('--transition-shade')
  }

  function reset() {
    showHidden()
    if (active) {
      clearPlane(active.outgoing)
      clearPlane(active.incoming)
      active = null
    }
    lastOwner = null
  }

  function fail(error: unknown) {
    reset()
    failed = true
    pairs = []
    preparedGeometry = null
    warnOnce('engine', 'renderer disabled; native scene travel retained.', error)
  }

  function prepare(scenes: readonly TransitionSceneRef[], geometry: Geometry) {
    reset()
    pairs = []
    preparedGeometry = null
    if (failed || geometry.mode !== 'motion') return
    try {
      if (typeof CSS === 'undefined' || !CSS.supports('transform', 'perspective(1000px) rotateY(45deg)') ||
        !CSS.supports('backface-visibility', 'hidden') || !('inert' in HTMLElement.prototype)) {
        warnOnce('support', 'CSS 3D or inert unavailable; native scene travel retained.')
        return
      }
      const { viewport } = geometry
      for (const config of TRANSITION_PAIRS) {
        const index = geometry.scenes.findIndex((scene) => scene.index === config.from)
        const from = geometry.scenes[index]
        const to = geometry.scenes[index + 1]
        const outgoing = scenes.find((scene) => scene.index === config.from)
        const incoming = scenes.find((scene) => scene.index === config.to)
        const { preset } = config
        const target = viewport * preset.distanceVh / 100
        const tolerance = preset.tolerancePx
        if (!from || !to || to.index !== config.to || !isPlane(outgoing) || !isPlane(incoming) ||
          !Number.isFinite(viewport) || viewport <= 0 || from.nextStart <= from.pinEnd ||
          !near(from.nextStart, to.start, tolerance) || !near(to.start - from.pinEnd, target, tolerance) ||
          !fitsPlane(outgoing, viewport, tolerance) || !fitsPlane(incoming, viewport, tolerance)) {
          warnOnce(`geometry:${config.from}`, `${config.from}→${config.to} has invalid gap or plane geometry; using native travel.`)
          continue
        }
        const perspective = outgoing.surface.offsetWidth * preset.perspectiveRatio
        if (!Number.isFinite(perspective) || perspective <= 0) {
          warnOnce(`perspective:${config.from}`, `${config.from}→${config.to} has invalid perspective; using native travel.`)
          continue
        }
        pairs.push({ config, outgoing, incoming, start: from.pinEnd, end: to.start, perspective })
      }
      // Registry publishes this exact immutable scenes array with its revision.
      preparedGeometry = geometry.scenes
    } catch (error) { fail(error) }
  }

  function syncAccessibility(pair: PreparedPair, owner: number | null): boolean {
    if (owner !== pair.outgoing.index && owner !== pair.incoming.index) return false
    if (owner === lastOwner) return true
    showHidden()
    const invisible = owner === pair.outgoing.index ? pair.incoming : pair.outgoing
    // Never hide the focused element. Toolbar focus is outside both anchors.
    if (invisible.anchor.contains(document.activeElement)) {
      // The new owner's heading may still be occluded by the turning plane.
      // Home is always enabled and outside both scene stacking contexts.
      const target = invisible.anchor.closest('.presentation-shell')
        ?.querySelector<HTMLButtonElement>('.floating-navigation button[aria-label="Back to homepage"]')
      target?.focus({ preventScroll: true })
      if (!target || document.activeElement !== target) return false
    }
    hidden = { node: invisible.anchor, inert: invisible.anchor.inert, ariaHidden: invisible.anchor.getAttribute('aria-hidden') }
    invisible.anchor.inert = true
    invisible.anchor.setAttribute('aria-hidden', 'true')
    lastOwner = owner
    return true
  }

  function render(snapshot: GeometrySnapshot, y: number, owner: number | null) {
    if (failed || snapshot.mode !== 'motion' || snapshot.scenes !== preparedGeometry) { reset(); return }
    try {
      const pair = pairs.find((item) => y > item.start && y < item.end)
      const frame = pair ? resolveTransitionFrame(pair, y) : null
      if (!pair || !frame) { reset(); return }
      if (active !== pair) {
        reset()
        if (!validAtEntry(pair, y, snapshot.viewport)) {
          pairs = pairs.filter((item) => item !== pair)
          warnOnce(`alignment:${pair.config.from}`, `${pair.config.from}→${pair.config.to} stage alignment mismatch; using native travel.`)
          return
        }
        // Mark ownership first so a partial write is always cleaned up.
        active = pair
        pair.incoming.anchor.dataset.transitionRole = 'incoming'
        pair.outgoing.anchor.dataset.transitionRole = 'outgoing'
        pair.outgoing.surface.style.setProperty('--transition-perspective', `${pair.perspective}px`)
      }
      pair.outgoing.visual.style.setProperty('--transition-y', `${frame.outgoingY}px`)
      pair.incoming.visual.style.setProperty('--transition-y', `${frame.incomingY}px`)
      pair.outgoing.surface.style.setProperty('--transition-angle', `${frame.rotation}deg`)
      pair.outgoing.surface.style.setProperty('--transition-shade', String(frame.shade))
      if (!syncAccessibility(pair, owner)) {
        reset()
        pairs = pairs.filter((item) => item !== pair)
        warnOnce(`focus:${pair.config.from}`, `${pair.config.from}→${pair.config.to} accessibility ownership could not settle; using native travel.`)
      }
    } catch (error) { fail(error) }
  }

  return { prepare, render, reset }
}
