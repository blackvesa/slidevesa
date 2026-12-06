// file-path: apps/presentation/src/components/scenes/unexpected-office/UnexpectedOfficeScene.tsx
import { useRef } from 'react'
import SceneCanvas from '../shared/SceneCanvas'
import LaboratoryWorld from '../laboratory/LaboratoryWorld'
import AnimalVisitors from './AnimalVisitors'
import { LAB_STATIONS } from '../laboratory/laboratoryGeometry'
import { useSceneMotion } from '../../../hooks/useSceneMotion'
import type { SceneTimelineBuilder } from '../../../hooks/useSceneMotion'
import './unexpectedOfficeScene.css'

const buildPanicLoop: SceneTimelineBuilder = (timeline, root) => {
  const robot = root.querySelector<SVGGElement>('[data-lab-robot-motion]')
  if (!robot) return
  timeline
    .fromTo(robot, { x: 0, y: 0 }, { x: -14, y: -1.5, duration: 1.1, ease: 'sine.inOut', immediateRender: false }, 0.7)
    .fromTo(robot, { x: -14, y: -1.5 }, { x: 14, y: -1.5, duration: 1.7, ease: 'sine.inOut', immediateRender: false }, 2.1)
    .fromTo(robot, { x: 14, y: -1.5 }, { x: 0, y: 0, duration: 1.3, ease: 'sine.inOut', immediateRender: false }, 4.2)
    .fromTo(robot, { x: 0, y: 0 }, { x: 0, y: 0, duration: 0.5, immediateRender: false }, 5.5)
}

export default function UnexpectedOfficeScene() {
  const root = useRef<SVGGElement>(null)
  useSceneMotion(root, buildPanicLoop, 'loop')
  return (
    <SceneCanvas className="unexpected-office-scene">
      <g ref={root}>
        <rect width="1600" height="900" fill="#172b45" />
        <LaboratoryWorld variant="damaged" robotPose="panic" occupants={[
          <AnimalVisitors key="bear" kind="bear" scale={LAB_STATIONS[0].scale * 1.06} />,
          <AnimalVisitors key="snake" kind="snake" scale={LAB_STATIONS[1].scale * 1.05} />,
          <AnimalVisitors key="lion" kind="lion" scale={LAB_STATIONS[2].scale * 1.03} />,
        ]} />
      </g>
    </SceneCanvas>
  )
}
