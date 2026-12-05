// file-path: apps/presentation/src/components/scenes/shared/Nature.tsx
import type { ArtworkPlacement } from '../../../types/sceneVisual.types'
import { placement } from './sceneGeometry'
type Props = ArtworkPlacement & { variant?: 'tree' | 'shrub' | 'grass'; animated?: boolean }
export default function Nature({ variant = 'tree', animated = true, ...position }: Props) {
  return <g transform={placement(position)} data-sv-asset="nature" data-sv-variant={variant}>
    <ellipse cx="3" cy="1" rx={variant === 'tree' ? 20 : 27} ry="7" fill="#176b75" opacity=".2" />
    {variant === 'tree' ? <>
      <path d="M-4 0V-43H4V0Z" fill="#766b59" />
      <g className={animated ? 'sv-motion sv-sway' : undefined} data-decorative-motion="">
        <path d="M0 -100L-29 -60L0 -45L29 -60Z" fill="#b5e2cf" />
        <path d="M0 -100V-45L29 -60Z" fill="#4caa85" />
        <path d="M0 -79L-35 -37L0 -21L35 -37Z" fill="#4caa85" />
        <path d="M0 -79V-21L35 -37Z" fill="#176b75" />
      </g>
    </> : variant === 'shrub' ? <g className={animated ? 'sv-motion sv-sway' : undefined} data-decorative-motion="">
      <path d="M-27 -5L-20 -23L-3 -32L10 -17L22 -24L31 -5L0 7Z" fill="#4caa85" />
      <path d="M-3 -32L10 -17L22 -24L31 -5L0 7Z" fill="#176b75" />
    </g> : <g className={animated ? 'sv-motion sv-sway' : undefined} data-decorative-motion="" fill="#4caa85">
      <path d="M-17 0L-25 -19L-8 -5L-9 -27L0 -6L12 -25L10 -3L25 -15L18 0Z" />
    </g>}
  </g>
}
