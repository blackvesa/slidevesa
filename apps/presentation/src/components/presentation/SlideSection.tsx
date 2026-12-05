import type { ReactNode } from 'react'
import type { ContentStepData } from '../../types/content.types'
import SceneOverlay from './SceneOverlay'
import SlideContent from '../content/SlideContent'

interface Props {
  id: string
  title: string
  steps: readonly ContentStepData[]
  background?: ReactNode
  effects?: ReactNode
}

export default function SlideSection({ id, title, steps, background, effects }: Props) {
  return (
    <section className={`scene-stage ${id}`} data-scene-stage data-has-content={steps.length > 0 ? 'true' : 'false'} aria-labelledby={`${id}-title`}>
      <div className="scene-background" aria-hidden="true">{background}</div>
      <div className="scene-effects" aria-hidden="true">{effects ?? <span className="scene-orbit" data-decorative-motion />}</div>
      <SceneOverlay />
      <div className="scene-inner" data-scene-inner>
        <h1 id={`${id}-title`} tabIndex={-1}>{title}</h1>
        {steps.length > 0 && <SlideContent steps={steps} />}
      </div>
    </section>
  )
}
