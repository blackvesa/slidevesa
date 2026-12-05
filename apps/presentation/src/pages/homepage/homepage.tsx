import { Layers3 } from 'lucide-react'
import './homepage.css'

export default function Homepage() {
  return (
    <main className="homepage">
      <section
        className="homepage__panel"
        aria-labelledby="foundation-title"
      >
        <div className="homepage__icon" aria-hidden="true">
          <Layers3 size={36} strokeWidth={1.5} />
        </div>

        <p className="homepage__eyebrow text-accent">
          SLIDEVESA / FOUNDATION
        </p>

        <h1 id="foundation-title" className="homepage__title">
          SlideVesa
        </h1>

        <p className="homepage__subtitle">
          PermittaPortal Presentation
        </p>

        <div className="homepage__status" role="status">
          <span className="homepage__status-indicator" />
          Foundation initialized
        </div>

        <p className="homepage__description">
          React, TypeScript, Vite, Tailwind CSS and GSAP
        </p>
      </section>
    </main>
  )
}
