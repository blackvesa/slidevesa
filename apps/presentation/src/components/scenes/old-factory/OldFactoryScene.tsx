// file-path: apps/presentation/src/components/scenes/old-factory/OldFactoryScene.tsx
import Factory from '../shared/Factory'
import Smoke from '../shared/Smoke'
import Worker from '../shared/Worker'
import SceneCanvas from '../shared/SceneCanvas'
import { FACTORY_ANCHORS, placement, points, SCENE_PALETTES } from '../shared/sceneGeometry'
import './oldFactoryScene.css'

const OLD = SCENE_PALETTES.old
// Keep this placement and the ground horizon for the Modern Factory handoff.
const FACTORY = { x: 975, y: 365, scale: 1.55 } as const
const PUMPJACK = { x: 385, y: 812, scale: 0.78 } as const
const HORIZON = 480
const smokeAnchors = [FACTORY_ANCHORS.smokeLeft, FACTORY_ANCHORS.smokeRight]
const workers = [
  { x: 590, y: 811, scale: 0.83 },
  { x: 990, y: 817, scale: 0.94 },
  { x: 1210, y: 802, scale: 0.89 },
] as const

function OvercastSky() {
  return (
    <g>
      <rect width="1600" height="900" fill="#626d77" />
      <path d="M0 0H1600V235L1270 211 970 256 550 209 0 247Z" fill="#505b66" />
      <path d="M0 286L470 241 900 273 1250 234 1600 274V490H0Z" fill="#77828a" />
      <g className="sv-motion sv-cloud old-factory__clouds" data-decorative-motion="" fill="#a0a8ad" opacity=".28">
        <path d="M-120 160Q10 113 127 140Q179 71 293 119Q381 75 490 139Q595 139 637 179H-120Z" />
        <path d="M760 88Q851 37 960 72Q1046 6 1166 62Q1290 20 1395 75Q1510 67 1640 124H760Z" />
        <path d="M370 280Q495 221 580 245Q674 193 764 243Q899 209 1020 274Z" opacity=".48" />
      </g>
      <path d="M0 414L120 375 240 401 370 369 520 410 685 372 865 397 1030 359 1190 407 1390 372 1600 407V520H0Z" fill="#657078" />
      <g fill="#505a63" opacity=".72">
        <path d="M0 478V422H70V396H125V426H184V478ZM200 478V434H270V410H330V478ZM1350 478V421H1420V390H1495V425H1600V478Z" />
        <path d="M48 422V357H62V422ZM286 432V374H299V432ZM1460 407V345H1475V407Z" />
      </g>
    </g>
  )
}

function IndustrialGround() {
  return (
    <g>
      <rect y={HORIZON} width="1600" height={900 - HORIZON} fill="#71777b" />
      <path d="M0 620L570 481H735L0 792ZM1600 553L1220 481H1090L1600 682Z" fill="#666d72" />
      <path d="M0 890L1190 480M440 900L1600 520M1040 900L1600 690M0 686L695 900M0 515L1320 900" stroke="#a3a8aa" strokeWidth="2" opacity=".18" fill="none" />
      <path d="M0 846L385 730 727 840 532 900H0Z" fill="#596168" opacity=".6" />
      <path d="M1070 900L1450 775 1600 823V900Z" fill="#5a6268" opacity=".65" />
      <path d="M40 790L98 773 141 786M746 822L788 808 831 821M1330 722L1386 704 1431 718" fill="none" stroke="#a2a6a8" strokeWidth="3" opacity=".3" />
    </g>
  )
}

function FactoryComposition() {
  return (
    <g>
      <Factory {...FACTORY} variant="old" />
      {smokeAnchors.map(([x, y], index) => (
        <g
          key={index}
          transform={placement({ x: FACTORY.x + x * FACTORY.scale, y: FACTORY.y + y * FACTORY.scale, scale: FACTORY.scale })}
          className={index === 0 ? 'old-factory__smoke-left' : 'old-factory__smoke-right'}
        >
          {/* A low-density permanent plume keeps both chimneys readable even when motion is static. */}
          <g opacity=".52"><Smoke color={OLD.light} animated={false} /></g>
          <Smoke color={OLD.top} />
        </g>
      ))}
    </g>
  )
}

function Pumpjack() {
  return (
    <g transform={placement(PUMPJACK)} data-sv-asset="pumpjack">
      <polygon points={points([[-115,-45,-3],[120,-45,-3],[120,48,-3],[-115,48,-3]])} fill="#252d34" opacity=".22" />
      <polygon points="-178,1 -34,-53 180,-9 34,49" fill={OLD.side} />
      <polygon points="-178,1 34,49 34,59 -178,11" fill={OLD.dark} />
      <polygon points="34,49 180,-9 180,1 34,59" fill="#434b52" />
      <path d="M-37 16L0 -150 42 16M-23 -43H28M-15 -82H18M-7 -118H9" fill="none" stroke="#353b43" strokeWidth="9" strokeLinejoin="round" />
      <path d="M-31 15L4 -147" stroke="#a0a5a8" strokeWidth="3" opacity=".62" />
      <path d="M-119 15V-25L-96 -36 -57 -23V15Z" fill="#555c62" />
      <path d="M-119 -25L-96 -36 -57 -23 -80 -13Z" fill={OLD.side} />
      <path d="M-80 -13V15H-57V-23Z" fill={OLD.dark} />
      {/* The drive housing conceals the linkage; the walking beam and vertical rod share one phase. */}
      <g transform="translate(0 -150)">
        <g className="sv-motion old-factory__beam" data-decorative-motion="">
          {/* Symmetric invisible bounds make the CSS pivot exactly (0,0). */}
          <rect x="-165" y="-42" width="330" height="84" fill="transparent" />
          <path d="M-116 -7H128V7H-116Z" fill={OLD.dark} />
          <path d="M-116 -7L-104 -13H138L128 -7Z" fill={OLD.side} />
          <rect x="-125" y="-15" width="25" height="30" rx="2" fill="#555555" />
          <path d="M116 -24Q153 -28 158 8L140 29 126 7Z" fill={OLD.side} stroke={OLD.dark} strokeWidth="3" />
        </g>
      </g>
      <circle cy="-150" r="10" fill={OLD.top} stroke={OLD.dark} strokeWidth="4" />
      <g transform="translate(151 -22)">
        <g className="sv-motion old-factory__rod" data-decorative-motion="">
          <path d="M0 -128V0" stroke="#d0d2d3" strokeWidth="3" />
        </g>
      </g>
      <rect x="137" y="-23" width="27" height="26" rx="3" fill={OLD.dark} />
      <rect x="133" y="-25" width="35" height="6" rx="2" fill={OLD.side} />
    </g>
  )
}

function ExhaustedWorkers() {
  return (
    <g>
      {workers.map((worker, index) => (
        <g key={index} transform={placement(worker)}>
          <g className={index === 0 ? 'sv-motion old-factory__pacing' : undefined} data-decorative-motion={index === 0 ? '' : undefined}>
            <Worker pose="tired" grayscale animated={false} />
          </g>
        </g>
      ))}
    </g>
  )
}

export default function OldFactoryScene() {
  return (
    <SceneCanvas className="old-factory">
      <OvercastSky />
      <IndustrialGround />
      <FactoryComposition />
      <Pumpjack />
      <ExhaustedWorkers />
    </SceneCanvas>
  )
}
