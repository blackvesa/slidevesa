// file-path: apps/presentation/src/components/scenes/shared/SceneMotionProvider.tsx
import { useLayoutEffect, useState } from 'react'
import type { ReactNode, RefObject } from 'react'
import { SceneMotionContext } from '../../../hooks/useSceneMotion'
import type { SceneMotionSnapshot, SceneMotionState, SceneMotionStore } from '../../../types/sceneVisual.types'
import './sceneVisuals.css'

interface Input {
  activeSlideIndex: number
  isNavigating: boolean
  reducedMotion: boolean
}
const CLOSED: SceneMotionSnapshot = { state: 'paused', owner: false, episode: 0 }
const MOTION_QUERY = '(prefers-reduced-motion: reduce)'

// Read-only consumer of existing route and DOM attributes. Never writes route,
// scroll coordinates, engine geometry, transition roles or transforms.
function createController() {
  let input: Input = { activeSlideIndex: 0, isNavigating: true, reducedMotion: false }
  let committedIndex: number | null = null
  let episode = 0
  let claimedEpisode = 0
  let snapshots = new Map<number, SceneMotionSnapshot>()
  let synchronize: (() => void) | null = null
  const listeners = new Set<() => void>()
  const notify = () => { for (const listener of [...listeners]) listener() }
  const store: SceneMotionStore = {
    read: index => snapshots.get(index) ?? CLOSED,
    subscribe(listener) { listeners.add(listener); return () => { listeners.delete(listener) } },
    claimEntry(index, requestedEpisode) {
      if (index !== committedIndex || requestedEpisode !== episode || episode === 0 || claimedEpisode === episode) return false
      claimedEpisode = episode
      return true
    },
  }
  function setInput(next: Input) { input = next; synchronize?.() }
  function attach(root: HTMLElement) {
    const anchors = Array.from(root.querySelectorAll<HTMLElement>(':scope > .presentation-shell__scene[data-slide-index]'))
    const media = window.matchMedia(MOTION_QUERY)
    let alive = true
    let stableIndex: number | null = null
    let candidate: number | null = null
    let frame: number | null = null
    let stableFrames = 0
    function cancelLanding() {
      if (frame !== null) window.cancelAnimationFrame(frame)
      frame = null
      candidate = null
      stableFrames = 0
    }
    function eligibleLanding(): number | null {
      if (!alive || input.isNavigating || root.dataset.geometryReady !== 'true' ||
        (root.dataset.scrollMode !== 'motion' && root.dataset.scrollMode !== 'flow') ||
        anchors.some(anchor => anchor.hasAttribute('data-transition-role'))) return null
      return anchors.some(anchor => Number(anchor.dataset.slideIndex) === input.activeSlideIndex) ? input.activeSlideIndex : null
    }
    function publish() {
      const visible = document.visibilityState === 'visible'
      const staticMode = input.reducedMotion || media.matches || root.dataset.scrollMode === 'flow'
      const ready = root.dataset.geometryReady === 'true'
      const transitioning = anchors.some(anchor => anchor.hasAttribute('data-transition-role'))
      let changed = false
      const next = new Map<number, SceneMotionSnapshot>()
      for (const anchor of anchors) {
        const index = Number(anchor.dataset.slideIndex)
        const owner = index === committedIndex
        const state: SceneMotionState = staticMode ? 'static' :
          owner && stableIndex === index && input.activeSlideIndex === index &&
          !input.isNavigating && visible && ready && root.dataset.scrollMode === 'motion' &&
          !transitioning && anchor.dataset.sceneActive === 'true' ? 'running' : 'paused'
        const snapshot = { state, owner, episode: owner ? episode : 0 }
        next.set(index, snapshot)
        if (anchor.dataset.svMotion !== state) anchor.dataset.svMotion = state
        const previous = snapshots.get(index)
        if (!previous || previous.state !== state || previous.owner !== owner || previous.episode !== snapshot.episode) changed = true
      }
      snapshots = next
      if (changed) notify()
    }
    function settle() {
      frame = null
      if (!alive) return
      const landing = eligibleLanding()
      if (landing === null || landing !== candidate || document.visibilityState !== 'visible') {
        cancelLanding(); sync(); return
      }
      stableFrames += 1
      if (stableFrames < 2) { frame = window.requestAnimationFrame(settle); return }
      stableIndex = landing
      if (committedIndex !== landing) { committedIndex = landing; episode += 1 }
      cancelLanding()
      publish()
    }
    function sync() {
      if (!alive) return
      const landing = eligibleLanding()
      if (landing === null || stableIndex !== landing) stableIndex = null
      if (landing === null || document.visibilityState !== 'visible') cancelLanding()
      else if (stableIndex !== landing && candidate !== landing) {
        cancelLanding()
        candidate = landing
        frame = window.requestAnimationFrame(settle)
      }
      publish()
    }
    const observer = new MutationObserver(sync)
    observer.observe(root, { attributes: true, attributeFilter: ['data-scroll-mode', 'data-geometry-ready'] })
    for (const anchor of anchors) observer.observe(anchor, { attributes: true, attributeFilter: ['data-scene-active', 'data-transition-role'] })
    document.addEventListener('visibilitychange', sync)
    media.addEventListener('change', sync)
    synchronize = sync
    sync()
    return () => {
      alive = false
      synchronize = null
      cancelLanding()
      observer.disconnect()
      document.removeEventListener('visibilitychange', sync)
      media.removeEventListener('change', sync)
      for (const anchor of anchors) delete anchor.dataset.svMotion
      snapshots = new Map()
      notify()
    }
  }
  return { store, setInput, attach }
}
interface Props extends Input {
  root: RefObject<HTMLElement | null>
  children: ReactNode
}
export default function SceneMotionProvider({ root, activeSlideIndex, isNavigating, reducedMotion, children }: Props) {
  const [controller] = useState(createController)
  useLayoutEffect(() => {
    const node = root.current
    if (node) return controller.attach(node)
  }, [controller, root])
  useLayoutEffect(() => {
    controller.setInput({ activeSlideIndex, isNavigating, reducedMotion })
  }, [controller, activeSlideIndex, isNavigating, reducedMotion])
  return <SceneMotionContext.Provider value={controller.store}>{children}</SceneMotionContext.Provider>
}
