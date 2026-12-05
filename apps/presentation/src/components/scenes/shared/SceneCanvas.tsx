// file-path: apps/presentation/src/components/scenes/shared/SceneCanvas.tsx
import type { ReactNode } from 'react'
import { SCENE_VIEWBOX } from './sceneGeometry'
import './sceneVisuals.css'
interface Props {
  children: ReactNode
  className?: string
  fit?: 'cover' | 'contain'
}
export default function SceneCanvas({ children, className, fit = 'cover' }: Props) {
  return <svg xmlns="http://www.w3.org/2000/svg" viewBox={SCENE_VIEWBOX}
    preserveAspectRatio={fit === 'cover' ? 'xMidYMid slice' : 'xMidYMid meet'}
    className={`sv-canvas${className ? ` ${className}` : ''}`}
    aria-hidden="true" focusable="false" width="1600" height="900">
    {children}
  </svg>
}
