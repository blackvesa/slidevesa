// file-path: apps/presentation/src/hooks/usePresentationNavigation.ts
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { SLIDES } from '../config/slides.config'
import {
  canonicalizeCurrentLocation, getActiveSlide, getRouteTitle, getSectionStart,
  HOME_ROUTE, isEditableTarget, jumpInstantly, resolveRoute, resolveSlide, sameRoute, writeRoute,
} from '../engine/navigationEngine'
import { SceneRegistry } from '../engine/sceneRegistry'
import { ScrollTrigger } from '../engine/gsap.config'
import type { HistoryAction, NavigationSource, NavigationState, PresentationRoute } from '../types/presentation.types'

const MOTION_QUERY = '(prefers-reduced-motion: reduce)'
const MAX_PLACEMENT_FRAMES = 24
const GEOMETRY_TIMEOUT = 2000
const POSITION_TOLERANCE = 2

interface Placement {
  route: PresentationRoute
  source: NavigationSource
  focusHeading: boolean
  attempts: number
  lastTop: number | null
  generation: number | null
  waitingSince: number | null
}

function makePlacement(route: PresentationRoute, source: NavigationSource, focusHeading: boolean): Placement {
  return { route, source, focusHeading, attempts: 0, lastTop: null, generation: null, waitingSince: null }
}

function initialState(): NavigationState {
  return {
    route: resolveRoute(window.location.pathname),
    navigationSource: 'initial',
    isNavigating: true,
    isFullscreen: Boolean(document.fullscreenElement),
    reducedMotion: window.matchMedia(MOTION_QUERY).matches,
  }
}

export function usePresentationNavigation() {
  const [state, setState] = useState(initialState)
  const [registry] = useState(() => new SceneRegistry())
  const current = useRef(state)
  const sections = useRef(new Map<number, HTMLElement>())
  const pending = useRef<Placement | null>(null)
  const frame = useRef<number | null>(null)
  const readinessTimer = useRef<number | null>(null)
  // A rounded explicit landing coordinate is not a passive transition frame.
  const explicitLanding = useRef<{ y: number; generation: number | undefined } | null>(null)

  const publish = useCallback((next: NavigationState) => {
    current.current = next
    setState(next)
  }, [])

  const registerSection = useCallback((index: number, node: HTMLElement | null) => {
    if (node) sections.current.set(index, node)
    else sections.current.delete(index)
  }, [])

  const clearReadinessTimer = useCallback(() => {
    if (readinessTimer.current !== null) window.clearTimeout(readinessTimer.current)
    readinessTimer.current = null
  }, [])

  // Single route-writing frame; controller callbacks only request this frame.
  const schedule = useCallback(function scheduleFrame() {
    if (frame.current !== null) return
    frame.current = window.requestAnimationFrame(() => {
      frame.current = null
      const job = pending.current
      let geometry = registry.getSnapshot()
      if (job) {
        registry.resetTransition()
        const slide = job.route.kind === 'slide' ? job.route.slide : null
        if (slide && !geometry && !registry.canUseDomRecovery()) {
          job.waitingSince ??= performance.now()
          const remaining = GEOMETRY_TIMEOUT - (performance.now() - job.waitingSince)
          if (remaining > 0) {
            if (readinessTimer.current === null) readinessTimer.current = window.setTimeout(() => {
              readinessTimer.current = null
              scheduleFrame()
            }, remaining)
            return // No placement attempts spent while geometry is unavailable.
          }
          registry.requestFallback()
          geometry = registry.getSnapshot()
          if (!geometry && !registry.canUseDomRecovery()) {
            pending.current = null
            clearReadinessTimer()
            console.warn('SlideVesa: geometry unavailable; navigation unlocked.')
            publish({ ...current.current, isNavigating: false })
            return
          }
        }
        clearReadinessTimer()
        if (slide && geometry) {
          registry.takeRestoration() // Explicit latest-wins navigation beats refresh restoration.
          if (job.generation !== geometry.generation) {
            job.generation = geometry.generation
            job.attempts = 0
            job.lastTop = null
          }
        }
        job.waitingSince = null
        job.attempts += 1
        const node = slide ? sections.current.get(slide.index)
          : document.querySelector<HTMLElement>(`[data-static-view="${job.route.kind}"]`)
        const connected = Boolean(node?.isConnected)
        const top = connected && node
          ? (slide ? getSectionStart(node, geometry ?? undefined, slide.index) : 0)
          : null
        if (top !== null && node) {
          const aligned = Math.abs(window.scrollY - top) <= POSITION_TOLERANCE
          const stable = job.lastTop !== null && Math.abs(job.lastTop - top) <= POSITION_TOLERANCE
          const visible = !slide || (node.getBoundingClientRect().bottom > 0 && node.getBoundingClientRect().top < window.innerHeight)
          const selected = !slide || getActiveSlide(sections.current, geometry ?? undefined) === slide.index
          if (aligned && stable && visible && selected) {
            pending.current = null
            if (slide) {
              registry.noteScroll(window.scrollY)
              explicitLanding.current = { y: window.scrollY, generation: geometry?.generation }
            }
            if (job.focusHeading) node.querySelector<HTMLElement>('h1, [data-route-heading]')?.focus({ preventScroll: true })
            publish({ ...current.current, route: job.route, navigationSource: job.source, isNavigating: false })
            return
          }
          job.lastTop = top
          // Always synchronize the first frame, including a same-position jump.
          if (!aligned || !stable) {
            jumpInstantly(top)
            if (geometry?.mode === 'motion') ScrollTrigger.update()
          }
        }
        if (job.attempts < MAX_PLACEMENT_FRAMES) {
          scheduleFrame()
          return
        }
        pending.current = null
        let route = resolveRoute(location.pathname)
        if (route.kind === 'slide' && (geometry || registry.canUseDomRecovery())) {
          const active = getActiveSlide(sections.current, geometry ?? undefined)
          const actual = active === null ? null : resolveSlide(active)
          if (actual) {
            try { writeRoute(actual, 'replace'); route = actual }
            catch (error) { console.warn('SlideVesa: history reconciliation failed.', error) }
          }
        }
        console.warn('SlideVesa: section placement did not settle; navigation unlocked.')
        publish({ ...current.current, route, navigationSource: job.source, isNavigating: false })
        return
      }

      if (current.current.route.kind !== 'slide' || (!geometry && !registry.canUseDomRecovery())) {
        registry.resetTransition()
        return
      }
      const restored = registry.takeRestoration()
      if (restored !== null && Math.abs(window.scrollY - restored) > POSITION_TOLERANCE) {
        jumpInstantly(restored)
      }
      // GSAP's direct scrub and pin state must be current before composing planes.
      if (geometry?.mode === 'motion') ScrollTrigger.update()
      registry.noteScroll(window.scrollY)
      const index = getActiveSlide(sections.current, geometry ?? undefined, current.current.route.slide.index)
      const landing = explicitLanding.current
      if (restored === null && landing && landing.y === window.scrollY && landing.generation === geometry?.generation) {
        registry.resetTransition()
      } else {
        explicitLanding.current = null
        registry.renderTransition(window.scrollY, index)
      }
      // Render above the sameRoute early return; visual progress is continuous.
      const route = index === null ? null : resolveSlide(index)
      if (!route || sameRoute(route, current.current.route)) return
      try {
        writeRoute(route, 'replace')
        publish({ ...current.current, route, navigationSource: 'scroll', isNavigating: false })
      } catch (error) {
        console.warn('SlideVesa: passive route update failed.', error)
      }
    })
  }, [publish, registry, clearReadinessTimer])

  const navigate = useCallback((route: PresentationRoute, source: NavigationSource, action: HistoryAction) => {
    const previous = current.current.route
    if (action === 'push' && sameRoute(route, previous)) return false
    const oldJob = pending.current
    const focusHeading = previous.kind !== route.kind || source === 'history'
    pending.current = makePlacement(route, source, focusHeading)
    try { writeRoute(route, action) }
    catch (error) {
      pending.current = oldJob
      console.warn('SlideVesa: navigation history update failed.', error)
      return false
    }
    clearReadinessTimer()
    explicitLanding.current = null
    registry.resetTransition()
    publish({ ...current.current, route, navigationSource: source, isNavigating: true })
    schedule()
    return true
  }, [publish, schedule, clearReadinessTimer, registry])

  const goToSlide = useCallback((index: number, source: NavigationSource = 'button') => {
    const route = resolveSlide(index)
    return route ? navigate(route, source, 'push') : false
  }, [navigate])

  const move = useCallback((delta: number, source: NavigationSource) => {
    const route = current.current.route
    if (route.kind !== 'slide') return false
    return goToSlide(route.slide.index + delta, source)
  }, [goToSlide])

  const start = useCallback(() => {
    if (current.current.route.kind !== 'home') return false
    return goToSlide(SLIDES[0].index)
  }, [goToSlide])
  const previous = useCallback(() => move(-1, 'button'), [move])
  const next = useCallback(() => move(1, 'button'), [move])
  const goHome = useCallback(() => navigate(HOME_ROUTE, 'button', 'push'), [navigate])

  useLayoutEffect(() => {
    const previousRestoration = history.scrollRestoration
    history.scrollRestoration = 'manual'
    const route = resolveRoute(location.pathname)
    try { canonicalizeCurrentLocation(route) } catch (error) {
      console.warn('SlideVesa: initial canonicalization failed.', error)
    }
    pending.current = makePlacement(route, 'initial', false)
    schedule()

    const onPopState = () => {
      const target = resolveRoute(location.pathname)
      try { canonicalizeCurrentLocation(target) } catch (error) {
        console.warn('SlideVesa: history canonicalization failed.', error)
      }
      navigate(target, 'history', 'none')
    }
    const media = window.matchMedia(MOTION_QUERY)
    const onMotionChange = () => publish({ ...current.current, reducedMotion: media.matches })
    const onFullscreenChange = () => publish({ ...current.current, isFullscreen: Boolean(document.fullscreenElement) })
    window.addEventListener('popstate', onPopState)
    media.addEventListener('change', onMotionChange)
    document.addEventListener('fullscreenchange', onFullscreenChange)
    return () => {
      window.removeEventListener('popstate', onPopState)
      media.removeEventListener('change', onMotionChange)
      document.removeEventListener('fullscreenchange', onFullscreenChange)
      history.scrollRestoration = previousRestoration
      if (frame.current !== null) window.cancelAnimationFrame(frame.current)
      frame.current = null
      clearReadinessTimer()
      pending.current = null
      explicitLanding.current = null
      registry.resetTransition()
    }
  }, [navigate, publish, schedule, clearReadinessTimer, registry])

  const mode = state.route.kind
  useLayoutEffect(() => {
    if (mode === 'slide') {
      const onScroll = () => schedule()
      const onKeyDown = (event: KeyboardEvent) => {
        if (event.defaultPrevented || event.repeat || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || isEditableTarget(event.target)) return
        const delta = event.key === 'ArrowLeft' ? -1 : event.key === 'ArrowRight' ? 1 : 0
        if (delta && move(delta, 'keyboard')) event.preventDefault()
      }
      window.addEventListener('scroll', onScroll, { passive: true })
      window.addEventListener('keydown', onKeyDown)
      return () => {
        window.removeEventListener('scroll', onScroll)
        window.removeEventListener('keydown', onKeyDown)
      }
    }
    // Original route-scoped static view lock, unchanged.
    const html = document.documentElement
    const oldOverflow = html.style.overflowY
    const view = document.querySelector<HTMLElement>(`[data-static-view="${mode}"]`)
    if (!view) return
    const updateLock = () => {
      html.style.overflowY = view.getBoundingClientRect().height <= window.innerHeight + 1 ? 'hidden' : 'auto'
    }
    const observer = new ResizeObserver(updateLock)
    observer.observe(view)
    window.addEventListener('resize', updateLock)
    updateLock()
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', updateLock)
      html.style.overflowY = oldOverflow
    }
  }, [mode, move, schedule])

  useEffect(() => {
    document.title = getRouteTitle(state.route)
  }, [state.route])

  return {
    ...state,
    activeSlideIndex: state.route.kind === 'slide' ? state.route.slide.index : null,
    isPresentationActive: mode === 'slide',
    registry, onGeometryChange: schedule,
    registerSection,
    start, previous, next, goHome, goToSlide,
  }
}
