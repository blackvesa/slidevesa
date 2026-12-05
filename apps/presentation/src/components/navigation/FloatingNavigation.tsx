import { ChevronLeft, ChevronRight, House } from 'lucide-react'
import { SLIDE_COUNT } from '../../config/slides.config'
import './FloatingNavigation.css'

interface FloatingNavigationProps {
  activeSlideIndex: number
  onPrevious: () => void
  onNext: () => void
  onHome: () => void
}

export default function FloatingNavigation({ activeSlideIndex, onPrevious, onNext, onHome }: FloatingNavigationProps) {
  return (
    <nav className="floating-navigation" aria-label="Presentation navigation" data-decorative-motion>
      <span className="floating-navigation__counter" aria-label={`Slide ${activeSlideIndex} of ${SLIDE_COUNT}`}>
        {String(activeSlideIndex).padStart(2, '0')} / {String(SLIDE_COUNT).padStart(2, '0')}
      </span>
      <button type="button" aria-label="Previous slide" title="Previous slide" disabled={activeSlideIndex <= 1} onClick={onPrevious}>
        <ChevronLeft size={22} aria-hidden="true" />
      </button>
      <button type="button" aria-label="Back to homepage" title="Back to homepage" onClick={onHome}>
        <House size={21} aria-hidden="true" />
      </button>
      <button type="button" aria-label="Next slide" title="Next slide" disabled={activeSlideIndex >= SLIDE_COUNT} onClick={onNext}>
        <ChevronRight size={22} aria-hidden="true" />
      </button>
    </nav>
  )
}
