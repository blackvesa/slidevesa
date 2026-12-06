// file-path: apps/presentation/src/components/scenes/unexpected-office/UnexpectedOfficeScene.tsx
import { useRef } from 'react'
import SceneCanvas from '../shared/SceneCanvas'
import LaboratoryWorld from '../laboratory/LaboratoryWorld'
import AnimalVisitors from './AnimalVisitors'
import SpeechBubble from '../shared/SpeechBubble'
import { LAB_STATIONS, LAB_SEAT_LIFT } from '../laboratory/laboratoryGeometry'
import { useSceneMotion } from '../../../hooks/useSceneMotion'
import type { SceneTimelineBuilder } from '../../../hooks/useSceneMotion'
import { buildSceneCameraEntry } from '../shared/sceneCamera'
import './unexpectedOfficeScene.css'

const buildPanicLoop: SceneTimelineBuilder = (timeline, root) => {
  const robot = root.querySelector<SVGGElement>('[data-lab-robot-motion]')
  if (!robot) return
  timeline
    .fromTo(robot, { x: 0, y: 0 }, { x: -14, y: -1.5, duration: 1.1, ease: 'sine.inOut', immediateRender: false }, 0.7)
    .fromTo(robot, { x: -14, y: -1.5 }, { x: 14, y: -1.5, duration: 1.7, ease: 'sine.inOut', immediateRender: false }, 2.1)
    .fromTo(robot, { x: 14, y: -1.5 }, { x: 0, y: 0, duration: 1.3, ease: 'sine.inOut', immediateRender: false }, 4.2)
    .fromTo(robot, { x: 0, y: 0 }, { x: 0, y: 0, duration: 0.5, immediateRender: false }, 5.5)
  const bear = root.querySelector<SVGPathElement>('[data-bear-typing]')
  const snake = root.querySelector<SVGGElement>('[data-snake-head]')
  const smile = root.querySelector<SVGPathElement>('[data-lion-smile]')
  const surprise = root.querySelector<SVGGElement>('[data-lion-surprise]')
  if (bear) timeline.fromTo(bear, { rotation: 0 }, { rotation: 6, transformOrigin: '0% 100%', duration: .18, repeat: 7, yoyo: true, ease: 'sine.inOut', immediateRender: false }, .4)
  if (snake) timeline
    .fromTo(snake, { rotation: 0 }, { rotation: -12, transformOrigin: '38% 50%', duration: .28, immediateRender: false }, 2.1)
    .to(snake, { rotation: 12, duration: .36, repeat: 2, yoyo: true, ease: 'sine.inOut' }, 2.38)
    .to(snake, { rotation: 0, duration: .32 }, 3.46)
  if (smile && surprise) timeline
    .to(smile, { opacity: 0, duration: .15 }, 3.8)
    .to(surprise, { opacity: 1, duration: .15 }, 3.8)
    .to(smile, { opacity: 1, duration: .25 }, 5.05)
    .to(surprise, { opacity: 0, duration: .25 }, 5.05)
  const rows = Array.from(root.querySelectorAll<SVGElement>('[data-lab-station="1"] [data-sv-screen-row]'))
  rows.forEach((row, i) => {
    timeline.fromTo(row, { opacity: 1 }, { opacity: .14, duration: .2, immediateRender: false }, 0)
    timeline.to(row, { opacity: 1, duration: .2 }, .5 + i * .32)
  })
  const bubbles = Array.from(root.querySelectorAll<SVGGElement>('[data-risk-bubble]'))
  bubbles.forEach((bubble, i) => {
    timeline.fromTo(bubble, { opacity: .8 }, { opacity: 0, duration: .25, immediateRender: false }, 0)
    timeline.to(bubble, { opacity: 1, duration: .25 }, .8 + i * 1.35)
    timeline.to(bubble, { opacity: 0, duration: .3 }, 1.95 + i * 1.35)
    timeline.to(bubble, { opacity: .8, duration: .3 }, 5.6)
  })
}

const animalScales = [1.06, 1.05, 1.03] as const
const headTops = [81, 77, 85] as const
const riskKinds = ['error','question','warning'] as const

export default function UnexpectedOfficeScene() {
  const root = useRef<SVGGElement>(null)
  useSceneMotion(root, buildPanicLoop, 'loop', buildSceneCameraEntry)
  return (
    <SceneCanvas className="unexpected-office-scene">
      <g ref={root}>
        <rect width="1600" height="900" fill="#172b45" />
        <g data-scene-camera="" data-decorative-motion="">
          <LaboratoryWorld variant="damaged" robotPose="panic" screenModes={['error','default','error']} occupants={[
            <AnimalVisitors key="bear" kind="bear" scale={LAB_STATIONS[0].scale * animalScales[0]} motionTargets />,
            <AnimalVisitors key="snake" kind="snake" scale={LAB_STATIONS[1].scale * animalScales[1]} motionTargets />,
            <AnimalVisitors key="lion" kind="lion" scale={LAB_STATIONS[2].scale * animalScales[2]} motionTargets />,
          ]}>
            {LAB_STATIONS.map((station, i) => <g key={station.id} data-risk-bubble="" opacity=".8">
              <SpeechBubble x={station.seat.x + (i === 1 ? 15 : 0)} y={station.seat.y - LAB_SEAT_LIFT - headTops[i] * station.scale * animalScales[i] - 7} scale={.78} kind={riskKinds[i]} />
            </g>)}
          </LaboratoryWorld>
        </g>
      </g>
    </SceneCanvas>
  )
}
