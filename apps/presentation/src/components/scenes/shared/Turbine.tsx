// file-path: apps/presentation/src/components/scenes/shared/Turbine.tsx
import type { ArtworkPlacement } from '../../../types/sceneVisual.types'
import { placement } from './sceneGeometry'
type Props = ArtworkPlacement & { animated?: boolean }
export default function Turbine({ animated = true, ...position }: Props) {
  return <g transform={placement(position)} data-sv-asset="turbine">
    <ellipse cx="7" cy="0" rx="22" ry="7" fill="#176b75" opacity=".18" />
    <path d="M-9 0L-4 -116H4L9 0Z" fill="#b5e2cf" />
    <path d="M2 -116H4L9 0H4Z" fill="#78b9d7" />
    <g transform="translate(0 -116)">
      <path d="M-3 -6H14L19 -2V5H-3Z" fill="#78b9d7" />
      {/* The animated child has no SVG placement transform. Its local origin is the hub. */}
      <g className={animated ? 'sv-motion sv-rotor' : undefined} data-decorative-motion="">
        <rect x="-60" y="-60" width="120" height="120" fill="transparent" stroke="none" />
        { [0,120,240].map(angle => <path key={angle} transform={`rotate(${angle})`} d="M-3 -4L-7 -19L-3 -55L3 -57L7 -22L4 -4Z" fill="#e8f3f2" stroke="#78b9d7" strokeWidth=".8" />) }
        <circle r="6" fill="#176b75" stroke="#b5e2cf" strokeWidth="2" />
      </g>
    </g>
  </g>
}
