// file-path: apps/presentation/src/components/scenes/office-team/OfficeTeamScene.tsx
import { useRef } from 'react'
import SceneCanvas from '../shared/SceneCanvas'
import Office from '../shared/Office'
import Worker from '../shared/Worker'
import SpeechBubble from '../shared/SpeechBubble'
import { boxFaces, placement, points, project, SCENE_PALETTES } from '../shared/sceneGeometry'
import { useSceneMotion } from '../../../hooks/useSceneMotion'
import type { SceneTimelineBuilder } from '../../../hooks/useSceneMotion'
import { buildSceneCameraEntry } from '../shared/sceneCamera'
import './officeTeamScene.css'

const p = SCENE_PALETTES.office
const ROOM = { x: 800, y: 340, scale: 2.5 } as const
const table = boxFaces(76, 76, 36, 108, 64, 5)
const tableLegs = [[80, 80], [174, 80], [80, 130], [174, 130]].map(([x, y]) => boxFaces(x, y, 0, 6, 6, 36))
const chairSeat = boxFaces(-12, -10, 17, 24, 20, 4)
const chairBack = boxFaces(-12, 6, 21, 24, 4, 18)
const chairLegs = [[-9, -7], [6, -7], [-9, 5], [6, 5]].map(([x, y]) => boxFaces(x, y, 0, 3, 3, 17))
const participants = [
  { x: 126, y: 50, scale: 0.75, clothing: '#458da3', skin: '#d8b69b', shake: true },
  { x: 90, y: 157, scale: 0.78, clothing: '#e3a65e', skin: '#bd8a6d', shake: false },
  { x: 153, y: 157, scale: 0.78, clothing: '#4caa85', skin: '#d8b69b', shake: true },
  { x: 206, y: 106, scale: 0.75, clothing: '#7895ae', skin: '#c79879', shake: false },
] as const
const presenter = { x: 54, y: 30, scale: 0.75 } as const
const [presenterX, presenterY] = project(presenter.x, presenter.y)
// Happy Worker right hand: (32,-103). The short marker intersects the board plane.
const marker = { x: presenterX + 32 * presenter.scale, y: presenterY - 103 * presenter.scale }
const boardStrokes = [
  points([[59, 0, 73], [66, 0, 69], [75, 0, 72]]),
  points([[75, 0, 72], [71, 0, 75]]),
  points([[75, 0, 72], [70, 0, 69]]),
]

function MeetingChair() {
  return <g data-sv-asset="meeting-chair">
    {chairLegs.map((leg, index) => <g key={index}><polygon points={leg.left} fill={p.dark} /><polygon points={leg.right} fill={p.side} /></g>)}
    <polygon points={chairSeat.left} fill={p.side} /><polygon points={chairSeat.right} fill={p.dark} /><polygon points={chairSeat.top} fill={p.accent} />
    <polygon points={chairBack.left} fill={p.accent} /><polygon points={chairBack.right} fill={p.dark} /><polygon points={chairBack.top} fill={p.top} />
  </g>
}

function Participant({ index }: { index: number }) {
  const person = participants[index]
  if (!person) return null
  const [x, y] = project(person.x, person.y)
  return <g transform={placement({ x, y })} data-office-participant={index + 1}>
    <MeetingChair />
    <Worker pose="neutral" posture="seated" scale={person.scale} clothing={person.clothing} skin={person.skin} animated={false} headTarget={person.shake} />
  </g>
}

function ParticipantBubble({ index, kind }: { index: number; kind: 'dots' | 'question' | 'idea' }) {
  const person = participants[index]
  if (!person) return null
  const [x, y] = project(person.x, person.y)
  return <SpeechBubble x={x} y={y - person.scale * 93 - 6} scale={0.72} kind={kind} />
}

function ConferenceTable() {
  return <g data-sv-asset="meeting-table">
    {tableLegs.map((leg, index) => <g key={index}><polygon points={leg.left} fill={p.dark} /><polygon points={leg.right} fill={p.side} /></g>)}
    <polygon points={table.left} fill={p.side} /><polygon points={table.right} fill={p.dark} /><polygon points={table.top} fill="#e8e3d9" stroke={p.side} strokeWidth=".7" />
    {[[91, 86], [150, 86], [95, 121], [153, 119]].map(([x, y]) => <g key={x}>
      <polygon points={points([[x, y, 41.2], [x + 20, y, 41.2], [x + 20, y + 12, 41.2], [x, y + 12, 41.2]])} fill="#f1f5f9" stroke={p.accent} strokeWidth=".5" />
      <polyline points={points([[x + 3, y + 4, 41.3], [x + 16, y + 4, 41.3]])} stroke={p.accent} strokeWidth=".8" />
    </g>)}
  </g>
}

const buildOfficeLoop: SceneTimelineBuilder = (timeline, root) => {
  const a = root.querySelector<SVGGElement>('[data-office-bubbles="a"]')
  const b = root.querySelector<SVGGElement>('[data-office-bubbles="b"]')
  const strokes = Array.from(root.querySelectorAll<SVGPolylineElement>('[data-office-board-stroke]'))
  const pen = root.querySelector<SVGGElement>('[data-office-marker]')
  const heads = Array.from(root.querySelectorAll<SVGGElement>('[data-sv-worker-head]'))
  if (!a || !b || !pen || !strokes.length) return
  const fade = (target: SVGElement | SVGElement[], from: number, to: number, duration: number, at: number) => {
    timeline.fromTo(target, { opacity: from }, { opacity: to, duration, ease: 'sine.inOut', immediateRender: false }, at)
  }
  // Alternating discussion groups; static JSX remains informative before activation.
  fade(a, 0.85, 1, 0.35, 0)
  fade(b, 0.25, 0, 0.35, 0)
  fade(strokes, 0.85, 0, 0.45, 0.25)
  fade(a, 1, 0, 0.45, 1.55)
  fade(b, 0, 1, 0.4, 2)
  fade(b, 1, 0, 0.45, 3.55)
  strokes.forEach((stroke, index) => fade(stroke, 0, 0.85, 0.5, 4 + index * 0.45))
  timeline
    .fromTo(pen, { rotation: 0 }, { rotation: -8, transformOrigin: '0% 100%', duration: 0.45, ease: 'sine.inOut', immediateRender: false }, 4)
    .fromTo(pen, { rotation: -8 }, { rotation: 8, duration: 0.55, ease: 'sine.inOut', immediateRender: false }, 4.45)
    .fromTo(pen, { rotation: 8 }, { rotation: 0, duration: 0.6, ease: 'sine.inOut', immediateRender: false }, 5)
  fade(b, 0, 0.9, 0.35, 6)
  // D02: neutral head groups only, no animated body or pre-existing tired transform.
  if (heads.length) {
    timeline
      .fromTo(heads, { rotation: 0, x: 0 }, { rotation: -5, x: -1, transformOrigin: '50% 92%', duration: 0.35, ease: 'sine.inOut', immediateRender: false }, 6.15)
      .fromTo(heads, { rotation: -5, x: -1 }, { rotation: 5, x: 1, duration: 0.45, ease: 'sine.inOut', immediateRender: false }, 6.5)
      .fromTo(heads, { rotation: 5, x: 1 }, { rotation: -4, x: -1, duration: 0.4, ease: 'sine.inOut', immediateRender: false }, 6.95)
      .fromTo(heads, { rotation: -4, x: -1 }, { rotation: 0, x: 0, duration: 0.45, ease: 'sine.inOut', immediateRender: false }, 7.35)
  }
  fade(b, 0.9, 0.25, 0.8, 8)
  fade(a, 0, 0.85, 0.8, 8.5)
  fade(a, 0.85, 0.85, 0.7, 9.3) // calm hold; exact 10s period
}

export default function OfficeTeamScene() {
  const root = useRef<SVGGElement>(null)
  useSceneMotion(root, buildOfficeLoop, 'loop', buildSceneCameraEntry)
  return (
    <SceneCanvas className="office-team-scene">
      <g ref={root}>
        <rect width="1600" height="900" fill="#36455e" />
        <g data-scene-camera="" data-decorative-motion="">
          <path d="M0 0H1600V240L800 340L0 240Z" fill="#7895ae" opacity=".22" />
          <g transform={placement(ROOM)}>
            <Office variant="office" chairs={false} />
            <g fill="none" stroke="#36455e" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" data-decorative-motion="">
              {boardStrokes.map((stroke, index) => <polyline key={index} points={stroke} opacity=".85" data-office-board-stroke="" />)}
            </g>
            <Worker x={presenterX} y={presenterY} scale={presenter.scale} pose="happy" clothing="#7895ae" animated={false} />
            <g transform={placement(marker)}><g data-office-marker="" data-decorative-motion=""><path d="M0 0L5 -7" stroke="#172b45" strokeWidth="2.4" strokeLinecap="round" /><path d="M5 -7L6 -8.5" stroke="#e3a65e" strokeWidth="1.1" /></g></g>
            <Participant index={0} />
            <ConferenceTable />
            <Participant index={1} /><Participant index={2} /><Participant index={3} />
            <g data-office-bubbles="a" data-decorative-motion="" opacity=".85">
              <ParticipantBubble index={0} kind="dots" /><ParticipantBubble index={2} kind="dots" />
            </g>
            <g data-office-bubbles="b" data-decorative-motion="" opacity=".25">
              <ParticipantBubble index={1} kind="question" /><ParticipantBubble index={3} kind="idea" />
            </g>
          </g>
        </g>
      </g>
    </SceneCanvas>
  )
}
