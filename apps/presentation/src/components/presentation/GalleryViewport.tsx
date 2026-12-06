// file-path: apps/presentation/src/components/presentation/GalleryViewport.tsx
import GalleryArt from './GalleryArt'
import '../../styles/transitions.css'

/** A single compositor sibling of the original six scene anchors. The bridge
 * owns only the empty proxy hosts, CSS variables and transient data attributes. */
export default function GalleryViewport() {
  return (
    <div className="gallery-view" data-gallery-view aria-hidden="true" inert>
      <div className="gallery-view__perspective">
        <div className="gallery-world">
          <div className="gallery-world__wall" />
          <div className="gallery-world__floor" />
          <div className="gallery-world__ceiling" />
          <div className="gallery-world__wall gallery-world__side gallery-world__side--left" />
          <div className="gallery-world__wall gallery-world__side gallery-world__side--right" />
          {[0, 1].map(slot => (
            <div className={`gallery-exhibit gallery-exhibit--${slot === 0 ? 'from' : 'to'}`} key={slot}>
              <div className="gallery-exhibit__frame">
                <div className="gallery-exhibit__proxy" data-gallery-proxy={slot === 0 ? 'from' : 'to'} />
              </div>
              <div className="gallery-exhibit__label" data-gallery-label={slot === 0 ? 'from' : 'to'} />
              <div className="gallery-exhibit__lights"><i /><i /><i /></div>
              <div className="gallery-exhibit__wash" />
            </div>
          ))}
          <div className="gallery-art-position">
            <div className="gallery-art-position__shadow" />
            {[1, 2, 3, 4, 5].map(pair => <div className="gallery-art-position__piece" data-gallery-art={pair} key={pair}><GalleryArt pair={pair} /></div>)}
          </div>
        </div>
      </div>
    </div>
  )
}
