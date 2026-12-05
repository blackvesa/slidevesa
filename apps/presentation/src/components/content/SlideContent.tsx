import { useMemo } from 'react'
import { normalizeSteps } from '../../types/content.types'
import type { ContentStepData } from '../../types/content.types'
import ContentStep from './ContentStep'

export default function SlideContent({ steps }: { steps: readonly ContentStepData[] }) {
  const data = useMemo(() => normalizeSteps(steps), [steps])
  return <div className="slide-content">{data.map((step) => <ContentStep key={step.id} step={step} />)}</div>
}
