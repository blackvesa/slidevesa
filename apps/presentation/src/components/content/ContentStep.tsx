// file-path: apps/presentation/src/components/content/ContentStep.tsx
import { useState } from 'react'
import { normalizeWeight } from '../../types/content.types'
import type { ContentStepData } from '../../types/content.types'

interface Props { step: ContentStepData }

function SampleImage({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
  const [failed, setFailed] = useState(false)
  const placeholder = src === '/assets/placeholders/sample.jpg'
  return (
    <div className="content-step__media">
      {failed ? <div className="content-step__image-fallback" role={alt ? 'img' : undefined} aria-label={alt || undefined}>
        Görsel kullanılamıyor
      </div> : <img src={src} alt={alt} decoding="async" onError={() => setFailed(true)} />}
      {caption && <div className="content-step__image-caption">{placeholder ? 'Planlanan görsel: ' : ''}{caption}</div>}
    </div>
  )
}

function Bullet({ text }: { text: string }) {
  const separator = text.indexOf(' — ')
  return separator > 0
    ? <><strong>{text.slice(0, separator)}</strong>{text.slice(separator)}</>
    : <>{text}</>
}

export default function ContentStep({ step }: Props) {
  const layout = !step.image || step.layout === 'text-only' ? 'text-only' : step.layout ?? 'text-image'
  return (
    <article className={`content-step content-step--${layout}`} data-content-step data-step-id={step.id} data-scroll-weight={normalizeWeight(step.scrollWeight)}>
      <div className="content-step__text">
        {step.title && <h2>{step.title}</h2>}
        {step.description && <p>{step.description}</p>}
        {step.bullets?.length ? <ul>{step.bullets.map((bullet, index) => <li key={`${index}-${bullet}`}>{step.bulletRoleLabels?.[index] && <span className="content-step__role">{step.bulletRoleLabels[index]}</span>}<Bullet text={bullet} /></li>)}</ul> : null}
      </div>
      {layout !== 'text-only' && step.image && <SampleImage key={step.image} src={step.image} alt={step.imageAlt ?? ''} caption={step.imageCaption} />}
    </article>
  )
}
