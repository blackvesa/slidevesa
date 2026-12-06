// file-path: apps/presentation/src/components/presentation/GalleryPassage.tsx
import { SLIDES } from '../../config/slides.config'
import '../../styles/transitions.css'

type Props = { from: number; to: number }

/** Only layout distance and a readable decorative failure fallback. Never pinned. */
export default function GalleryPassage({ from, to }: Props) {
  return (
    <div className="gallery-passage" data-gallery-from={from} data-gallery-to={to} aria-hidden="true">
      <div className="gallery-passage__fallback">
        <span>PERMITTAPORTAL · GALLERY</span>
        <strong>{String(from).padStart(2, '0')} — {String(to).padStart(2, '0')}</strong>
        <span>{SLIDES[to - 1]?.title}</span>
      </div>
    </div>
  )
}
