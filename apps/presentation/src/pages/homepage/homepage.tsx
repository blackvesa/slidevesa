import './homepage.css'

interface HomepageProps {
  onStart: () => void
}

export default function Homepage({ onStart }: HomepageProps) {
  return (
    <main className="homepage" data-static-view="home" lang="en" aria-labelledby="homepage-title">
      <section className="homepage__panel">
        <p className="homepage__eyebrow">SLIDEVESA / PRESENTATION</p>
        <h1 id="homepage-title" tabIndex={-1} className="homepage__title">SlideVesa</h1>
        <p className="homepage__subtitle">PermittaPortal Presentation</p>
        <button className="homepage__start" type="button" aria-label="Start presentation" onClick={onStart} data-decorative-motion>
          <span aria-hidden="true">V</span>
        </button>
        <p className="homepage__hint">Click to start</p>
      </section>
    </main>
  )
}
