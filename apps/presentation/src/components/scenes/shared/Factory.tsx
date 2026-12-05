// file-path: apps/presentation/src/components/scenes/shared/Factory.tsx
import type { ArtworkPlacement } from '../../../types/sceneVisual.types'
import { boxFaces, placement, points, project, SCENE_PALETTES } from './sceneGeometry'

type Props = ArtworkPlacement & { variant?: 'old' | 'modern' }
const platform = boxFaces(-18, -16, -12, 300, 178, 12)
const body = boxFaces(0, 0, 0, 228, 142, 96)
const annex = boxFaces(228, 40, 0, 34, 102, 56)
const roofs = [0, 76, 152].map(x => ({
  light: points([[x,0,96],[x+38,0,126],[x+38,142,126],[x,142,96]]),
  shade: points([[x+38,0,126],[x+76,0,96],[x+76,142,96],[x+38,142,126]]),
  end: points([[x,142,96],[x+38,142,126],[x+76,142,96]]),
}))
const windows = [12, 43, 74, 105, 136].map(x => points([[x,142,76],[x+20,142,76],[x+20,142,52],[x,142,52]]))
const door = points([[163,142,52],[193,142,52],[193,142,0],[163,142,0]])
const sideWindows = [18, 48, 78].map(y => points([[228,y,74],[228,y+17,74],[228,y+17,53],[228,y,53]]))
const solar = [0,76,152].map(x => points([[x+42,18,123],[x+68,18,102.3],[x+68,106,102.3],[x+42,106,123]]))
const stacks = [{ x: 62, y: 42, h: 206 }, { x: 104, y: 42, h: 186 }].map(({x,y,h}) => {
  const [cx,cy] = project(x,y,h)
  const roofZ = 96 + (38 - Math.abs((x % 76) - 38)) * 30 / 38
  const [,baseY] = project(x,y,roofZ - 3)
  return {cx,cy,height:baseY-cy}
})

export default function Factory({ variant = 'old', ...position }: Props) {
  const p = SCENE_PALETTES[variant]
  return (
    <g transform={placement(position)} data-sv-asset="factory" data-sv-variant={variant}>
      <polygon points={points([[-32,-22,-13],[296,-22,-13],[296,182,-13],[-32,182,-13]])} fill="#101a28" opacity=".18" />
      <polygon points={platform.left} fill={p.dark} />
      <polygon points={platform.right} fill={p.dark} opacity=".85" />
      <polygon points={platform.top} fill={p.side} />
      <polygon points={annex.left} fill={p.side} />
      <polygon points={annex.right} fill={p.dark} />
      <polygon points={annex.top} fill={p.top} />
      <polygon points={body.left} fill={p.side} />
      <polygon points={body.right} fill={p.dark} />
      <polygon points={body.top} fill={p.top} />
      {roofs.map((roof,i) => <g key={i}><polygon points={roof.light} fill={p.top} /><polygon points={roof.shade} fill={p.side} /><polygon points={roof.end} fill={p.side} /></g>)}
      {solar.map((poly,i) => <polygon key={i} points={poly} fill={p.accent} stroke={p.light} strokeWidth="1.2" opacity={variant === 'modern' ? 1 : 0} />)}
      {windows.map((poly,i) => <polygon key={i} points={poly} fill={variant === 'modern' ? p.accent : p.dark} stroke={p.top} strokeWidth="1.4" />)}
      {sideWindows.map((poly,i) => <polygon key={i} points={poly} fill={p.light} opacity={variant === 'modern' ? '.9' : '.4'} />)}
      <polygon points={door} fill={p.accent} stroke={p.top} strokeWidth="1.5" />
      {stacks.map(({cx,cy,height},i) => <g key={i}>
        <path d={`M${cx-11} ${cy}v${height}a11 5 0 0 0 22 0V${cy}Z`} fill={p.side} />
        <path d={`M${cx+3} ${cy}v${height}l8 -3V${cy}Z`} fill={p.dark} opacity=".7" />
        <ellipse cx={cx} cy={cy} rx="11" ry="5" fill={p.top} />
        <ellipse cx={cx} cy={cy} rx="6.5" ry="2.8" fill={p.dark} />
      </g>)}
    </g>
  )
}
