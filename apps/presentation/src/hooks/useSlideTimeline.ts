import { useLayoutEffect } from 'react'
import type { RefObject } from 'react'
import { mountScrollEngine } from '../engine/scrollEngine'
import type { SceneRegistry } from '../engine/sceneRegistry'

// One shell-level adapter constructs scene timelines in DOM order. No slide
// component creates its own ScrollTrigger or calls global refresh.
export function useSlideTimeline(root: RefObject<HTMLElement | null>, registry: SceneRegistry, onGeometryChange: () => void): void {
  useLayoutEffect(() => {
    const node = root.current
    if (!node) return
    return mountScrollEngine(node, registry, onGeometryChange)
  }, [root, registry, onGeometryChange])
}
