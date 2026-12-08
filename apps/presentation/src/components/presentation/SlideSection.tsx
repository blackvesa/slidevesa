// file-path: apps/presentation/src/components/presentation/SlideSection.tsx
import type { ReactNode } from 'react'
import type { ContentStepData } from '../../types/content.types'
import { closingCopy, productCopy, sceneCopy } from '../../content/presentation.content'
import SceneOverlay from './SceneOverlay'
import SlideContent from '../content/SlideContent'
import '../../styles/transitions.css'
import '../../styles/presentation-copy.css'

interface Props {
  id: keyof typeof sceneCopy
  title: string
  steps: readonly ContentStepData[]
  background?: ReactNode
  effects?: ReactNode
}

export default function SlideSection({ id, title, steps, background, effects }: Props) {
  const contentSlide = id !== 'slide6'
  const tagline = sceneCopy[id].tagline
  return (
    <section className={`scene-stage ${id}`} data-scene-stage data-has-content={steps.length > 0 ? 'true' : 'false'} aria-labelledby={`${id}-title`}>
      <div className="scene-visual" data-scene-visual>
        <div className="scene-surface" data-scene-surface>
          <div className="scene-background" aria-hidden="true">{background}</div>
          <div className="scene-effects" aria-hidden="true">{effects ?? <span className="scene-orbit" data-decorative-motion />}</div>
          <SceneOverlay />
          <div className="scene-inner scene-inner--real-copy" data-scene-inner>
            <header className="scene-copy__header">
              <h1 id={`${id}-title`} tabIndex={-1} className={contentSlide ? 'scene-title--content' : undefined}>{title}</h1>
              {id === 'slide2' && <p className="scene-copy__product"><strong>{productCopy.name} — {productCopy.subtitle}</strong><span>{productCopy.concept}</span></p>}
            </header>
            {steps.length > 0 && <SlideContent steps={steps} />}
            {contentSlide && tagline && <p className="scene-copy__tagline">{tagline}</p>}
            {id === 'slide6' && <div className="closing-copy">
              <p className="closing-copy__brand"><strong>{closingCopy.name}</strong><span>{closingCopy.subtitle}</span></p>
              <div className="closing-copy__roles">{closingCopy.roles.map((role) => <div key={role.title}><strong>{role.title}</strong><span>{role.description}</span></div>)}</div>
              <p className="closing-copy__takeaway">{closingCopy.takeaway}</p>
            </div>}
          </div>
        </div>
      </div>
    </section>
  )
}
