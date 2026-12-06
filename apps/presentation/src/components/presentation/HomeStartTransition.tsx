// file-path: apps/presentation/src/components/presentation/HomeStartTransition.tsx
import type { RefObject } from 'react'
import './HomeStartTransition.css'

/** Fixed visual only; the App owns the one finite start handoff. */
export default function HomeStartTransition({ overlayRef }: { overlayRef: RefObject<HTMLDivElement | null> }) {
  return (
    <div ref={overlayRef} className="home-start-transition" aria-hidden="true" hidden>
      <div className="home-start-transition__panel" data-home-wipe-panel="">
        <svg className="home-start-transition__edge" viewBox="0 0 1600 200" preserveAspectRatio="none" focusable="false">
          <path d="M0 62C240 -16 410 122 690 65S1250 4 1600 56V200H0Z" fill="#344b63" />
          <path d="M0 91C225 23 410 156 690 98S1240 32 1600 86V200H0Z" fill="#718da9" />
          <path d="M0 123C230 48 430 182 710 122S1260 62 1600 116V200H0Z" fill="#bccdde" />
          <path d="M0 155C230 82 420 204 690 151S1260 94 1600 148V200H0Z" fill="#eaf1f7" />
        </svg>
        <div className="home-start-transition__fill" />
        <svg className="home-start-transition__edge home-start-transition__edge--trailing" viewBox="0 0 1600 200" preserveAspectRatio="none" focusable="false">
          <path d="M0 62C240 -16 410 122 690 65S1250 4 1600 56V200H0Z" fill="#344b63" />
          <path d="M0 91C225 23 410 156 690 98S1240 32 1600 86V200H0Z" fill="#718da9" />
          <path d="M0 123C230 48 430 182 710 122S1260 62 1600 116V200H0Z" fill="#bccdde" />
          <path d="M0 155C230 82 420 204 690 151S1260 94 1600 148V200H0Z" fill="#eaf1f7" />
        </svg>
      </div>
    </div>
  )
}
