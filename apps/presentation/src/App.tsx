// file-path: apps/presentation/src/App.tsx
import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import Homepage from './pages/homepage/homepage'
import ErrorPage from './pages/errorpage/errorpage'
import PresentationShell from './components/presentation/PresentationShell'
import HomeStartTransition from './components/presentation/HomeStartTransition'
import { usePresentationNavigation } from './hooks/usePresentationNavigation'

type WipePhase = 'idle' | 'covering' | 'awaiting' | 'revealing'

/** No history or scroll writes here; only the existing start callback may navigate. */
function createStartWipe(overlay: HTMLDivElement, start: () => boolean) {
  const panel = overlay.querySelector<HTMLElement>('[data-home-wipe-panel]')
  const media = window.matchMedia('(prefers-reduced-motion: reduce)')
  let phase: WipePhase = 'idle'
  let tween: gsap.core.Tween | null = null
  let watchdog: number | null = null
  let token = 0
  let seenSlide = false
  let disposed = false
  let warned = false
  let sourceButton: HTMLButtonElement | null = null
  let previousDisabled: string | null = null
  let viewportWidth = 0
  let viewportHeight = 0

  function clearWatchdog() {
    if (watchdog !== null) window.clearTimeout(watchdog)
    watchdog = null
  }
  function finish() {
    token += 1
    phase = 'idle'
    seenSlide = false
    clearWatchdog()
    tween?.kill()
    tween = null
    overlay.hidden = true
    delete overlay.dataset.active
    if (panel) panel.style.removeProperty('transform')
    if (sourceButton) {
      if (previousDisabled === null) sourceButton.removeAttribute('aria-disabled')
      else sourceButton.setAttribute('aria-disabled', previousDisabled)
    }
    sourceButton = null
    previousDisabled = null
  }
  function timeout(ms: number, message: string) {
    clearWatchdog()
    const id = token
    watchdog = window.setTimeout(() => {
      if (disposed || id !== token || phase === 'idle') return
      if (!warned) { warned = true; console.warn(`SlideVesa: ${message}; start overlay released.`) }
      finish()
    }, ms)
  }
  function begin() {
    if (disposed || phase !== 'idle' || window.location.pathname !== '/') return
    if (!panel || media.matches || document.visibilityState !== 'visible') { start(); return }
    const id = ++token
    phase = 'covering'
    viewportWidth = window.innerWidth
    viewportHeight = window.innerHeight
    seenSlide = false
    sourceButton = document.querySelector<HTMLButtonElement>('.homepage__start')
    previousDisabled = sourceButton?.getAttribute('aria-disabled') ?? null
    sourceButton?.setAttribute('aria-disabled', 'true')
    try {
      // Set before showing, so no one-frame flash of the white panel is possible.
      gsap.set(panel, { y: 0, yPercent: 100 })
      overlay.dataset.active = 'true'
      overlay.hidden = false
      timeout(2000, 'start cover did not complete')
      tween = gsap.to(panel, {
        yPercent: 0, duration: .65, ease: 'power2.inOut',
        onComplete: () => {
          if (disposed || id !== token || phase !== 'covering') return
          tween = null
          clearWatchdog()
          if (window.location.pathname !== '/') { finish(); return }
          phase = 'awaiting'
          try {
            if (!start()) { finish(); return }
            timeout(3000, 'start geometry handoff did not settle')
          } catch (error) {
            finish()
            console.warn('SlideVesa: start handoff failed.', error)
          }
        },
      })
    } catch (error) {
      finish()
      console.warn('SlideVesa: start wipe unavailable; using native navigation.', error)
      start()
    }
  }
  function sync(path: string, navigating: boolean, reducedMotion: boolean) {
    if (phase === 'idle') return
    if (reducedMotion) { finish(); return }
    if (phase === 'covering') { if (path !== '/') finish(); return }
    if (path === '/slide1') seenSlide = true
    else if (path !== '/' || seenSlide || phase === 'revealing') { finish(); return }
    if (phase === 'revealing') { if (navigating) finish(); return }
    if (phase !== 'awaiting' || path !== '/slide1' || navigating || !panel) return
    phase = 'revealing'
    clearWatchdog()
    const id = token
    try {
      timeout(2000, 'start reveal did not complete')
      tween = gsap.to(panel, { yPercent: -100, duration: .7, ease: 'power2.inOut',
        onComplete: () => { if (!disposed && token === id) finish() },
      })
    } catch (error) { finish(); console.warn('SlideVesa: start reveal unavailable.', error) }
  }
  function visibility() { if (document.visibilityState !== 'visible') finish() }
  function keyboard(event: KeyboardEvent) { if (event.key === 'Escape' && phase !== 'idle') finish() }
  function motionChange() { if (media.matches) finish() }
  function resize() {
    if (phase !== 'idle' && (window.innerWidth !== viewportWidth || window.innerHeight !== viewportHeight)) finish()
  }
  window.addEventListener('popstate', finish)
  window.addEventListener('resize', resize)
  window.addEventListener('keydown', keyboard)
  document.addEventListener('fullscreenchange', finish)
  document.addEventListener('visibilitychange', visibility)
  media.addEventListener('change', motionChange)
  return { begin, sync, dispose() {
    disposed = true
    finish()
    window.removeEventListener('popstate', finish)
    window.removeEventListener('resize', resize)
    window.removeEventListener('keydown', keyboard)
    document.removeEventListener('fullscreenchange', finish)
    document.removeEventListener('visibilitychange', visibility)
    media.removeEventListener('change', motionChange)
  } }
}

export default function App() {
  const navigation = usePresentationNavigation()
  const route = navigation.route
  const start = navigation.start
  const overlay = useRef<HTMLDivElement>(null)
  const wipe = useRef<ReturnType<typeof createStartWipe> | null>(null)
  useLayoutEffect(() => {
    if (!overlay.current) return
    const controller = createStartWipe(overlay.current, start)
    wipe.current = controller
    return () => { controller.dispose(); wipe.current = null }
  }, [start])
  useLayoutEffect(() => {
    wipe.current?.sync(route.path, navigation.isNavigating, navigation.reducedMotion)
  }, [route.path, navigation.isNavigating, navigation.reducedMotion])
  function begin() {
    if (wipe.current) wipe.current.begin()
    else start()
  }
  return <>
    {route.kind === 'home' ? <Homepage onStart={begin} /> : route.kind === 'not-found' ?
      <ErrorPage pathname={route.path} onHome={navigation.goHome} /> : (
      <PresentationShell
        activeSlideIndex={route.slide.index}
        registerSection={navigation.registerSection}
        registry={navigation.registry}
        onGeometryChange={navigation.onGeometryChange}
        isNavigating={navigation.isNavigating}
        reducedMotion={navigation.reducedMotion}
        onPrevious={navigation.previous}
        onNext={navigation.next}
        onHome={navigation.goHome}
      />
    )}
    <HomeStartTransition overlayRef={overlay} />
  </>
}
