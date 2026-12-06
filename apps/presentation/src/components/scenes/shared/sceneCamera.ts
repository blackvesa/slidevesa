// file-path: apps/presentation/src/components/scenes/shared/sceneCamera.ts
import type { SceneTimelineBuilder } from '../../../hooks/useSceneMotion'

export const buildSceneCameraEntry: SceneTimelineBuilder = (timeline, root) => {
  const camera = root.querySelector<SVGGElement>('[data-scene-camera]')
  if (!camera) return
  timeline.fromTo(camera, { scale: 0.96, y: 12 }, {
    scale: 1, y: 0, svgOrigin: '800 450', duration: 1.2, ease: 'sine.out', immediateRender: false,
  })
}
