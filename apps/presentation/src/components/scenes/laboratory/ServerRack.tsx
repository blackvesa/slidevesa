// file-path: apps/presentation/src/components/scenes/laboratory/ServerRack.tsx
import type { ArtworkPlacement } from '../../../types/sceneVisual.types'
import { boxFaces, placement, points, SCENE_PALETTES } from '../shared/sceneGeometry'

type Props = ArtworkPlacement & { condition?: 'normal' | 'damaged' }
const p = SCENE_PALETTES.lab
const chassis = boxFaces(-12, -11, 0, 24, 22, 68)
const base = boxFaces(-14, -13, 0, 28, 26, 3)
const bays = [8, 21, 34, 47, 60]
const front = (x1: number, x2: number, z1: number, z2: number) =>
  points([[x1, 11.2, z1], [x2, 11.2, z1], [x2, 11.2, z2], [x1, 11.2, z2]])

export default function ServerRack({ condition = 'normal', ...position }: Props) {
  const damaged = condition === 'damaged'
  return (
    <g transform={placement(position)} data-sv-asset="server-rack" data-condition={condition}>
      <polygon points={base.left} fill={p.dark} /><polygon points={base.right} fill={p.dark} /><polygon points={base.top} fill={p.side} />
      <polygon points={chassis.left} fill={p.side} /><polygon points={chassis.right} fill={p.dark} /><polygon points={chassis.top} fill={p.top} />
      <polygon points={front(-10, 10, 4, 66)} fill="#101a28" stroke={p.top} strokeWidth="0.7" />
      {bays.map((z, index) => (
        <g key={z}>
          <polygon points={front(-9, 9, z - 3, z + 3)} fill={p.side} />
          <polyline points={points([[-7, 11.3, z], [1, 11.3, z]])} stroke={p.light} opacity=".7" strokeWidth=".9" />
          <polygon points={front(4, 7, z - 1, z + 1)} fill={damaged && index > 1 ? '#e3a65e' : p.accent} />
        </g>
      ))}
      <polyline points={points([[12.1, -8, 61], [12.1, 8, 61]])} stroke={p.top} strokeWidth="1" opacity=".45" />
      <polyline points={points([[12.1, -8, 57], [12.1, 8, 57]])} stroke={p.top} strokeWidth="1" opacity=".45" />
      {damaged && <g fill="none" stroke="#e3a65e" strokeWidth="1.6" strokeLinejoin="round">
        <polygon points={front(-9, 9, 31, 37)} fill="#513641" stroke="none" />
        <polyline points={points([[12.2, -7, 45], [12.2, -1, 33], [12.2, -5, 28], [12.2, 5, 15]])} />
        <polyline points={points([[12.2, -1, 33], [12.2, 8, 36]])} />
      </g>}
    </g>
  )
}
