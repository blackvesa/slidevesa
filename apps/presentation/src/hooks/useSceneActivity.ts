import { useSyncExternalStore } from 'react'

function subscribe(callback: () => void): () => void {
  document.addEventListener('visibilitychange', callback)
  return () => document.removeEventListener('visibilitychange', callback)
}
function visible(): boolean { return document.visibilityState === 'visible' }

// No second active-index state and no independent route observer. Geometry
// readiness and flow/motion state are additionally gated in presentation.css.
export function useSceneActivity(activeIndex: number, navigating: boolean, reducedMotion: boolean): number | null {
  const isVisible = useSyncExternalStore(subscribe, visible, () => false)
  return isVisible && !navigating && !reducedMotion ? activeIndex : null
}
