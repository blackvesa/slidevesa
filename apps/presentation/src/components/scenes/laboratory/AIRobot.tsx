// file-path: apps/presentation/src/components/scenes/laboratory/AIRobot.tsx
import type { ArtworkPlacement } from '../../../types/sceneVisual.types'
import { placement } from '../shared/sceneGeometry'

type Props = ArtworkPlacement & { pose?: 'assist' | 'panic' }

/** Same shell, proportions and palette for both worlds; only arms and face change. */
export default function AIRobot({ pose = 'assist', ...position }: Props) {
  const panic = pose === 'panic'
  const left = panic ? 'M-12 -38L-19 -51L-17 -65' : 'M-12 -38L-25 -46L-40 -56'
  const right = panic ? 'M12 -38L19 -51L17 -65' : 'M12 -38L18 -25L13 -18'
  return (
    <g transform={placement(position)} data-sv-asset="ai-robot" data-robot-pose={pose}>
      <ellipse cy="2" rx="16" ry="4.5" fill="#101a28" opacity=".24" />
      <g stroke="#274566" strokeWidth="6" strokeLinecap="round"><path d="M-6 -17L-7 -4M6 -17L7 -4" /></g>
      <g fill="#172b45"><rect x="-12" y="-6" width="11" height="6" rx="2" /><rect x="1" y="-6" width="11" height="6" rx="2" /></g>
      <g strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d={left} stroke="#274566" strokeWidth="8" /><path d={left} stroke="#78b9d7" strokeWidth="5" />
        <path d={right} stroke="#274566" strokeWidth="8" /><path d={right} stroke="#78b9d7" strokeWidth="5" />
      </g>
      <g fill="#a8d5e5" stroke="#274566" strokeWidth="1">
        <circle cx={panic ? -17 : -40} cy={panic ? -65 : -56} r="3.5" />
        <circle cx={panic ? 17 : 13} cy={panic ? -65 : -18} r="3.5" />
      </g>
      <rect x="-13" y="-43" width="26" height="27" rx="5" fill="#36c9b2" stroke="#274566" strokeWidth="1.6" />
      <path d="M7 -42H10Q13 -41 13 -37V-21Q13 -17 9 -16H7Z" fill="#176b75" opacity=".65" />
      <rect x="-7" y="-35" width="14" height="8" rx="2" fill="#172b45" />
      <path d="M-4 -31H4" stroke={panic ? '#e3a65e' : '#a8d5e5'} strokeWidth="1.6" strokeLinecap="round" />
      <rect x="-4" y="-49" width="8" height="7" fill="#274566" />
      <rect x="-15" y="-69" width="30" height="22" rx="6" fill="#a8d5e5" stroke="#274566" strokeWidth="1.6" />
      <rect x="-12" y="-65" width="24" height="14" rx="4" fill="#172b45" />
      <g fill={panic ? '#e3a65e' : '#36c9b2'}><circle cx="-5" cy="-59" r="2.4" /><circle cx="5" cy="-59" r="2.4" /></g>
      {panic ? <ellipse cy="-54" rx="2.3" ry="1.8" fill="#e3a65e" /> : <path d="M-3 -55Q0 -52 3 -55" fill="none" stroke="#36c9b2" strokeWidth="1.2" strokeLinecap="round" />}
      <path d="M0 -69V-73" stroke="#274566" strokeWidth="1.5" /><circle cy="-74" r="2" fill="#36c9b2" />
    </g>
  )
}
