// file-path: apps/presentation/src/components/scenes/laboratory/LaboratoryWorld.tsx
import type { ReactNode } from 'react'
import Office from '../shared/Office'
import Computer from '../shared/Computer'
import { boxFaces, placement, points, SCENE_PALETTES } from '../shared/sceneGeometry'
import AIRobot from './AIRobot'
import ServerRack from './ServerRack'
import { LAB_ROOM, LAB_ROBOT, LAB_SEAT_LIFT, LAB_SERVERS, LAB_STATIONS } from './laboratoryGeometry'

type Props = {
  variant: 'normal' | 'damaged'
  occupants: readonly [ReactNode, ReactNode, ReactNode]
  robotPose: 'assist' | 'panic'
  screenPulseStation?: number
  screenModes?: readonly ['default' | 'code' | 'error', 'default' | 'code' | 'error', 'default' | 'code' | 'error']
  children?: ReactNode
}
const p = SCENE_PALETTES.lab
const seat = boxFaces(-12, -10, 37, 24, 20, 4)
const back = boxFaces(-12, 6, 41, 24, 4, 17)
const legs = [[-9, -7], [6, -7], [-9, 5], [6, 5]].map(([x, y]) => boxFaces(x, y, 0, 3, 3, 37))
const footrest = boxFaces(-10, -8, 22, 20, 4, 3)
const screen = points([[-16, -1.9, 77], [16, -1.9, 77], [16, -1.9, 57], [-16, -1.9, 57]])

function LabChair() {
  return <g data-sv-asset="lab-chair">
    {legs.map((leg, index) => <g key={index}><polygon points={leg.left} fill={p.dark} /><polygon points={leg.right} fill={p.side} /></g>)}
    <polygon points={footrest.left} fill={p.dark} /><polygon points={footrest.right} fill={p.side} /><polygon points={footrest.top} fill={p.accent} />
    <polygon points={seat.left} fill={p.side} /><polygon points={seat.right} fill={p.dark} /><polygon points={seat.top} fill={p.accent} />
    <polygon points={back.left} fill={p.side} /><polygon points={back.right} fill={p.dark} /><polygon points={back.top} fill={p.top} />
  </g>
}

function DamagedScreen({ showRows }: { showRows: boolean }) {
  return <g data-sv-asset="screen-damage">
    <polygon points={screen} fill="#202d41" opacity={showRows ? .2 : 1} />
    <g stroke="#e3a65e" fill="none" strokeWidth="1.1" strokeLinejoin="round">
      <polyline points={points([[-13, -1.8, 76], [-2, -1.8, 69], [-5, -1.8, 65], [10, -1.8, 58]])} />
      <polyline points={points([[-2, -1.8, 69], [12, -1.8, 74]])} />
      <polyline points={points([[-5, -1.8, 65], [-14, -1.8, 61]])} />
    </g>
  </g>
}

/** No independent SceneCanvas, provider or timeline. The caller owns all motion. */
export default function LaboratoryWorld({ variant, occupants, robotPose, screenPulseStation, screenModes, children }: Props) {
  const damaged = variant === 'damaged'
  return (
    <>
      <path d="M0 0H1600V200L800 290L0 200Z" fill="#274566" opacity=".45" />
      <path d="M0 900L800 530L1600 900" fill="none" stroke="#78b9d7" strokeWidth="2" opacity=".12" />
      <g data-lab-world={variant} transform={placement(LAB_ROOM)}>
        <Office variant="lab" chairs={false} />
        {LAB_SERVERS.map((position, index) => <ServerRack key={index} {...position} condition={damaged && index === 1 ? 'damaged' : 'normal'} />)}
        <g transform={placement(LAB_ROBOT)}>
          <g data-lab-robot-motion="" data-decorative-motion=""><AIRobot pose={robotPose} /></g>
        </g>
        {LAB_STATIONS.map((station, index) => (
          <g key={station.id} data-lab-station={station.id}>
            <g transform={placement(station.desk)}>
              <Computer variant="lab" animated={!damaged && screenPulseStation === station.id} screenMode={screenModes?.[index]} />
              {damaged && index !== 1 && <DamagedScreen showRows={screenModes?.[index] === 'error'} />}
            </g>
            <g transform={placement(station.seat)}>
              <LabChair />
              <g transform={`translate(0 ${-LAB_SEAT_LIFT})`}>
                {occupants[index]}
              </g>
            </g>
          </g>
        ))}
        {children}
      </g>
    </>
  )
}
