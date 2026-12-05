// file-path: apps/presentation/src/components/scenes/shared/Confetti.tsx
import { useId } from 'react'
import type { ArtworkPlacement } from '../../../types/sceneVisual.types'
import { placement } from './sceneGeometry'
const COLORS = ['#f1c66b','#4caa85','#78b9d7','#b5e2cf'] as const
export const CONFETTI_COUNT = 24
// Deterministic spread. No random state or DOM insertion during choreography.
const pieces = Array.from({length: CONFETTI_COUNT}, (_,i) => ({
  x: ((i * 137 + 83) % 1160) - 580, y: ((i * 73 + 31) % 380) - 190,
  angle: (i * 47) % 180, color: COLORS[i % COLORS.length],
  width: 7 + i % 4, height: 12 + i % 6,
}))
type Props = ArtworkPlacement & { visible?: boolean }
export default function Confetti({ visible = false, ...position }: Props) {
  const instance = useId()
  return <g transform={placement(position)} data-sv-asset="confetti" data-sv-instance={instance}>
    {pieces.map((piece,i) => <g key={i} transform={`translate(${piece.x} ${piece.y})`}>
      {/* GSAP targets the inner group only; outer placement remains immutable. */}
      <g data-sv-confetti-piece="" opacity={visible ? 1 : 0}>
        <rect x={-piece.width/2} y={-piece.height/2} width={piece.width} height={piece.height} rx="1.5" fill={piece.color} transform={`rotate(${piece.angle})`} />
      </g>
    </g>)}
  </g>
}
