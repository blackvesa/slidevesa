// file-path: apps/presentation/src/engine/transitionEngine.ts
import { TRANSITION_PAIRS } from '../config/transitions.config'
import type { GeometrySnapshot } from './sceneRegistry'
import type { TransitionBridge, TransitionFrame, TransitionPair, TransitionSceneRef } from '../types/transition.types'
import { resolveGalleryCamera } from './galleryCamera'
import { createGallerySnapshot } from './gallerySnapshot'

type Geometry = Omit<GeometrySnapshot, 'generation'>
interface PreparedPair {
  readonly config: TransitionPair
  readonly outgoing: TransitionSceneRef
  readonly incoming: TransitionSceneRef
  readonly view: HTMLElement | null
  readonly start: number
  readonly end: number
  readonly width: number
  readonly height: number
}

export function resolveTransitionFrame(pair: Pick<PreparedPair, 'start' | 'end' | 'config' | 'width' | 'height'>, y: number): TransitionFrame | null {
  const { start, end, width, height, config } = pair
  if (!Number.isFinite(y) || !Number.isFinite(start) || !Number.isFinite(end) || end <= start || y <= start || y >= end) return null
  return resolveGalleryCamera((y - start) / (end - start), width, height, config.preset)
}

/** The registry calls this after the existing ScrollTrigger update. No extra
 * rAF, wheel interception, animation clock, scroll writer, or live transform. */
export function createTransitionEngine(): TransitionBridge & {
  prepare(scenes: readonly TransitionSceneRef[], geometry: Geometry): void
} {
  const warned = new Set<string>()
  let pairs: PreparedPair[] = []
  let preparedGeometry: Geometry['scenes'] | null = null
  let active: PreparedPair | null = null
  let rendered = false
  let lastFrame = ''

  function warnOnce(key: string, message: string) {
    if (warned.has(key)) return
    warned.add(key)
    console.warn(`SlideVesa: gallery transition ${message}`)
  }

  function clearView(view: HTMLElement | null) {
    if (!view) return
    delete view.dataset.galleryActive
    delete view.dataset.galleryPair
    view.querySelectorAll<HTMLElement>('[data-gallery-proxy]').forEach(host => host.replaceChildren())
    view.querySelectorAll<HTMLElement>('[data-gallery-label]').forEach(label => { label.textContent = '' })
    for (const name of ['--gallery-width', '--gallery-height', '--gallery-perspective', '--gallery-spacing', '--gallery-camera-x', '--gallery-camera-z']) view.style.removeProperty(name)
  }

  function reset() {
    if (active) {
      clearView(active.view)
      delete active.outgoing.anchor.dataset.transitionRole
      delete active.incoming.anchor.dataset.transitionRole
      active = null
    }
    rendered = false
    lastFrame = ''
  }

  function prepare(scenes: readonly TransitionSceneRef[], geometry: Geometry) {
    reset()
    pairs = []
    preparedGeometry = null
    if (geometry.mode !== 'motion') return
    const supported = CSS.supports('perspective', '1000px') && CSS.supports('transform-style', 'preserve-3d')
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
      const gallery = outgoing.anchor.nextElementSibling
      const root = outgoing.anchor.parentElement
      const view = root?.querySelector<HTMLElement>(':scope > [data-gallery-view]') ?? null
      const expectedHeight = geometry.viewport * config.preset.distanceVh / 100
      const expectedGap = geometry.viewport + expectedHeight
      const width = outgoing.surface?.offsetWidth ?? 0
      const height = geometry.viewport
      const tolerance = config.preset.tolerancePx
      const valid = supported && !!view && gallery instanceof HTMLElement &&
        gallery.dataset.galleryFrom === String(config.from) && gallery.dataset.galleryTo === String(config.to) &&
        Math.abs(gallery.offsetHeight - expectedHeight) <= tolerance && Math.abs(to.start - from.pinEnd - expectedGap) <= tolerance &&
        width > 0 && height > 0 && Math.abs((outgoing.surface?.offsetHeight ?? 0) - height) <= tolerance &&
        Math.abs((incoming.surface?.offsetWidth ?? 0) - width) <= tolerance && Math.abs((incoming.surface?.offsetHeight ?? 0) - height) <= tolerance &&
        Math.abs(view.offsetWidth - width) <= tolerance && Math.abs(view.offsetHeight - height) <= tolerance
      if (!valid) warnOnce(`layout:${config.from}`, `${config.from}→${config.to} compositor unavailable; native travel retained.`)
      pairs.push({ config, outgoing, incoming, view: valid ? view : null, start: from.pinEnd, end: to.start, width, height })
    }
    preparedGeometry = geometry.scenes
  }

  function mount(pair: PreparedPair): boolean {
    const { view, outgoing, incoming, config, width, height } = pair
    if (!view) return false
    const fromHost = view.querySelector<HTMLElement>('[data-gallery-proxy="from"]')
    const toHost = view.querySelector<HTMLElement>('[data-gallery-proxy="to"]')
    const fromLabel = view.querySelector<HTMLElement>('[data-gallery-label="from"]')
    const toLabel = view.querySelector<HTMLElement>('[data-gallery-label="to"]')
    if (!fromHost || !toHost || !fromLabel || !toLabel) return false
    try {
      // Both captures complete before exposing the compositor. No partial handoff.
      const fromProxy = createGallerySnapshot(outgoing, 'last')
      const toProxy = createGallerySnapshot(incoming, 'first')
      fromHost.replaceChildren(fromProxy)
      toHost.replaceChildren(toProxy)
      const label = (scene: TransitionSceneRef) => `${String(scene.index).padStart(2, '0')}  —  ${scene.stage.querySelector('h1')?.textContent ?? ''}`
      fromLabel.textContent = label(outgoing)
      toLabel.textContent = label(incoming)
      view.style.setProperty('--gallery-width', `${width}px`)
      view.style.setProperty('--gallery-height', `${height}px`)
      view.style.setProperty('--gallery-perspective', `${height * config.preset.perspectiveRatio}px`)
      view.style.setProperty('--gallery-spacing', `${width * config.preset.panelSpacingRatio}px`)
      view.dataset.galleryPair = String(config.from)
      return true
    } catch (error) {
      clearView(view)
      warnOnce(`capture:${config.from}`, `${config.from}→${config.to} snapshot unavailable; native travel retained. ${String(error)}`)
      return false
    }
  }

  function render(snapshot: GeometrySnapshot, y: number) {
    if (snapshot.mode !== 'motion' || snapshot.scenes !== preparedGeometry) { reset(); return }
    const pair = pairs.find(item => y > item.start && y < item.end)
    const frame = pair ? resolveTransitionFrame(pair, y) : null
    if (!pair || !frame) { reset(); return }
    if (active !== pair) {
      reset()
      active = pair
      // The committed scene owner stays paused throughout the measured interval.
      pair.outgoing.anchor.dataset.transitionRole = 'outgoing'
      pair.incoming.anchor.dataset.transitionRole = 'incoming'
      rendered = mount(pair)
    }
    if (!rendered || !pair.view) return
    const x = `${(-frame.cameraX).toFixed(4)}px`
    const z = `${frame.cameraZ.toFixed(4)}px`
    const key = `${x}:${z}`
    if (key !== lastFrame) {
      pair.view.style.setProperty('--gallery-camera-x', x)
      pair.view.style.setProperty('--gallery-camera-z', z)
      lastFrame = key
    }
    if (pair.view.dataset.galleryActive !== 'true') pair.view.dataset.galleryActive = 'true'
  }

  return { prepare, render, reset }
}
