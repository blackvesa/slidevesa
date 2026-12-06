// file-path: apps/presentation/src/components/scenes/shared/SpeechBubble.tsx
import type { ArtworkPlacement } from '../../../types/sceneVisual.types'
import { placement } from './sceneGeometry'

type Props = ArtworkPlacement & {
  kind?: 'dots' | 'code' | 'question' | 'idea' | 'status' | 'warning' | 'error'
}

/** Decorative symbols only; visibility and animation belong to the caller. */
export default function SpeechBubble({ kind = 'dots', ...position }: Props) {
  return (
    <g transform={placement(position)} data-sv-asset="speech-bubble">
      <path d="M-15 -28H15Q22 -28 22 -21V-11Q22 -4 15 -4H4L0 3L-6 -4H-15Q-22 -4 -22 -11V-21Q-22 -28 -15 -28Z"
        fill="#f1f8f7" stroke="#274566" strokeWidth="1.4" strokeLinejoin="round" />
      <g fill="none" stroke="#274566" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {kind === 'dots' && <g fill="#274566" stroke="none">{[-8, 0, 8].map(x => <circle key={x} cx={x} cy="-16" r="2.2" />)}</g>}
        {kind === 'code' && <path d="M-7 -21L-12 -16L-7 -11M7 -21L12 -16L7 -11M2 -23L-2 -9" />}
        {kind === 'question' && <><path d="M-4 -20Q-4 -24 1 -24Q7 -24 6 -19Q5 -17 1 -15V-13" /><circle cy="-9" r="1" fill="#274566" stroke="none" /></>}
        {kind === 'idea' && <><path d="M-4 -14Q-9 -19 -4 -23Q0 -26 4 -23Q9 -19 4 -14L3 -12H-3Z" fill="#f1c66b" /><path d="M-2 -9H2" /></>}
        {kind === 'status' && <path d="M-9 -16L-3 -10L10 -23" stroke="#176b75" strokeWidth="2.8" />}
        {kind === 'warning' && <><path d="M0 -25L12 -8H-12Z" fill="#f1c66b" stroke="#875024" /><path d="M0 -20V-15" stroke="#875024" /><circle cy="-11.5" r="1.2" fill="#875024" stroke="none" /></>}
        {kind === 'error' && <path d="M-7 -23L7 -9M7 -23L-7 -9" stroke="#b7474b" strokeWidth="3" />}
      </g>
    </g>
  )
}
