import { House } from 'lucide-react'
import './errorpage.css'

interface ErrorPageProps {
  pathname: string
  onHome: () => void
}

export default function ErrorPage({ pathname, onHome }: ErrorPageProps) {
  return (
    <main className="errorpage" data-static-view="not-found" lang="en" aria-labelledby="errorpage-title">
      <section className="errorpage__panel">
        <p className="errorpage__eyebrow">SLIDEVESA / ERROR</p>
        <h1 id="errorpage-title" tabIndex={-1} className="errorpage__title">404 <span>Page not found</span></h1>
        <p className="errorpage__description">The requested presentation page does not exist.</p>
        <p className="errorpage__path">Requested path: <code>{pathname}</code></p>
        <button className="errorpage__home" type="button" onClick={onHome}>
          <House size={20} aria-hidden="true" /> Back to homepage
        </button>
      </section>
    </main>
  )
}
