// file-path: apps/presentation/src/components/scenes/laboratory/LaboratoryScene.tsx
import { useRef } from 'react'
import SceneCanvas from '../shared/SceneCanvas'
import Worker from '../shared/Worker'
import SpeechBubble from '../shared/SpeechBubble'
import LaboratoryWorld from './LaboratoryWorld'
import { LAB_STATIONS, LAB_ROBOT_BUBBLE } from './laboratoryGeometry'
import { useSceneMotion } from '../../../hooks/useSceneMotion'
import type { SceneTimelineBuilder } from '../../../hooks/useSceneMotion'
import { buildSceneCameraEntry } from '../shared/sceneCamera'
import './laboratoryScene.css'

const buildLabLoop: SceneTimelineBuilder = (timeline, root) => {
  const head = root.querySelector<SVGGElement>('[data-sv-worker-head]')
  const arm = root.querySelector<SVGPathElement>('[data-sv-worker-typing]')
  const rows = Array.from(root.querySelectorAll<SVGElement>('[data-lab-station="3"] [data-sv-screen-row]'))
  const idea = root.querySelector<SVGGElement>('[data-lab-bubble="idea"]')
  const code = root.querySelector<SVGGElement>('[data-lab-bubble="code"]')
  const status = root.querySelector<SVGGElement>('[data-lab-bubble="status"]')
  const approval = root.querySelector<SVGGElement>('[data-lab-bubble="approval"]')
  const clock = { t: 0 }
  timeline.to(clock, { t: 1, duration: 9, ease: 'none' }, 0)
  if (head) {
    timeline.fromTo(head, { y: 0, scaleY: 1 }, { y: 2, scaleY: .94, transformOrigin: '50% 95%', duration: .24, repeat: 3, yoyo: true, ease: 'sine.inOut', immediateRender: false }, .4)
  }
  const bubble = (node: SVGGElement | null, at: number, hold: number) => {
    if (!node) return
    timeline.fromTo(node, { opacity: .85 }, { opacity: 0, duration: .25, immediateRender: false }, 0)
    timeline.fromTo(node, { opacity: 0 }, { opacity: .95, duration: .3, immediateRender: false }, at)
    timeline.to(node, { opacity: 0, duration: .35 }, at + hold)
    timeline.to(node, { opacity: .85, duration: .35 }, 8.5)
  }
  bubble(approval, .45, 1.3)
  bubble(idea, 2.1, 1.55)
  bubble(code, 4, 1.6)
  bubble(status, 6.1, 1.55)
  if (arm) timeline.fromTo(arm, { rotation: 0 }, { rotation: 5, transformOrigin: '0% 0%', duration: .18, repeat: 9, yoyo: true, ease: 'sine.inOut', immediateRender: false }, 3.9)
  rows.forEach((row, i) => {
    timeline.fromTo(row, { opacity: 1 }, { opacity: .12, duration: .25, immediateRender: false }, 3.6)
    timeline.to(row, { opacity: 1, duration: .18 }, 4 + i * .43)
  })
}

export default function LaboratoryScene() {
  const root = useRef<SVGGElement>(null)
  useSceneMotion(root, buildLabLoop, 'loop', buildSceneCameraEntry)
  return (
    <SceneCanvas className="laboratory-scene">
      <g ref={root}>
        <rect width="1600" height="900" fill="#172b45" />
        <g data-scene-camera="" data-decorative-motion="">
          <LaboratoryWorld variant="normal" robotPose="assist" screenModes={['code','code','code']} occupants={[
            <Worker key="coder-1" posture="seated" pose="neutral" scale={LAB_STATIONS[0].scale} clothing="#36c9b2" headTarget />,
            <Worker key="coder-2" posture="seated" pose="neutral" scale={LAB_STATIONS[1].scale} clothing="#e3a65e" skin="#bd8a6d" />,
            <Worker key="coder-3" posture="seated" pose="neutral" scale={LAB_STATIONS[2].scale} clothing="#458da3" typingTarget />,
          ]}>
            <g data-lab-bubble="approval" opacity=".85"><SpeechBubble {...LAB_STATIONS[0].bubble} kind="status" /></g>
            <g data-lab-bubble="idea" opacity=".85"><SpeechBubble {...LAB_STATIONS[1].bubble} kind="idea" /></g>
            <g data-lab-bubble="code" opacity=".85"><SpeechBubble {...LAB_STATIONS[2].bubble} kind="code" /></g>
            <g data-lab-bubble="status" opacity=".85"><SpeechBubble {...LAB_ROBOT_BUBBLE} kind="status" /></g>
          </LaboratoryWorld>
        </g>
      </g>
    </SceneCanvas>
  )
}
