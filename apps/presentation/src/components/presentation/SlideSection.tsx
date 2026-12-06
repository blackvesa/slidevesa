// file-path: apps/presentation/src/components/presentation/SlideSection.tsx
import type { ReactNode } from 'react'
import type { ContentStepData } from '../../types/content.types'
import SceneOverlay from './SceneOverlay'
import SlideContent from '../content/SlideContent'
import '../../styles/transitions.css'

interface Props {
  id: string
  title: string
  steps: readonly ContentStepData[]
  background?: ReactNode
  effects?: ReactNode
}

export default function SlideSection({ id, title, steps, background, effects }: Props) {
  const contentSlide = id !== 'slide6'
  return (
    <section className={`scene-stage ${id}`} data-scene-stage data-has-content={steps.length > 0 ? 'true' : 'false'} aria-labelledby={`${id}-title`}>
      <div className="scene-visual" data-scene-visual>
        <div className="scene-surface" data-scene-surface>
          <div className="scene-background" aria-hidden="true">{background}</div>
          <div className="scene-effects" aria-hidden="true">{effects ?? <span className="scene-orbit" data-decorative-motion />}</div>
          <SceneOverlay />
          <div className="scene-inner" data-scene-inner>
            <h1 id={`${id}-title`} tabIndex={-1} className={contentSlide ? 'scene-title--semantic' : undefined}>{title}</h1>
            {steps.length > 0 && <SlideContent steps={steps} />}
          </div>
        </div>
      </div>
    </section>
  )
}
