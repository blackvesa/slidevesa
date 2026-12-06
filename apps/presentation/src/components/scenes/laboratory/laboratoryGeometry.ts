// file-path: apps/presentation/src/components/scenes/laboratory/laboratoryGeometry.ts
import { project } from '../shared/sceneGeometry'
import type { ArtworkPlacement } from '../../../types/sceneVisual.types'

// Raw local coordinates are projected exactly once. Both lab variants use this contract.
// The 5-unit canvas adjustment keeps the bottom of the 8-unit floor within 900.
export const LAB_ROOM = { x: 800, y: 340, scale: 2.5 } as const
export function labPlacement(x: number, y: number, z = 0, scale = 1) {
  const [px, py] = project(x, y, z)
  return { x: px, y: py, scale } as const satisfies ArtworkPlacement
}

export const LAB_SEAT_LIFT = 24
function station(id: number, x: number, scale: number) {
  const seat = labPlacement(x, 140)
  return {
    id,
    desk: labPlacement(x, 96),
    seat,
    scale,
    // Seated Worker head top is -108 + 15 in its local coordinate system.
    bubble: { x: seat.x, y: seat.y - LAB_SEAT_LIFT - 93 * scale - 7, scale: 0.78 },
  } as const
}
export const LAB_STATIONS = [station(1, 44, 0.78), station(2, 115, 0.76), station(3, 186, 0.78)] as const
export const LAB_SERVERS = [labPlacement(28, 22), labPlacement(66, 22)] as const
// Clear the rack's right face and reserve a screen-space panic corridor.
export const LAB_ROBOT = labPlacement(132, 22)
export const LAB_ROBOT_BUBBLE = { x: LAB_ROBOT.x, y: LAB_ROBOT.y - 77, scale: 0.78 } as const
