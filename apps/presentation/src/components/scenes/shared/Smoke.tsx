// file-path: apps/presentation/src/components/scenes/shared/Smoke.tsx
import type { ArtworkPlacement } from '../../../types/sceneVisual.types'
import { placement } from './sceneGeometry'
type Props = ArtworkPlacement & { color?: string; animated?: boolean }
export default function Smoke({ color = '#b9bec4', animated = true, ...position }: Props) {
  return <g transform={placement(position)} data-sv-asset="smoke" fill={color}>
    <g className={animated ? 'sv-motion sv-smoke' : undefined} data-decorative-motion="">
      <ellipse cx="0" cy="-12" rx="12" ry="8" opacity=".52" />
      <ellipse cx="-9" cy="-29" rx="17" ry="11" opacity=".34" />
      <ellipse cx="-23" cy="-46" rx="21" ry="13" opacity=".2" />
    </g>
  </g>
}
