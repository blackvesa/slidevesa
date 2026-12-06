// file-path: apps/presentation/src/components/scenes/shared/Computer.tsx
import type { ArtworkPlacement } from '../../../types/sceneVisual.types'
import { boxFaces, placement, points, SCENE_PALETTES } from './sceneGeometry'
type Props = ArtworkPlacement & { variant?: 'lab' | 'office'; animated?: boolean; desk?: boolean; screenMode?: 'default' | 'code' | 'error' }
const table = boxFaces(-34,-22,40,68,44,5)
const legs = [[-31,-19],[27,-19],[-31,15],[27,15]].map(([x,y]) => boxFaces(x,y,0,4,4,40))
const stand = boxFaces(-3,-3,45,6,6,9)
const monitor = boxFaces(-19,-5,54,38,3,26)
const screen = points([[-16,-1.9,77],[16,-1.9,77],[16,-1.9,57],[-16,-1.9,57]])
const keyboard = points([[-15,7,45.5],[15,7,45.5],[15,16,45.5],[-15,16,45.5]])
export default function Computer({ variant = 'lab', animated = true, desk = true, screenMode = 'default', ...position }: Props) {
  const p = SCENE_PALETTES[variant]
  return <g transform={placement(position)} data-sv-asset="computer">
    {desk && <g>
      {legs.map((leg,i) => <g key={i}><polygon points={leg.left} fill={p.side} /><polygon points={leg.right} fill={p.dark} /></g>)}
      <polygon points={table.left} fill={p.side} /><polygon points={table.right} fill={p.dark} /><polygon points={table.top} fill={p.top} />
    </g>}
    <g transform={desk ? undefined : 'translate(0 45)'}>
      <polygon points={stand.left} fill={p.dark} /><polygon points={stand.right} fill={p.dark} /><polygon points={stand.top} fill={p.side} />
      <polygon points={monitor.top} fill={p.side} />
      <polygon points={monitor.right} fill={p.dark} />
      <polygon points={monitor.left} fill="#172b45" stroke={p.side} strokeWidth="1.5" />
      {screenMode === 'default' ? <>
        <polygon points={screen} fill="#78b9d7" />
        <g className={animated ? 'sv-motion sv-screen-pulse' : undefined} data-decorative-motion="">
          <polygon points={screen} fill="#36c9b2" opacity=".45" />
          {[0,1,2].map(i => <polygon key={i} points={points([[-12,-1.8,73-i*5],[8-i*4,-1.8,73-i*5],[8-i*4,-1.8,71.5-i*5],[-12,-1.8,71.5-i*5]])} fill="#e8f3f2" opacity=".8" />)}
        </g>
      </> : <>
        <polygon points={screen} fill={screenMode === 'error' ? '#321e2a' : '#102e30'} />
        <g data-sv-screen-rows="" fill={screenMode === 'error' ? '#ff777c' : '#65f0a4'}>
          {[0,1,2,3].map((i) => <g key={i} data-sv-screen-row="">
            <polygon points={points([[-12,-1.8,74-i*4],[-8,-1.8,74-i*4],[-8,-1.8,72.5-i*4],[-12,-1.8,72.5-i*4]])} />
            <polygon points={points([[-5,-1.8,74-i*4],[i%2 ? 6 : 12,-1.8,74-i*4],[i%2 ? 6 : 12,-1.8,72.5-i*4],[-5,-1.8,72.5-i*4]])} />
          </g>)}
        </g>
      </>}
      <polygon points={keyboard} fill={p.dark} stroke={p.light} strokeWidth=".8" />
    </g>
  </g>
}
