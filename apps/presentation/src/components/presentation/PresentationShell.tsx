// file-path: apps/presentation/src/components/presentation/PresentationShell.tsx
import { Fragment, useCallback, useRef } from 'react'
import { SLIDES } from '../../config/slides.config'
import type { SlideDefinition } from '../../types/presentation.types'
import type { SceneRegistry } from '../../engine/sceneRegistry'
import { useSlideTimeline } from '../../hooks/useSlideTimeline'
import { useSceneActivity } from '../../hooks/useSceneActivity'
import FloatingNavigation from '../navigation/FloatingNavigation'
import SceneMotionProvider from '../scenes/shared/SceneMotionProvider'
import GalleryPassage from './GalleryPassage'
import GalleryViewport from './GalleryViewport'
import './PresentationShell.css'
import '../../styles/presentation.css'

type RegisterSection = (index: number, node: HTMLElement | null) => void

interface SceneProps {
  slide: SlideDefinition
  registerSection: RegisterSection
  active: boolean
}

function Scene({ slide, registerSection, active }: SceneProps) {
  const setRef = useCallback((node: HTMLDivElement | null) => {
    registerSection(slide.index, node)
  }, [registerSection, slide.index])
  const Component = slide.Component
  return (
    <div ref={setRef} id={slide.id} className="presentation-shell__scene" data-slide-index={slide.index} data-scene-active={active ? 'true' : 'false'}>
      <Component />
    </div>
  )
}

interface PresentationShellProps {
  activeSlideIndex: number
  registerSection: RegisterSection
  registry: SceneRegistry
  onGeometryChange: () => void
  isNavigating: boolean
  reducedMotion: boolean
  onPrevious: () => void
  onNext: () => void
  onHome: () => void
}

export default function PresentationShell({ activeSlideIndex, registerSection, registry, onGeometryChange, isNavigating, reducedMotion, onPrevious, onNext, onHome }: PresentationShellProps) {
  const root = useRef<HTMLElement>(null)
  useSlideTimeline(root, registry, onGeometryChange)
  const active = useSceneActivity(activeSlideIndex, isNavigating, reducedMotion)
  return (
    <SceneMotionProvider root={root} activeSlideIndex={activeSlideIndex} isNavigating={isNavigating} reducedMotion={reducedMotion}>
      <main ref={root} className="presentation-shell" aria-label="PermittaPortal presentation" lang="en">
        {SLIDES.map((slide, index) => {
          const next = SLIDES[index + 1]
          return (
            <Fragment key={slide.id}>
              <Scene slide={slide} registerSection={registerSection} active={active === slide.index} />
              {next && <GalleryPassage from={slide.index} to={next.index} />}
            </Fragment>
          )
        })}
        <GalleryViewport />
        <FloatingNavigation activeSlideIndex={activeSlideIndex} onPrevious={onPrevious} onNext={onNext} onHome={onHome} />
      </main>
    </SceneMotionProvider>
  )
}
