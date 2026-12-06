// file-path: apps/presentation/src/engine/scrollEngine.ts
import { gsap, ScrollTrigger } from './gsap.config'
import { normalizeWeight } from '../types/content.types'
import { createTransitionEngine } from './transitionEngine'
import type { TransitionSceneRef } from '../types/transition.types'
import type { GeometrySnapshot, SceneGeometry, SceneRegistry, StepGeometry } from './sceneRegistry'

const BASE_STEP_VH = 0.85
const HOLD = 0.75
const MIN_WIDTH = 900
const MIN_HEIGHT = 560
const MOTION_QUERY = '(prefers-reduced-motion: reduce)'

interface CardRef { node: HTMLElement; id: string; weight: number }
interface SceneRef extends TransitionSceneRef {
  inner: HTMLElement
  cards: CardRef[]
  trigger?: ScrollTrigger
}

function collect(root: HTMLElement): SceneRef[] {
  return Array.from(root.querySelectorAll<HTMLElement>('.presentation-shell__scene')).map((anchor) => {
    const stage = anchor.querySelector<HTMLElement>('[data-scene-stage]')
    const inner = stage?.querySelector<HTMLElement>('[data-scene-inner]')
    if (!stage || !inner) throw new Error('Scene stage or inner content missing.')
    return {
      index: Number(anchor.dataset.slideIndex), anchor, stage, inner,
      visual: stage.querySelector<HTMLElement>('[data-scene-visual]'),
      surface: stage.querySelector<HTMLElement>('[data-scene-surface]'),
      cards: Array.from(inner.querySelectorAll<HTMLElement>('[data-content-step]')).map((node) => ({
        node, id: node.dataset.stepId ?? '', weight: normalizeWeight(Number(node.dataset.scrollWeight)),
      })),
    }
  })
}

function sameStructure(a: SceneRef[], b: SceneRef[]): boolean {
  return a.length === b.length && a.every((scene, i) => {
    const other = b[i]
    return scene.anchor === other.anchor && scene.stage === other.stage && scene.inner === other.inner &&
      scene.visual === other.visual && scene.surface === other.surface &&
      scene.cards.length === other.cards.length && scene.cards.every((card, j) => {
        const next = other.cards[j]
        return card.node === next.node && card.id === next.id && card.weight === next.weight
      })
  })
}

function totalWeight(scene: SceneRef): number { return scene.cards.reduce((sum, card) => sum + card.weight, 0) }
function distance(scene: SceneRef): number { return Math.max(1, window.innerHeight * BASE_STEP_VH * totalWeight(scene)) }
function documentTop(node: HTMLElement): number { return node.getBoundingClientRect().top + window.scrollY }

function setAccessibleCard(scene: SceneRef, active: number): void {
  scene.cards.forEach(({ node }, i) => {
    const hidden = i !== active
    if (hidden && node.contains(document.activeElement)) scene.inner.querySelector<HTMLElement>('h1')?.focus({ preventScroll: true })
    node.inert = hidden
    if (hidden) node.setAttribute('aria-hidden', 'true')
    else node.removeAttribute('aria-hidden')
  })
}

function clearAccessibility(scenes: SceneRef[]): void {
  scenes.forEach((scene) => scene.cards.forEach(({ node }) => {
    node.inert = false
    node.removeAttribute('aria-hidden')
  }))
}

function createTimeline(scene: SceneRef): void {
  if (!scene.cards.length) return
  const cards = scene.cards.map((card) => card.node)
  gsap.set(cards, { autoAlpha: 0, y: 0 })
  gsap.set(cards[0], { autoAlpha: 1, y: 0 })
  setAccessibleCard(scene, 0)
  const clock = { progress: 0 }
  const timeline = gsap.timeline({ paused: true, defaults: { ease: 'none' } })
  timeline.to(clock, { progress: 1, duration: totalWeight(scene) }, 0)
  let cursor = 0
  const thresholds: number[] = []
  scene.cards.forEach((card, i) => {
    if (i < cards.length - 1) {
      const start = cursor + card.weight * HOLD
      const duration = card.weight * (1 - HOLD)
      timeline.to(card.node, { autoAlpha: 0, y: -12, duration }, start)
      timeline.fromTo(cards[i + 1], { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration, immediateRender: false }, start)
      thresholds.push(start + duration / 2)
    }
    cursor += card.weight
  })
  let lastActive = 0
  const syncAccessibility = () => {
    const time = timeline.time()
    const active = thresholds.filter((threshold) => time >= threshold).length
    if (active !== lastActive) {
      lastActive = active
      setAccessibleCard(scene, active)
    }
  }
  timeline.eventCallback('onUpdate', syncAccessibility)
  scene.trigger = ScrollTrigger.create({
    id: `slidevesa-scene-${scene.index}`, trigger: scene.anchor, pin: scene.stage,
    start: 'top top', end: () => `+=${distance(scene)}`, pinSpacing: true,
    scrub: true, animation: timeline, invalidateOnRefresh: false,
    onRefresh: syncAccessibility,
  })
}

function fits(scenes: SceneRef[]): boolean {
  return scenes.every(({ stage, surface, inner }) => {
    // A missing optional compositor marker must not disable valid content pins.
    const padded = surface ?? stage.querySelector<HTMLElement>('.scene-surface') ?? stage
    const style = getComputedStyle(padded)
    const available = window.innerHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom)
    return inner.offsetHeight <= available - 24 && inner.scrollWidth <= inner.clientWidth + 1
  })
}

function measure(scenes: SceneRef[], mode: GeometrySnapshot['mode']): Omit<GeometrySnapshot, 'generation'> {
  const viewport = window.innerHeight
  const maxScroll = Math.max(0, document.documentElement.scrollHeight - viewport)
  const starts = scenes.map(({ anchor, trigger }) => trigger?.start ?? documentTop(anchor))
  if (!starts.length || starts.some((start, i) => !Number.isFinite(start) || i > 0 && start <= starts[i - 1])) {
    throw new Error('Scene geometry is incomplete or not ordered.')
  }
  const geometry: SceneGeometry[] = scenes.map((scene, i) => {
    const start = starts[i]
    const pinEnd = scene.trigger?.end ?? start
    const nextStart = starts[i + 1] ?? Math.max(start, maxScroll)
    if (!Number.isFinite(pinEnd) || pinEnd < start || (i < scenes.length - 1 && pinEnd > nextStart + 2)) throw new Error('Invalid pin interval.')
    const boundary = i === scenes.length - 1 ? maxScroll + 1 : scene.trigger
      ? pinEnd + Math.max(0, nextStart - pinEnd) / 2
      : Math.max(start + 1, nextStart - viewport / 2)
    let cursor = start
    const steps: StepGeometry[] = scene.cards.map((card, j) => {
      if (scene.trigger) {
        const stepStart = cursor
        cursor += (pinEnd - start) * card.weight / totalWeight(scene)
        return Object.freeze({ id: card.id, start: stepStart, end: cursor })
      }
      const top = j === 0 ? start : Math.max(start, documentTop(card.node) - viewport * 0.15)
      const end = scene.cards[j + 1] ? Math.max(top, documentTop(scene.cards[j + 1].node) - viewport * 0.15) : nextStart
      return Object.freeze({ id: card.id, start: top, end: Math.max(top, end) })
    })
    return Object.freeze({ index: scene.index, start, pinEnd, nextStart, boundary, steps: Object.freeze(steps), pinned: Boolean(scene.trigger) })
  })
  if (geometry.some((scene, i) => i > 0 && scene.boundary <= geometry[i - 1].boundary) || starts[starts.length - 1] > maxScroll + 2) {
    throw new Error('Scene boundaries or final scroll anchor are invalid.')
  }
  return { mode, viewport, maxScroll, scenes: Object.freeze(geometry) }
}

// Observe natural content boxes, never the GSAP pin spacer. Transform/opacity
// changes do not affect offsetWidth/offsetHeight, so scrolling cannot refresh.
function sizeSignature(scenes: SceneRef[]): string {
  return scenes.flatMap((scene) => [scene.inner, ...scene.cards.map((card) => card.node)])
    .map((node) => `${node.offsetWidth}:${node.offsetHeight}`).join('|')
}

export function mountScrollEngine(root: HTMLElement, registry: SceneRegistry, notify: () => void): () => void {
  let disposed = false
  let context: gsap.Context | null = null
  let scenes: SceneRef[] = []
  let mode: GeometrySnapshot['mode'] = 'flow'
  let frame: number | null = null
  let rebuilding = false
  let failed = false
  let dirtyStructure = false
  let lastSizes = ''
  let lastViewport = ''
  let deferredError: unknown = null
  const media = window.matchMedia(MOTION_QUERY)
  const viewportKey = () => `${window.innerWidth}:${window.innerHeight}:${media.matches}`
  const transitions = createTransitionEngine()
  const lease = registry.connect(notify, () => fallback(new Error('Geometry readiness timed out.')))
  registry.setTransitionBridge(lease, transitions)
  const alive = () => !disposed && registry.isCurrent(lease)

  function begin() {
    root.dataset.geometryReady = 'false'
    registry.begin(lease)
  }
  function teardown() {
    transitions.reset()
    const owned = context
    context = null
    try { owned?.revert() }
    finally {
      clearAccessibility(scenes)
      scenes.forEach((scene) => { scene.trigger = undefined })
    }
  }
  function publish() {
    if (!alive()) return
    transitions.reset()
    const snapshot = measure(scenes, mode)
    transitions.prepare(scenes, snapshot)
    lastSizes = sizeSignature(scenes)
    lastViewport = viewportKey()
    root.dataset.geometryReady = 'true'
    registry.publish(lease, snapshot)
  }
  const resizeObserver = new ResizeObserver(() => {
    if (alive() && !rebuilding && sizeSignature(scenes) !== lastSizes) queue()
  })
  function observe() {
    resizeObserver.disconnect()
    scenes.forEach((scene) => {
      resizeObserver.observe(scene.inner)
      scene.cards.forEach(({ node }) => resizeObserver.observe(node))
    })
  }
  function fallback(error: unknown) {
    if (!alive()) return
    const wasRebuilding = rebuilding
    rebuilding = true
    if (!failed) console.warn('SlideVesa: scroll engine switched to normal flow.', error)
    failed = true
    begin()
    try {
      teardown()
      root.dataset.scrollMode = mode = 'flow'
      root.style.setProperty('--scene-viewport', `${window.innerHeight}px`)
      scenes = collect(root)
      clearAccessibility(scenes)
      observe()
      publish()
    } catch (fallbackError) {
      console.warn('SlideVesa: normal-flow geometry unavailable.', fallbackError)
      // DOM recovery is legal only when all scoped pins are gone.
      root.dataset.scrollMode = mode = 'flow'
      if (!root.querySelector('.pin-spacer')) registry.enableDomRecovery(lease)
      root.dataset.geometryReady = 'true'
    } finally { rebuilding = wasRebuilding }
  }
  function rebuild() {
    if (!alive() || rebuilding) return
    rebuilding = true
    begin()
    try {
      teardown()
      scenes = collect(root)
      if (!scenes.length || scenes.some((scene, i) => scene.index !== i + 1)) throw new Error('Unexpected scene order.')
      root.style.setProperty('--scene-viewport', `${window.innerHeight}px`)
      const eligible = !failed && !media.matches && window.innerWidth >= MIN_WIDTH && window.innerHeight >= MIN_HEIGHT
      root.dataset.scrollMode = mode = eligible ? 'motion' : 'flow'
      if (mode === 'motion' && !fits(scenes)) root.dataset.scrollMode = mode = 'flow'
      if (mode === 'motion') {
        // Create the context before adding work, so a partial construction can revert.
        context = gsap.context(() => {}, root)
        context.add(() => scenes.forEach(createTimeline))
        ScrollTrigger.refresh()
        ScrollTrigger.update()
      }
      observe()
      publish()
    } catch (error) { fallback(error) }
    finally { rebuilding = false }
  }
  function refreshMeasurements() {
    // Same structure and viewport: keep existing timelines if content still fits.
    if (mode !== 'motion') { publish(); return }
    if (!fits(scenes)) { rebuild(); return }
    rebuilding = true
    try {
      ScrollTrigger.refresh()
      ScrollTrigger.update()
      publish()
    } catch (error) { fallback(error) }
    finally { rebuilding = false }
  }
  function queue(structural = false) {
    if (!alive()) return
    dirtyStructure ||= structural
    if (frame !== null) return
    begin()
    frame = requestAnimationFrame(() => {
      frame = null
      if (!alive()) return
      if (deferredError !== null) {
        const error = deferredError
        deferredError = null
        fallback(error)
        return
      }
      try {
        const current = collect(root)
        const structuralChange = dirtyStructure || !sameStructure(scenes, current)
        dirtyStructure = false
        const viewportChanged = viewportKey() !== lastViewport
        const sizeChanged = sizeSignature(scenes) !== lastSizes
        // New card structure and viewport changes require a clean fit pass.
        // Measurement-only changes retain the timeline when possible.
        const canRetryMotion = !failed && !media.matches && window.innerWidth >= MIN_WIDTH && window.innerHeight >= MIN_HEIGHT
        if (structuralChange || viewportChanged || (sizeChanged && mode === 'flow' && canRetryMotion)) rebuild()
        else if (sizeChanged) refreshMeasurements()
        else publish()
      } catch (error) { fallback(error) }
    })
  }
  function onRefreshInit() {
    if (alive() && !rebuilding && mode === 'motion') begin()
  }
  function onRefresh() {
    if (!alive() || rebuilding || mode !== 'motion') return
    // Automatic refresh can precede our resize handler. Do not publish stale
    // viewport/mode geometry; let the queued rebuild restore the old position.
    if (frame !== null || viewportKey() !== lastViewport || sizeSignature(scenes) !== lastSizes) {
      queue()
      return
    }
    try { publish() } catch (error) {
      deferredError = error
      queue() // Never revert owned pins inside a global refresh callback.
    }
  }
  const onViewport = () => { if (viewportKey() !== lastViewport) queue() }
  const onAsset = () => { if (alive()) queue() }
  const onVisibility = () => {
    if (document.hidden || !alive()) return
    onViewport()
    // Resample current scroll with the existing navigation frame on resume.
    notify()
  }
  const galleryView = root.querySelector<HTMLElement>(':scope > [data-gallery-view]')
  const mutationObserver = new MutationObserver((records) => {
    if (!alive() || rebuilding) return
    // Decorative snapshots cannot change live scene geometry. Mixed batches
    // still take the original structure and natural-size validation path.
    if (galleryView && records.every(record => galleryView.contains(record.target))) return
    try {
      const current = collect(root)
      if (!sameStructure(scenes, current)) queue(true)
      else if (sizeSignature(scenes) !== lastSizes) queue()
    } catch (error) { fallback(error) }
  })

  ScrollTrigger.addEventListener('refreshInit', onRefreshInit)
  ScrollTrigger.addEventListener('refresh', onRefresh)
  window.addEventListener('resize', onViewport)
  document.addEventListener('fullscreenchange', onViewport)
  document.addEventListener('visibilitychange', onVisibility)
  media.addEventListener('change', onViewport)
  root.addEventListener('load', onAsset, true)
  root.addEventListener('error', onAsset, true)
  document.fonts?.addEventListener('loadingdone', onAsset)
  document.fonts?.addEventListener('loadingerror', onAsset)
  void document.fonts?.ready.then(() => { if (alive()) onAsset() })
  root.querySelectorAll<HTMLImageElement>('img').forEach((image) => {
    if (typeof image.decode === 'function') void image.decode().then(onAsset, onAsset)
  })
  rebuild()
  mutationObserver.observe(root, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['data-step-id', 'data-scroll-weight', 'data-scene-visual', 'data-scene-surface'] })

  return () => {
    disposed = true
    registry.disconnect(lease)
    if (frame !== null) cancelAnimationFrame(frame)
    resizeObserver.disconnect()
    mutationObserver.disconnect()
    ScrollTrigger.removeEventListener('refreshInit', onRefreshInit)
    ScrollTrigger.removeEventListener('refresh', onRefresh)
    window.removeEventListener('resize', onViewport)
    document.removeEventListener('fullscreenchange', onViewport)
    document.removeEventListener('visibilitychange', onVisibility)
    media.removeEventListener('change', onViewport)
    root.removeEventListener('load', onAsset, true)
    root.removeEventListener('error', onAsset, true)
    document.fonts?.removeEventListener('loadingdone', onAsset)
    document.fonts?.removeEventListener('loadingerror', onAsset)
    teardown()
    delete root.dataset.scrollMode
    delete root.dataset.geometryReady
    root.style.removeProperty('--scene-viewport')
  }
}
