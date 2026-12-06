// file-path: apps/presentation/src/hooks/useSceneMotion.ts
import { createContext, useContext, useLayoutEffect } from 'react'
import type { RefObject } from 'react'
import gsap from 'gsap'
import type { SceneMotionStore, SceneTimelineKind } from '../types/sceneVisual.types'

export const SceneMotionContext = createContext<SceneMotionStore | null>(null)
type MotionRoot = HTMLElement | SVGElement
export type SceneTimelineBuilder = (timeline: gsap.core.Timeline, root: MotionRoot) => void

/** Existing entry/loop callers remain valid. An optional finite entry may accompany a loop.
 * Both timelines share one subscription, episode and scoped context; never write the same target.
 */
export function useSceneMotion(
  root: RefObject<MotionRoot | null>,
  build: SceneTimelineBuilder,
  kind: SceneTimelineKind = 'loop',
  companionEntry?: SceneTimelineBuilder,
): void {
  const store = useContext(SceneMotionContext)
  useLayoutEffect(() => {
    const node = root.current
    if (!node || !store) return
    const anchor = node.closest<HTMLElement>('.presentation-shell__scene[data-slide-index]')
    const index = Number(anchor?.dataset.slideIndex)
    if (!anchor || !Number.isInteger(index) || index < 1) return
    const entryBuilder = kind === 'entry' ? build : companionEntry
    const loopBuilder = kind === 'loop' ? build : undefined
    let context: gsap.Context | null = null
    let entry: gsap.core.Timeline | null = null
    let loop: gsap.core.Timeline | null = null
    let episode = 0
    let failedEpisode = 0
    let disposed = false
    function release() {
      entry?.pause()
      loop?.pause()
      context?.revert()
      entry = null
      loop = null
      context = null
      episode = 0
    }
    function sync() {
      if (disposed) return
      const snapshot = store!.read(index)
      if (!snapshot.owner || snapshot.state === 'static') {
        release()
        if (snapshot.owner && entryBuilder) store!.claimEntry(index, snapshot.episode)
        return
      }
      if (context && episode !== snapshot.episode) release()
      if (snapshot.state !== 'running') { entry?.pause(); loop?.pause(); return }
      if (!context) {
        if (failedEpisode === snapshot.episode) return
        const wantsEntry = entryBuilder && store!.claimEntry(index, snapshot.episode)
        if (!wantsEntry && !loopBuilder) return
        try {
          context = gsap.context(() => {}, node!)
          context.add(() => {
            if (wantsEntry && entryBuilder) {
              const local = gsap.timeline({ paused: true, repeat: 0 })
              entry = local
              entryBuilder(local, node!)
            }
            if (loopBuilder) {
              const local = gsap.timeline({ paused: true, repeat: -1 })
              loop = local
              loopBuilder(local, node!)
            }
          })
          episode = snapshot.episode
        } catch (error) {
          failedEpisode = snapshot.episode
          release()
          console.warn('SlideVesa: decorative timeline unavailable; static pose retained.', error)
          return
        }
      }
      // play() at a completed finite entry does not restart it.
      if (entry && entry.progress() < 1) entry.play()
      loop?.play()
    }
    const unsubscribe = store.subscribe(sync)
    sync()
    return () => { disposed = true; unsubscribe(); release() }
  }, [root, build, kind, companionEntry, store])
}

/** Route-local CSS gate. No shell/geometry dependency. */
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
