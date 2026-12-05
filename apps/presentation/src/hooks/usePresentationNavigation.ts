import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { SLIDES } from '../config/slides.config'
import {
  canonicalizeCurrentLocation, getActiveSlide, getRouteTitle, getSectionStart,
  HOME_ROUTE, isEditableTarget, jumpInstantly, resolveRoute, resolveSlide, sameRoute, writeRoute,
} from '../engine/navigationEngine'
import type { HistoryAction, NavigationSource, NavigationState, PresentationRoute } from '../types/presentation.types'

const MOTION_QUERY = '(prefers-reduced-motion: reduce)'
const MAX_PLACEMENT_FRAMES = 24
const POSITION_TOLERANCE = 2

interface Placement {
  route: PresentationRoute
  source: NavigationSource
  focusHeading: boolean
  attempts: number
  lastTop: number | null
}

function makePlacement(route: PresentationRoute, source: NavigationSource, focusHeading: boolean): Placement {
  return { route, source, focusHeading, attempts: 0, lastTop: null }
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
  const current = useRef(state)
  const sections = useRef(new Map<number, HTMLElement>())
  const pending = useRef<Placement | null>(null)
  const frame = useRef<number | null>(null)

  const publish = useCallback((next: NavigationState) => {
    current.current = next
    setState(next)
  }, [])

  const registerSection = useCallback((index: number, node: HTMLElement | null) => {
    if (node) sections.current.set(index, node)
    else sections.current.delete(index)
  }, [])

  // Exactly one scheduled frame. The current transaction object is the generation token;
  // a newer input replaces it, so queued work always observes the latest target.
  const schedule = useCallback(function scheduleFrame() {
    if (frame.current !== null) return
    frame.current = window.requestAnimationFrame(() => {
      frame.current = null
      const job = pending.current
      if (job) {
        job.attempts += 1
        const node = job.route.kind === 'slide'
          ? sections.current.get(job.route.slide.index)
          : document.querySelector<HTMLElement>(`[data-static-view="${job.route.kind}"]`)
        const connected = Boolean(node?.isConnected)
        const top = connected && node
          ? (job.route.kind === 'slide' ? getSectionStart(node) : 0)
          : null
        if (top !== null && node) {
          const aligned = Math.abs(window.scrollY - top) <= POSITION_TOLERANCE
          const stable = job.lastTop !== null && Math.abs(job.lastTop - top) <= POSITION_TOLERANCE
          const visible = job.route.kind !== 'slide' || (
            node.getBoundingClientRect().bottom > 0 && node.getBoundingClientRect().top < window.innerHeight
          )
          if (aligned && stable && visible) {
            pending.current = null
            if (job.focusHeading) {
              const heading = node.querySelector<HTMLElement>('h1, [data-route-heading]')
              heading?.focus({ preventScroll: true })
            }
            publish({ ...current.current, route: job.route, navigationSource: job.source, isNavigating: false })
            return
          }
          job.lastTop = top
          if (!aligned) jumpInstantly(top)
        }
        if (job.attempts < MAX_PLACEMENT_FRAMES) {
          scheduleFrame()
          return
        }
        // Bounded failure: unlock and reconcile actual visible scene if possible.
        pending.current = null
        let route = resolveRoute(location.pathname)
        if (route.kind === 'slide') {
          const active = getActiveSlide(sections.current)
          const actual = active === null ? null : resolveSlide(active)
          if (actual) {
            try {
              writeRoute(actual, 'replace')
              route = actual
            } catch (error) {
              console.warn('SlideVesa: history reconciliation failed.', error)
            }
          }
        }
        console.warn('SlideVesa: section placement did not settle; navigation unlocked.')
        publish({ ...current.current, route, navigationSource: job.source, isNavigating: false })
        return
      }

      if (current.current.route.kind !== 'slide') return
      const index = getActiveSlide(sections.current)
      const route = index === null ? null : resolveSlide(index)
      if (!route || sameRoute(route, current.current.route)) return
      try {
        writeRoute(route, 'replace')
        publish({ ...current.current, route, navigationSource: 'scroll', isNavigating: false })
      } catch (error) {
        console.warn('SlideVesa: passive route update failed.', error)
      }
    })
  }, [publish])

  const navigate = useCallback((route: PresentationRoute, source: NavigationSource, action: HistoryAction) => {
    const previous = current.current.route
    if (action === 'push' && sameRoute(route, previous)) return false
    // Keep an existing valid placement if History API rejects the new request.
    const oldJob = pending.current
    const focusHeading = previous.kind !== route.kind || source === 'history'
    pending.current = makePlacement(route, source, focusHeading)
    try {
      writeRoute(route, action)
    } catch (error) {
      pending.current = oldJob
      console.warn('SlideVesa: navigation history update failed.', error)
      return false
    }
    publish({ ...current.current, route, navigationSource: source, isNavigating: true })
    schedule()
    return true
  }, [publish, schedule])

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
      pending.current = null
    }
  }, [navigate, publish, schedule])

  const mode = state.route.kind
  useLayoutEffect(() => {
    if (mode === 'slide') {
      const onScroll = () => schedule()
      const onResize = () => {
        const snapshot = current.current
        if (snapshot.route.kind !== 'slide') return
        if (!pending.current) {
          pending.current = makePlacement(snapshot.route, snapshot.navigationSource, false)
          publish({ ...snapshot, isNavigating: true })
        }
        schedule()
      }
      const onKeyDown = (event: KeyboardEvent) => {
        if (event.defaultPrevented || event.repeat || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || isEditableTarget(event.target)) return
        const delta = event.key === 'ArrowLeft' ? -1 : event.key === 'ArrowRight' ? 1 : 0
        if (delta && move(delta, 'keyboard')) event.preventDefault()
      }
      window.addEventListener('scroll', onScroll, { passive: true })
      window.addEventListener('resize', onResize)
      document.addEventListener('fullscreenchange', onResize)
      window.addEventListener('keydown', onKeyDown)
      return () => {
        window.removeEventListener('scroll', onScroll)
        window.removeEventListener('resize', onResize)
        document.removeEventListener('fullscreenchange', onResize)
        window.removeEventListener('keydown', onKeyDown)
      }
    }

    // Route-scoped lock, only if the entire static view fits. Zoom/short screens
    // can scroll for readability. Restore the prior inline style on every exit.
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
  }, [mode, move, publish, schedule])

  useEffect(() => {
    document.title = getRouteTitle(state.route)
  }, [state.route])

  return {
    ...state,
    activeSlideIndex: state.route.kind === 'slide' ? state.route.slide.index : null,
    isPresentationActive: mode === 'slide',
    registerSection,
    start, previous, next, goHome, goToSlide,
  }
}
