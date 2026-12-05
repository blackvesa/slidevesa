// file-path: apps/presentation/src/components/scenes/shared/sceneGeometry.ts
import type { ArtworkPlacement, ScenePaletteName } from '../../../types/sceneVisual.types'

export const SCENE_VIEWBOX = '0 0 1600 900'
export const ISO_COS = Math.sqrt(3) / 2
export const ISO_SIN = 0.5
export type Point = readonly [number, number]
export type Vertex = readonly [number, number, number]

export interface ScenePalette {
  dark: string; side: string; top: string; accent: string; light: string; risk?: string
}
export const SCENE_PALETTES = {
  old: { dark: '#353b43', side: '#858b91', top: '#b9bec4', accent: '#555555', light: '#d4d4d4' },
  modern: { dark: '#176b75', side: '#4caa85', top: '#b5e2cf', accent: '#274566', light: '#78b9d7' },
  lab: { dark: '#172b45', side: '#274566', top: '#78b9d7', accent: '#36c9b2', light: '#a8d5e5' },
  office: { dark: '#36455e', side: '#b9a892', top: '#d6c8b6', accent: '#7895ae', light: '#e8e3d9' },
  unexpected: { dark: '#36455e', side: '#b9a892', top: '#d6c8b6', accent: '#e3a65e', light: '#e8e3d9', risk: '#c87d55' },
  celebration: { dark: '#176b75', side: '#4caa85', top: '#b5e2cf', accent: '#f1c66b', light: '#78b9d7' },
} as const satisfies Record<ScenePaletteName, ScenePalette>

// All projection inputs are local artwork units, never viewport coordinates.
export function project(x: number, y: number, z = 0): Point {
  return [(x - y) * ISO_COS, (x + y) * ISO_SIN - z]
}
export function points(vertices: readonly Vertex[]): string {
  return vertices.map(v => project(...v).map(n => Number(n.toFixed(2))).join(',')).join(' ')
}
export function boxFaces(x: number, y: number, z: number, w: number, d: number, h: number) {
  return {
    top: points([[x,y,z+h],[x+w,y,z+h],[x+w,y+d,z+h],[x,y+d,z+h]]),
    left: points([[x,y+d,z+h],[x+w,y+d,z+h],[x+w,y+d,z],[x,y+d,z]]),
    right: points([[x+w,y,z+h],[x+w,y+d,z+h],[x+w,y+d,z],[x+w,y,z]]),
  }
}
export function placement({ x = 0, y = 0, scale = 1 }: ArtworkPlacement): string {
  return `translate(${x} ${y}) scale(${scale})`
}
// Coordinates are stable across Factory variants; apply Factory placement to anchors.
export const FACTORY_ANCHORS = {
  smokeLeft: project(62, 42, 206),
  smokeRight: project(104, 42, 186),
  entrance: project(178, 142, 0),
} as const
// Same floor plan for office, lab and unexpected-office composition.
export const OFFICE_ANCHORS = {
  door: project(180, 0, 0),
  board: project(54, 0, 82),
  deskLeft: project(58, 76),
  deskRight: project(153, 76),
  chairLeft: project(58, 122),
  chairRight: project(153, 122),
  visitorLeft: project(43, 174),
  visitorCenter: project(113, 174),
  visitorRight: project(183, 174),
} as const
