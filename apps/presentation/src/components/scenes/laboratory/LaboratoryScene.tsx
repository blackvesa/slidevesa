// file-path: apps/presentation/src/components/scenes/laboratory/LaboratoryScene.tsx
import { useRef } from 'react'
import SceneCanvas from '../shared/SceneCanvas'
import Worker from '../shared/Worker'
import SpeechBubble from '../shared/SpeechBubble'
import LaboratoryWorld from './LaboratoryWorld'
import { LAB_STATIONS, LAB_ROBOT_BUBBLE } from './laboratoryGeometry'
import { useSceneMotion } from '../../../hooks/useSceneMotion'
import type { SceneTimelineBuilder } from '../../../hooks/useSceneMotion'
import './laboratoryScene.css'

const buildLabEntry: SceneTimelineBuilder = (timeline, root) => {
  const camera = root.querySelector<SVGGElement>('[data-lab-camera]')
  if (!camera) return
  timeline.fromTo(camera, { scale: 0.96, y: 12 }, {
    scale: 1, y: 0, svgOrigin: '800 450', duration: 1.2, ease: 'sine.out', immediateRender: false,
  })
}

export default function LaboratoryScene() {
  const root = useRef<SVGGElement>(null)
  useSceneMotion(root, buildLabEntry, 'entry')
  return (
    <SceneCanvas className="laboratory-scene">
      <g ref={root}>
        <rect width="1600" height="900" fill="#172b45" />
        <g data-lab-camera="" data-decorative-motion="">
          <LaboratoryWorld variant="normal" robotPose="assist" screenPulseStation={2} occupants={[
            <Worker key="coder-1" posture="seated" pose="neutral" scale={LAB_STATIONS[0].scale} clothing="#36c9b2" animated />,
            <Worker key="coder-2" posture="seated" pose="neutral" scale={LAB_STATIONS[1].scale} clothing="#e3a65e" skin="#bd8a6d" animated={false} />,
            <Worker key="coder-3" posture="seated" pose="neutral" scale={LAB_STATIONS[2].scale} clothing="#458da3" animated={false} />,
          ]}>
            <g className="sv-motion laboratory-scene__coder-bubbles" data-decorative-motion="" opacity=".85">
              {LAB_STATIONS.map((station, index) => <SpeechBubble key={station.id} {...station.bubble} kind={index === 1 ? 'dots' : 'code'} />)}
            </g>
            <g className="sv-motion laboratory-scene__robot-bubble" data-decorative-motion="" opacity=".85">
              <SpeechBubble {...LAB_ROBOT_BUBBLE} kind="status" />
            </g>
          </LaboratoryWorld>
        </g>
      </g>
    </SceneCanvas>
  )
}
