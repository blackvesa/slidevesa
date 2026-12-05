// file-path: apps/presentation/src/hooks/useSceneMotion.ts
import { createContext, useContext, useLayoutEffect } from 'react'
import type { RefObject } from 'react'
import gsap from 'gsap'
import type { SceneMotionStore, SceneTimelineKind } from '../types/sceneVisual.types'

export const SceneMotionContext = createContext<SceneMotionStore | null>(null)
type MotionRoot = HTMLElement | SVGElement
export type SceneTimelineBuilder = (timeline: gsap.core.Timeline, root: MotionRoot) => void

/**
 * One decorative timeline per scene. Keep build stable (module function/useCallback).
 * Build only inside the supplied paused timeline; no free-running tweens/triggers.
 * JSX is the settled/static pose. Animate only nested artwork nodes.
 * Use explicit fromTo values (immediateRender:false) for entry/reversible loops.
 */
export function useSceneMotion(
  root: RefObject<MotionRoot | null>,
  build: SceneTimelineBuilder,
  kind: SceneTimelineKind = 'loop',
): void {
  const store = useContext(SceneMotionContext)
  useLayoutEffect(() => {
    const node = root.current
    if (!node || !store) return
    const anchor = node.closest<HTMLElement>('.presentation-shell__scene[data-slide-index]')
    const index = Number(anchor?.dataset.slideIndex)
    if (!anchor || !Number.isInteger(index) || index < 1) return
    let context: gsap.Context | null = null
    let timeline: gsap.core.Timeline | null = null
    let episode = 0
    let failedEpisode = 0
    let disposed = false
    function release() {
      timeline?.pause()
      context?.revert()
      timeline = null
      context = null
      episode = 0
    }
    function sync() {
      if (disposed) return
      const snapshot = store!.read(index)
      if (!snapshot.owner || snapshot.state === 'static') {
        release()
        // Static mode is a meaningful settled pose, not an entry replay request.
        if (snapshot.owner && kind === 'entry') store!.claimEntry(index, snapshot.episode)
        return
      }
      if (timeline && episode !== snapshot.episode) release()
      if (snapshot.state !== 'running') { timeline?.pause(); return }
      if (!timeline) {
        if (failedEpisode === snapshot.episode) return
        if (kind === 'entry' && !store!.claimEntry(index, snapshot.episode)) return
        try {
          context = gsap.context(() => {}, node!)
          context.add(() => {
            const local = gsap.timeline({ paused: true, repeat: kind === 'loop' ? -1 : 0 })
            timeline = local
            build(local, node!)
          })
          episode = snapshot.episode
        } catch (error) {
          failedEpisode = snapshot.episode
          release()
          console.warn('SlideVesa: decorative timeline unavailable; static pose retained.', error)
          return
        }
      }
      timeline?.play()
    }
    const unsubscribe = store.subscribe(sync)
    sync()
    return () => { disposed = true; unsubscribe(); release() }
  }, [root, build, kind, store])
}

/** Route-local CSS gate for the future Homepage. No shell/geometry dependency. */
export function useHomepageMotion(root: RefObject<HTMLElement | null>): void {
  useLayoutEffect(() => {
    const node = root.current
    if (!node || node.dataset.staticView !== 'home') return
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => {
      node.setAttribute('data-sv-motion', media.matches ? 'static' : document.visibilityState === 'visible' ? 'running' : 'paused')
    }
    document.addEventListener('visibilitychange', sync)
    media.addEventListener('change', sync)
    sync()
    return () => {
      document.removeEventListener('visibilitychange', sync)
      media.removeEventListener('change', sync)
      node.removeAttribute('data-sv-motion')
    }
  }, [root])
}
