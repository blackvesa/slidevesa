// file-path: apps/presentation/src/types/content.types.ts
export type ContentLayout = 'text-image' | 'image-text' | 'text-only'

export interface ContentStepData {
  readonly id: string
  readonly title?: string
  readonly description?: string
  readonly bullets?: readonly string[]
  readonly image?: string
  readonly imageAlt?: string
  readonly imageCaption?: string
  readonly bulletRoleLabels?: readonly string[]
  readonly layout?: ContentLayout
  readonly scrollWeight?: number
}

export function normalizeWeight(weight?: number): number {
  return typeof weight === 'number' && Number.isFinite(weight) && weight > 0
    ? Math.min(2.5, Math.max(0.5, weight)) : 1
}

export function normalizeSteps(steps: readonly ContentStepData[]): readonly ContentStepData[] {
  const used = new Set<string>()
  return steps.map((step, index) => {
    let id = typeof step.id === 'string' ? step.id.trim() : ''
    if (!id || used.has(id)) {
      id = `fallback-${index + 1}`
      while (used.has(id) || steps.some((item) => typeof item.id === 'string' && item.id.trim() === id)) id += '-'
      if (import.meta.env.DEV) console.warn('SlideVesa: missing or duplicate content ID.', step.id)
    }
    used.add(id)
    if (step.image && step.imageAlt === undefined && import.meta.env.DEV) console.warn('SlideVesa: image alt missing.', id)
    return { ...step, id, imageAlt: step.image ? step.imageAlt ?? 'Content illustration' : undefined, scrollWeight: normalizeWeight(step.scrollWeight) }
  })
}
