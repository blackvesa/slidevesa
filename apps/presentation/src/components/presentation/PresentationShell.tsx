import { useCallback } from 'react'
import { SLIDES } from '../../config/slides.config'
import type { SlideDefinition } from '../../types/presentation.types'
import FloatingNavigation from '../navigation/FloatingNavigation'
import './PresentationShell.css'

type RegisterSection = (index: number, node: HTMLElement | null) => void

interface SceneProps {
  slide: SlideDefinition
  registerSection: RegisterSection
}

function Scene({ slide, registerSection }: SceneProps) {
  const setRef = useCallback((node: HTMLDivElement | null) => {
    registerSection(slide.index, node)
  }, [registerSection, slide.index])
  const Component = slide.Component
  return (
    <div ref={setRef} id={slide.id} className="presentation-shell__scene" data-slide-index={slide.index}>
      <Component />
    </div>
  )
}

interface PresentationShellProps {
  activeSlideIndex: number
  registerSection: RegisterSection
  onPrevious: () => void
  onNext: () => void
  onHome: () => void
}

export default function PresentationShell({ activeSlideIndex, registerSection, onPrevious, onNext, onHome }: PresentationShellProps) {
  return (
    <main className="presentation-shell" aria-label="PermittaPortal presentation" lang="en">
      {SLIDES.map((slide) => <Scene key={slide.id} slide={slide} registerSection={registerSection} />)}
      <FloatingNavigation activeSlideIndex={activeSlideIndex} onPrevious={onPrevious} onNext={onNext} onHome={onHome} />
    </main>
  )
}
