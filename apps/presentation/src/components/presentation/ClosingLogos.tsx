// file-path: apps/presentation/src/components/presentation/ClosingLogos.tsx
import { closingLinks } from '../../content/presentation.content'
import { homepageContent } from '../../content/homepage.content'

// Inline vectors are static and compatible with the existing inert gallery clone.
export default function ClosingLogos() {
  return (
    <div className="closing-logos" role="group" aria-label="Sunum bağlantıları">
      <a className="closing-logos__link" href={closingLinks.permitta.href} target="_blank" rel="noopener noreferrer" aria-label={closingLinks.permitta.label}>
        <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">
          <path d="M14 84V16H54C73 16 85 28 85 46C85 64 72 75 54 75H37V84Z" fill="#e97922" />
          <path d="M37 34H54C62 34 66 38 66 45C66 52 61 56 54 56H37Z" fill="#f8fafc" />
          <circle cx="72" cy="73" r="22" fill="#ff9d42" stroke="#f8fafc" strokeWidth="4" />
          <path d="M61 73L69 81L83 64" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
      <a className="closing-logos__link" href={closingLinks.website.href} target="_blank" rel="noopener noreferrer" aria-label={closingLinks.website.label}>
        <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">
          <g fill="none" stroke="#365b82" strokeWidth="4">
            <circle cx="50" cy="50" r="34" />
            <ellipse cx="50" cy="50" rx="15" ry="34" />
            <path d="M16 50H84M23 32H77M23 68H77" />
          </g>
          <circle cx="76" cy="76" r="17" fill="#365b82" stroke="#f8fafc" strokeWidth="3" />
          <path d="M69 82L82 69M70 69H82V81" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      </a>
      <a className="closing-logos__link" href={closingLinks.vesacons.href} target="_blank" rel="noopener noreferrer" aria-label={closingLinks.vesacons.label}>
        <img src={homepageContent.logo.src} width={200} height={200} alt="" loading="eager" />
      </a>
    </div>
  )
}
