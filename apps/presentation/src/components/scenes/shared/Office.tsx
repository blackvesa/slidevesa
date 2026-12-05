// file-path: apps/presentation/src/components/scenes/shared/Office.tsx
import type { ArtworkPlacement } from '../../../types/sceneVisual.types'
import { boxFaces, placement, points, SCENE_PALETTES, OFFICE_ANCHORS } from './sceneGeometry'
type Props = ArtworkPlacement & { variant?: 'lab' | 'office'; chairs?: boolean }
const floor = boxFaces(0,0,-8,230,200,8)
const wallLeft = points([[0,0,0],[0,200,0],[0,200,112],[0,0,112]])
const wallBack = points([[0,0,0],[230,0,0],[230,0,112],[0,0,112]])
const door = points([[159,0,0],[201,0,0],[201,0,91],[159,0,91]])
const board = points([[19,0,97],[95,0,97],[95,0,57],[19,0,57]])
const chairSeat = boxFaces(-12,-10,19,24,20,4)
const chairBack = boxFaces(-12,6,23,24,4,23)
const chairLegs = [[-9,-7],[6,-7],[-9,5],[6,5]].map(([x,y]) => boxFaces(x,y,0,3,3,19))
const floorLines = [50,100,150].map(y => points([[0,y,0.1],[230,y,0.1]]))
export default function Office({ variant = 'office', chairs = true, ...position }: Props) {
  const p = SCENE_PALETTES[variant]
  return <g transform={placement(position)} data-sv-asset="office" data-sv-variant={variant}>
    <polygon points={floor.left} fill={p.dark} /><polygon points={floor.right} fill={p.dark} /><polygon points={floor.top} fill={p.top} />
    {floorLines.map((line,i) => <polyline key={i} points={line} fill="none" stroke={p.dark} strokeWidth=".8" opacity=".14" />)}
    <polygon points={wallLeft} fill={p.side} />
    <polygon points={wallBack} fill={p.light} />
    <polygon points={door} fill={p.dark} stroke={p.side} strokeWidth="2" />
    <polygon points={points([[164,0,2],[196,0,2],[196,0,85],[164,0,85]])} fill={p.accent} opacity=".5" />
    <polygon points={board} fill="#e8f3f2" stroke={p.dark} strokeWidth="2" />
    {[0,1,2].map(i => <polyline key={i} points={points([[25,0,87-i*8],[80-i*12,0,87-i*8]])} stroke={p.accent} strokeWidth="2" opacity=".65" />)}
    {chairs && [OFFICE_ANCHORS.chairLeft, OFFICE_ANCHORS.chairRight].map(([x,y],i) => <g key={i} transform={`translate(${x} ${y})`}>
      {chairLegs.map((leg,j) => <g key={j}><polygon points={leg.left} fill={p.dark} /><polygon points={leg.right} fill={p.dark} /></g>)}
      <polygon points={chairSeat.left} fill={p.side} /><polygon points={chairSeat.right} fill={p.dark} /><polygon points={chairSeat.top} fill={p.accent} />
      <polygon points={chairBack.left} fill={p.accent} /><polygon points={chairBack.right} fill={p.dark} /><polygon points={chairBack.top} fill={p.top} />
    </g>)}
  </g>
}
