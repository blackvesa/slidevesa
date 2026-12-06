// file-path: apps/presentation/src/components/content/ContentStep.tsx
import { useState } from 'react'
import { normalizeWeight } from '../../types/content.types'
import type { ContentStepData } from '../../types/content.types'

interface Props { step: ContentStepData }

function SampleImage({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className="content-step__media">
      {failed ? <div className="content-step__image-fallback" role={alt ? 'img' : undefined} aria-label={alt || undefined}>
        Image unavailable
      </div> : <img src={src} alt={alt} decoding="async" onError={() => setFailed(true)} />}
    </div>
  )
}

export default function ContentStep({ step }: Props) {
  const layout = !step.image || step.layout === 'text-only' ? 'text-only' : step.layout ?? 'text-image'
  return (
    <article className={`content-step content-step--${layout}`} data-content-step data-step-id={step.id} data-scroll-weight={normalizeWeight(step.scrollWeight)}>
      <div className="content-step__text">
        {step.title && <h2>{step.title}</h2>}
        {step.description && <p>{step.description}</p>}
        {step.bullets?.length ? <ul>{step.bullets.map((bullet, index) => <li key={`${index}-${bullet}`}>{bullet}</li>)}</ul> : null}
      </div>
      {layout !== 'text-only' && step.image && <SampleImage key={step.image} src={step.image} alt={step.imageAlt ?? ''} />}
    </article>
  )
}
