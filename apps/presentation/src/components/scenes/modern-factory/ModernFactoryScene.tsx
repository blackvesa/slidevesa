// file-path: apps/presentation/src/components/scenes/modern-factory/ModernFactoryScene.tsx
import { useRef } from 'react'
import SceneCanvas from '../shared/SceneCanvas'
import Worker from '../shared/Worker'
import { placement } from '../shared/sceneGeometry'
import ModernFactoryWorld from './ModernFactoryWorld'
import { useSceneMotion } from '../../../hooks/useSceneMotion'
import type { SceneTimelineBuilder } from '../../../hooks/useSceneMotion'
import './modernFactoryScene.css'

const workers = [
  { x: 590, y: 811, scale: 0.83, clothing: '#e3a65e' },
  { x: 990, y: 817, scale: 0.94, clothing: '#458da3' },
  { x: 1210, y: 802, scale: 0.89, clothing: '#4caa85' },
] as const

// JSX is the fully settled illustration. Only a local, transparent sun halo
// pulses after a committed landing; no factory or carrier transform is touched.
const buildSunlightReveal: SceneTimelineBuilder = (timeline, root) => {
  const light = root.querySelector<SVGGElement>('[data-modern-sunlight]')
  if (!light) return
  timeline
    .fromTo(light, { opacity: 0 }, { opacity: 0.24, duration: 0.4, ease: 'sine.out', immediateRender: false })
    .fromTo(light, { opacity: 0.24 }, { opacity: 0, duration: 0.65, ease: 'sine.inOut', immediateRender: false })
}

function HappyWorkers() {
  return (
    <g>
      {workers.map(({ clothing, ...position }, index) => (
        <g key={position.x} transform={placement(position)}>
          <g className={index === 0 ? 'sv-motion modern-factory__worker' : undefined} data-decorative-motion={index === 0 ? '' : undefined}>
            <Worker pose="happy" clothing={clothing} grayscale={false} animated={false} />
          </g>
        </g>
      ))}
    </g>
  )
}

export default function ModernFactoryScene() {
  const root = useRef<SVGGElement>(null)
  useSceneMotion(root, buildSunlightReveal, 'entry')
  return (
    <SceneCanvas className="modern-factory">
      <g ref={root}>
        <ModernFactoryWorld motion="full">
          <HappyWorkers />
        </ModernFactoryWorld>
      </g>
    </SceneCanvas>
  )
}
