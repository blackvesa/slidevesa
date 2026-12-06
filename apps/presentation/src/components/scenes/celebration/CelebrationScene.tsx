// file-path: apps/presentation/src/components/scenes/celebration/CelebrationScene.tsx
import { useRef } from 'react'
import SceneCanvas from '../shared/SceneCanvas'
import Worker from '../shared/Worker'
import Confetti from '../shared/Confetti'
import ModernFactoryWorld from '../modern-factory/ModernFactoryWorld'
import { placement } from '../shared/sceneGeometry'
import { useSceneMotion } from '../../../hooks/useSceneMotion'
import type { SceneTimelineBuilder } from '../../../hooks/useSceneMotion'
import '../modern-factory/modernFactoryScene.css'
import './celebrationScene.css'

// The three accepted Slide 2 workers retain their anchors and clothing exactly.
const crowd = [
  { id: 'additional-a', x: 480, y: 838, scale: 0.79, clothing: '#e57373', balloon: '#e57373', skin: '#bd8a6d', hand: 'left' },
  { id: 'existing-1', x: 590, y: 811, scale: 0.83, clothing: '#e3a65e', balloon: '#e3a65e', skin: '#d8b69b', hand: 'right' },
  { id: 'additional-b', x: 760, y: 845, scale: 0.86, clothing: '#8d7ba9', balloon: '#b39ddb', skin: '#c79879', hand: 'right' },
  { id: 'existing-2', x: 990, y: 817, scale: 0.94, clothing: '#458da3', balloon: '#78b9d7', skin: '#d8b69b', hand: 'left' },
  { id: 'additional-c', x: 1100, y: 854, scale: 0.81, clothing: '#c69850', balloon: '#f1c66b', skin: '#bd8a6d', hand: 'right' },
  { id: 'existing-3', x: 1210, y: 802, scale: 0.89, clothing: '#4caa85', balloon: '#4caa85', skin: '#d8b69b', hand: 'left' },
  { id: 'additional-d', x: 1315, y: 844, scale: 0.80, clothing: '#52b6c8', balloon: '#52b6c8', skin: '#d8b69b', hand: 'right' },
] as const
const byDepth = [...crowd].sort((a, b) => a.y - b.y)

function Celebrants() {
  return <g data-celebration-crowd="">
    {byDepth.map(({ id, x, y, scale, clothing, skin }) => (
      <Worker key={id} x={x} y={y} scale={scale} pose="happy" clothing={clothing} skin={skin} grayscale={false} animated={false} />
    ))}
    {/* Balloon/string targets are painted after the workers and move together. */}
    {crowd.map(({ id, x, y, scale, balloon, hand }, index) => {
      const left = hand === 'left'
      const handX = left ? -31 : 32
      const handY = -103
      const centerX = left ? -7 : 7
      const stringLength = 37 + (index % 3) * 10
      return <g key={id} transform={placement({ x, y, scale })}>
        <g transform={`translate(${handX} ${handY})`}>
          <g data-celebration-balloon={id} data-decorative-motion="" opacity="1">
            <path d={`M0 0Q${centerX * -0.7} ${-stringLength * 0.55} ${centerX} ${-stringLength}`} fill="none" stroke="#274566" strokeWidth="1.25" strokeLinecap="round" />
            <path d={`M${centerX} ${-stringLength - 5}l-4 5h8Z`} fill={balloon} />
            <ellipse cx={centerX} cy={-stringLength - 22} rx="14" ry="20" fill={balloon} stroke="#274566" strokeWidth=".8" />
            <ellipse cx={centerX - 4} cy={-stringLength - 29} rx="3.3" ry="7" fill="#fff" opacity=".32" transform={`rotate(18 ${centerX - 4} ${-stringLength - 29})`} />
          </g>
        </g>
      </g>
    })}
  </g>
}

const buildCelebrationLoop: SceneTimelineBuilder = (timeline, root) => {
  const balloons = Array.from(root.querySelectorAll<SVGGElement>('[data-celebration-balloon]'))
  const pieces = Array.from(root.querySelectorAll<SVGGElement>('[data-sv-confetti-piece]'))
  if (!balloons.length || !pieces.length) return

  // Seven deterministic releases; the last completes at 5.2s.
  balloons.forEach((balloon, index) => {
    const start = 1.2 + index * 0.18
    const drift = (index % 2 === 0 ? -1 : 1) * (24 + index * 5)
    timeline.fromTo(balloon, { x: 0, y: 0 }, {
      x: drift, y: -1000, duration: 2.92, ease: 'sine.inOut', immediateRender: false,
    }, start)
    timeline.fromTo(balloon, { opacity: 1 }, { opacity: 0, duration: 0.72, ease: 'sine.in', immediateRender: false }, start + 2.2)
  })

  // Shared Confetti y offsets are in [-190,189], at world y=190.
  // -410 starts every piece above the canonical frame; +920 takes all below it.
  const burst = (start: number) => {
    timeline.fromTo(pieces, { x: 0, y: -410 }, {
      x: (index: number) => ((index % 5) - 2) * 11,
      y: 920, duration: 3, ease: 'none', immediateRender: false,
    }, start)
    timeline.fromTo(pieces, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'sine.out', immediateRender: false }, start)
    timeline.fromTo(pieces, { opacity: 1 }, { opacity: 0, duration: 0.5, ease: 'sine.in', immediateRender: false }, start + 2.5)
    // Reset only after the pieces have faded and left the frame.
    timeline.set(pieces, { x: 0, y: 0 }, start + 3)
  }
  burst(2.5)
  burst(8.5)

  // 5.5–8.5s and 11.5–13.25s are quiet holds. Reset hidden balloons only.
  timeline.set(balloons, { x: 0, y: 0 }, 11.6)
  timeline.fromTo(balloons, { opacity: 0 }, { opacity: 1, duration: 0.75, ease: 'sine.inOut', immediateRender: false }, 13.25)
  // Exactly 14s; all visible and hidden transforms match the JSX pose again.
}

export default function CelebrationScene() {
  const root = useRef<SVGGElement>(null)
  useSceneMotion(root, buildCelebrationLoop, 'loop')
  return (
    <SceneCanvas className="modern-factory celebration-scene">
      <g ref={root}>
        <ModernFactoryWorld motion="rotor-only">
          <Celebrants />
        </ModernFactoryWorld>
        <Confetti x={800} y={190} scale={1} visible={false} />
      </g>
    </SceneCanvas>
  )
}
