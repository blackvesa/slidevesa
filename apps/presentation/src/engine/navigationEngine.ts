import { SLIDES } from '../config/slides.config'
import type { HistoryAction, PresentationRoute, SectionMap } from '../types/presentation.types'

export const HOME_ROUTE = { kind: 'home', path: '/' } as const

export function resolveRoute(pathname: string): PresentationRoute {
  if (pathname === '/') return HOME_ROUTE
  const candidate = pathname.endsWith('/') ? pathname.slice(0, -1) : pathname
  const slide = SLIDES.find((item) => item.path === candidate)
  return slide ? { kind: 'slide', path: slide.path, slide } : { kind: 'not-found', path: pathname }
}

export function resolveSlide(index: number): PresentationRoute | null {
  const slide = SLIDES.find((item) => item.index === index)
  return slide ? { kind: 'slide', path: slide.path, slide } : null
}

export function sameRoute(a: PresentationRoute, b: PresentationRoute): boolean {
  return a.kind === b.kind && a.path === b.path
}

export function canonicalizeCurrentLocation(route: PresentationRoute): void {
  if (route.kind !== 'slide' || location.pathname === route.path) return
  history.replaceState(history.state, '', route.path + location.search + location.hash)
}

export function writeRoute(route: PresentationRoute, action: HistoryAction): void {
  if (action === 'none' || location.pathname === route.path) return
  if (action === 'push') history.pushState(null, '', route.path)
  else history.replaceState(history.state, '', route.path)
}

export function getRouteTitle(route: PresentationRoute): string {
  if (route.kind === 'home') return 'SlideVesa | PermittaPortal'
  if (route.kind === 'not-found') return '404 - Page not found | SlideVesa'
  return `${route.slide.title} | SlideVesa`
}

// Sprint 3 seam: replace the anchor/active-scene geometry here, not History API.
export function getSectionStart(element: HTMLElement): number {
  const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
  const top = element.getBoundingClientRect().top + window.scrollY
  return Math.max(0, Math.min(top, maxScroll))
}

export function getActiveSlide(sections: SectionMap): number | null {
  const line = window.innerHeight / 2
  let nearest: number | null = null
  let best = Number.POSITIVE_INFINITY
  for (const slide of SLIDES) {
    const element = sections.get(slide.index)
    if (!element?.isConnected) continue
    const { top, bottom } = element.getBoundingClientRect()
    if (top <= line && line < bottom) return slide.index
    const distance = Math.min(Math.abs(top - line), Math.abs(bottom - line))
    if (distance < best) {
      best = distance
      nearest = slide.index
    }
  }
  return nearest
}

export function jumpInstantly(top: number): void {
  window.scrollTo({ top, left: 0, behavior: 'instant' })
}

export function isEditableTarget(target: EventTarget | null): boolean {
  return target instanceof HTMLElement && (
    target.isContentEditable || Boolean(target.closest('input, textarea, select, [role="textbox"]'))
  )
}
