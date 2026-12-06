// file-path: apps/presentation/src/components/scenes/shared/Worker.tsx
import type { ArtworkPlacement, WorkerPose, WorkerPosture } from '../../../types/sceneVisual.types'
import { placement } from './sceneGeometry'
type Props = ArtworkPlacement & {
  pose?: WorkerPose; posture?: WorkerPosture; animated?: boolean
  clothing?: string; skin?: string; hair?: string; grayscale?: boolean
  headTarget?: boolean
  typingTarget?: boolean
}
const armPaths: Record<WorkerPose, readonly [string,string]> = {
  tired: ['M-13 -67L-20 -44L-17 -35','M13 -67L22 -46L22 -37'],
  neutral: ['M-13 -67L-21 -49L-17 -42','M13 -67L24 -49L34 -58'],
  surprised: ['M-13 -67L-26 -83L-24 -95','M13 -67L27 -83L26 -96'],
  happy: ['M-13 -67L-28 -87L-31 -103','M13 -67L28 -87L32 -103'],
}
export default function Worker({ pose = 'neutral', posture = 'standing', animated = false, clothing = '#458da3', skin = '#d8b69b', hair = '#36455e', grayscale = false, headTarget = false, typingTarget = false, ...position }: Props) {
  const shirt = grayscale ? '#858b91' : clothing
  const face = grayscale ? '#b9bec4' : skin
  const dark = grayscale ? '#555555' : hair
  const seated = posture === 'seated'
  const shift = seated ? 15 : 0
  const [leftArm,rightArm] = armPaths[pose]
  return <g transform={placement(position)} data-sv-asset="worker" data-sv-pose={pose}>
    <ellipse cx="3" cy="2" rx="23" ry="7" fill="#101a28" opacity=".19" />
    <g className={animated ? 'sv-motion sv-worker-idle' : undefined} data-decorative-motion="">
      <g stroke={dark} strokeWidth="11" strokeLinecap="round" fill="none">
        <path d={seated ? 'M-8 -25L8 -19L5 -4' : 'M-8 -39L-11 -5'} />
        <path d={seated ? 'M8 -25L24 -19L21 -4' : 'M8 -39L12 -5'} />
      </g>
      <g stroke={dark} strokeWidth="6" strokeLinecap="round"><path d={seated ? 'M5 -3h8M21 -3h8' : 'M-11 -3h-7M12 -3h8'} /></g>
      <g transform={`translate(0 ${shift})`}>
        <path d="M-13 -72L9 -75L17 -66L14 -39L-9 -35L-17 -42L-17 -65Z" fill={shirt} />
        <path d="M9 -75L17 -66L14 -39L7 -38L8 -63Z" fill="#101a28" opacity=".18" />
        <path d={leftArm} stroke={shirt} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <g className={animated && !typingTarget ? 'sv-motion sv-worker-gesture' : undefined} data-decorative-motion="">
          <rect x="-23" y="-107" width="72" height="80" fill="transparent" />
          <path data-sv-worker-typing={typingTarget ? '' : undefined} d={typingTarget ? 'M13 -67L24 -53L36 -62' : rightArm} stroke={shirt} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </g>
        <g transform={pose === 'tired' ? 'rotate(10 0 -75)' : undefined} data-sv-worker-head={headTarget ? '' : undefined}>
          <rect x="-13" y="-105" width="28" height="30" rx="11" fill={face} />
          <path d="M-13 -90Q-18 -109 1 -108Q19 -108 15 -91L4 -96L-8 -94Z" fill={dark} />
          <path d="M10 -99L15 -93V-83L10 -78Z" fill="#101a28" opacity=".13" />
          <circle cx="-3" cy="-89" r="1.3" fill={dark} /><circle cx="7" cy="-89" r="1.3" fill={dark} />
          {pose === 'surprised' ? <circle cx="3" cy="-83" r="2.5" fill={dark} /> : <path d={pose === 'happy' ? 'M-2 -84Q3 -79 8 -84' : pose === 'tired' ? 'M-2 -81Q3 -86 8 -81' : 'M-2 -83H8'} fill="none" stroke={dark} strokeWidth="1.2" strokeLinecap="round" />}
        </g>
      </g>
    </g>
  </g>
}
