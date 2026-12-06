// file-path: apps/presentation/src/components/scenes/modern-factory/ModernFactoryScene.tsx
import { useRef } from 'react'
import Factory from '../shared/Factory'
import Nature from '../shared/Nature'
import SceneCanvas from '../shared/SceneCanvas'
import Turbine from '../shared/Turbine'
import Worker from '../shared/Worker'
import { placement, points, SCENE_PALETTES } from '../shared/sceneGeometry'
import type { Vertex } from '../shared/sceneGeometry'
import { useSceneMotion } from '../../../hooks/useSceneMotion'
import type { SceneTimelineBuilder } from '../../../hooks/useSceneMotion'
import './modernFactoryScene.css'

const MODERN = SCENE_PALETTES.modern
// Match the accepted OldFactoryScene placement, scale and horizon exactly.
const FACTORY = { x: 975, y: 365, scale: 1.55 } as const
const HORIZON = 480
const TURBINE = { x: 385, y: 812, scale: 2.2 } as const
const SOLAR = { x: 268, y: 724, scale: 1.1 } as const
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

function SunnySky() {
  return (
    <g>
      <rect width="1600" height="900" fill="#91cde5" />
      <path d="M0 0H1600V235L1270 211 970 256 550 209 0 247Z" fill="#78b9d7" />
      <path d="M0 286L470 241 900 273 1250 234 1600 274V490H0Z" fill="#b8e1ed" />
      <g>
        <circle cx="260" cy="108" r="98" fill="#ffe69a" opacity=".12" />
        <circle cx="260" cy="108" r="76" fill="#ffe69a" opacity=".25" />
        <circle cx="260" cy="108" r="53" fill="#ffe69a" />
        <g data-modern-sunlight="" data-decorative-motion="" opacity="0" fill="#fff4c7">
          <circle cx="260" cy="108" r="116" opacity=".45" />
          <circle cx="260" cy="108" r="85" />
        </g>
      </g>
      <g fill="#f5fbff" opacity=".78">
        <path d="M430 105Q465 82 512 96Q544 53 602 88Q657 73 692 108H430Z" />
        <path d="M1160 99Q1207 69 1252 84Q1298 43 1354 79Q1413 68 1464 104H1160Z" />
      </g>
      <path d="M0 414L120 375 240 401 370 369 520 410 685 372 865 397 1030 359 1190 407 1390 372 1600 407V520H0Z" fill="#75b89e" />
      <g fill="#609a91" opacity=".65">
        <path d="M0 478V422H70V396H125V426H184V478ZM200 478V434H270V410H330V478ZM1350 478V421H1420V390H1495V425H1600V478Z" />
        <path d="M48 422V357H62V422ZM286 432V374H299V432ZM1460 407V345H1475V407Z" />
      </g>
      <g transform="translate(520 157)">
        <g className="sv-motion modern-factory__birds" data-decorative-motion="" fill="none" stroke={MODERN.accent} strokeLinecap="round" strokeLinejoin="round" opacity=".76">
          <path d="M0 0Q9 -10 18 0Q27 -10 36 0" strokeWidth="2.8" />
          <path d="M-43 24Q-36 16 -29 24Q-22 16 -15 24" strokeWidth="2.2" />
        </g>
      </g>
    </g>
  )
}

function CleanGround() {
  return (
    <g>
      <rect y={HORIZON} width="1600" height={900 - HORIZON} fill="#b5cfac" />
      <path d="M0 620L570 481H735L0 792ZM1600 553L1220 481H1090L1600 682Z" fill="#d8e4d7" />
      <path d="M0 890L1190 480M440 900L1600 520M1040 900L1600 690M0 686L695 900M0 515L1320 900" stroke="#e3eddf" strokeWidth="2" opacity=".65" fill="none" />
      <path d="M0 846L385 730 727 840 532 900H0Z" fill="#88bb95" opacity=".6" />
      <path d="M1070 900L1450 775 1600 823V900Z" fill="#8cbe99" opacity=".65" />
      <path d="M40 790L98 773 141 786M746 822L788 808 831 821M1330 722L1386 704 1431 718" fill="none" stroke="#edf3e7" strokeWidth="3" opacity=".65" />
    </g>
  )
}

// One sloped plane in the shared 30-degree isometric coordinate system.
const panelVertex = (x: number, y: number): Vertex => [x, y, 49 - y * 0.45]
const panelFace = points([panelVertex(0, 0), panelVertex(116, 0), panelVertex(116, 76), panelVertex(0, 76)])

function SolarPanel() {
  return (
    <g transform={placement(SOLAR)} data-sv-asset="solar-panel">
      <polygon points={points([[-8, -8, -2], [128, -8, -2], [128, 84, -2], [-8, 84, -2]])} fill={MODERN.dark} opacity=".17" />
      <g stroke={MODERN.dark} strokeWidth="5" strokeLinecap="round">
        {[[12, 8], [104, 8], [12, 68], [104, 68]].map(([x, y]) => (
          <polyline key={`${x}-${y}`} points={points([[x, y, 0], panelVertex(x, y)])} />
        ))}
      </g>
      <polygon points={panelFace} fill={MODERN.accent} stroke={MODERN.dark} strokeWidth="5" strokeLinejoin="round" />
      <g fill="none" stroke={MODERN.light} strokeWidth="1.2" opacity=".9">
        <polygon points={panelFace} strokeWidth="2" />
        {[29, 58, 87].map(x => <polyline key={x} points={points([panelVertex(x, 0), panelVertex(x, 76)])} />)}
        {[19, 38, 57].map(y => <polyline key={y} points={points([panelVertex(0, y), panelVertex(116, y)])} />)}
      </g>
      <polyline points={points([panelVertex(0, 0), panelVertex(116, 0)])} stroke="#d9f0f5" strokeWidth="2" fill="none" />
    </g>
  )
}

function Greenery() {
  return (
    <g>
      <Nature x={175} y={565} scale={1.05} animated={false} />
      <Nature x={660} y={606} scale={1.08} />
      <Nature x={1440} y={625} scale={1.2} animated={false} />
      <Nature x={102} y={699} scale={0.9} variant="shrub" animated={false} />
      <Nature x={530} y={712} scale={0.8} variant="grass" animated={false} />
      <Nature x={1390} y={781} scale={1.1} variant="shrub" animated={false} />
    </g>
  )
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
        <SunnySky />
        <CleanGround />
        <Factory {...FACTORY} variant="modern" />
        <Greenery />
        <SolarPanel />
        <Turbine {...TURBINE} />
        <HappyWorkers />
      </g>
    </SceneCanvas>
  )
}