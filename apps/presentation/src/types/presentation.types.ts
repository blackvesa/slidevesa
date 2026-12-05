import type { ComponentType } from 'react'

export interface SlideDefinition {
  readonly index: number
  readonly id: string
  readonly path: `/${string}`
  readonly title: string
  readonly Component: ComponentType
}

export type PresentationRoute =
  | { kind: 'home'; path: '/' }
  | { kind: 'slide'; path: string; slide: SlideDefinition }
  | { kind: 'not-found'; path: string }

export type NavigationSource = 'initial' | 'scroll' | 'button' | 'keyboard' | 'history'
export type HistoryAction = 'push' | 'replace' | 'none'
export type SectionMap = ReadonlyMap<number, HTMLElement>

export interface NavigationState {
  route: PresentationRoute
  navigationSource: NavigationSource
  isNavigating: boolean
  isFullscreen: boolean
  reducedMotion: boolean
}

export interface NavigationControls {
  start: () => boolean
  previous: () => boolean
  next: () => boolean
  goHome: () => boolean
  goToSlide: (index: number) => boolean
}
