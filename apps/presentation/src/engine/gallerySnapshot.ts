// file-path: apps/presentation/src/engine/gallerySnapshot.ts
import type { TransitionSceneRef } from '../types/transition.types'

type StyledElement = HTMLElement | SVGElement
const styled = (node: Element): node is StyledElement => node instanceof HTMLElement || node instanceof SVGElement
let serial = 0

/** Clone only the presentation surface, not a GSAP stage, pin spacer, React tree,
 * anchor or toolbar. CSS animation poses are sampled; image pixels are copied
 * into canvases so the existing root asset observer cannot refresh on proxies.
 * No asynchronous screenshot, no external fetch, no live timeline or events. */
export function createGallerySnapshot(scene: TransitionSceneRef, edge: 'first' | 'last'): HTMLElement {
  const surface = scene.surface
  if (!surface) throw new Error('Missing presentation surface.')
  // These aren't used by the current slides; fail closed for future unsupported content.
  if (surface.querySelector('video, audio, iframe, object, embed, script, svg image, canvas, input, textarea, select')) {
    throw new Error('Unsupported dynamic media in slide snapshot.')
  }
  const clone = surface.cloneNode(true) as HTMLElement
  const originals = [surface, ...Array.from(surface.querySelectorAll('*'))]
  const copies = [clone, ...Array.from(clone.querySelectorAll('*'))]
  const animated = new Set<Element>()
  for (const animation of surface.getAnimations({ subtree: true })) {
    if (animation.effect instanceof KeyframeEffect && animation.effect.target instanceof Element) animated.add(animation.effect.target)
  }
  const prefix = `sv-gallery-${++serial}-`
  const ids = new Map<string, string>()
  copies.forEach((node, index) => {
    const id = node.getAttribute('id')
    if (id) { const replacement = `${prefix}${index}`; ids.set(id, replacement); node.id = replacement }
  })
  const replaceUrls = (value: string) => value.replace(/url\(\s*(['"]?)#([^)'"\s]+)\1\s*\)/g,
    (match: string, _quote: string, id: string) => ids.has(id) ? `url(#${ids.get(id)})` : match)
  const cards = Array.from(clone.querySelectorAll<HTMLElement>('[data-content-step]'))
  const visibleCard = cards[edge === 'first' ? 0 : cards.length - 1]
  for (let index = 0; index < copies.length; index++) {
    const source = originals[index]
    const node = copies[index]
    // A frozen clone keeps GSAP's existing inline SVG transforms. CSS animations
    // need their current computed transform/opacity captured before disabling them.
    if (styled(node) && animated.has(source)) {
      const style = getComputedStyle(source)
      for (const name of ['transform', 'transform-origin', 'transform-box', 'opacity', 'visibility']) {
        node.style.setProperty(name, style.getPropertyValue(name))
      }
    }
    for (const attr of Array.from(node.attributes)) {
      const name = attr.name
      if (/^(on|data-scene-|data-step-|data-scroll-|data-transition-)/i.test(name) ||
          ['data-content-step', 'data-slide-index', 'data-sv-motion', 'tabindex', 'autofocus', 'contenteditable', 'name'].includes(name)) {
        node.removeAttribute(name)
        continue
      }
      if (name === 'id') continue
      let value = replaceUrls(attr.value)
      if ((name === 'href' || name === 'xlink:href') && value.startsWith('#')) value = ids.has(value.slice(1)) ? `#${ids.get(value.slice(1))}` : value
      if (['aria-labelledby', 'aria-describedby', 'aria-controls', 'for'].includes(name)) {
        value = value.split(/\s+/).map(id => ids.get(id) ?? id).join(' ')
      }
      if (value !== attr.value) node.setAttributeNS(attr.namespaceURI, name, value)
    }
    if (source instanceof HTMLImageElement && node instanceof HTMLImageElement) {
      const visible = !cards.some(card => card !== visibleCard && card.contains(node))
      const canvas = document.createElement('canvas')
      const style = getComputedStyle(source)
      if (visible) {
        if (!source.complete || !source.naturalWidth || !source.naturalHeight) throw new Error('Slide image is not ready.')
        // Only the visible card needs pixels. Bound each texture to 2048px,
        // preserving its aspect ratio and the computed object-fit/position.
        const scale = Math.min(1, 2048 / Math.max(source.naturalWidth, source.naturalHeight))
        canvas.width = Math.max(1, Math.round(source.naturalWidth * scale))
        canvas.height = Math.max(1, Math.round(source.naturalHeight * scale))
        const ctx = canvas.getContext('2d')
        if (!ctx) throw new Error('Canvas snapshot unavailable.')
        ctx.drawImage(source, 0, 0, canvas.width, canvas.height)
      } else {
        // Retain the inactive card's layout, not its image allocation.
        canvas.width = 1
        canvas.height = 1
      }
      canvas.className = node.className
      canvas.style.cssText = node.style.cssText
      for (const name of ['width', 'height', 'display', 'object-fit', 'object-position', 'border-radius', 'box-sizing']) {
        canvas.style.setProperty(name, style.getPropertyValue(name))
      }
      node.replaceWith(canvas)
    }
  }
  cards.forEach((card, index) => {
    const visible = index === (edge === 'first' ? 0 : cards.length - 1)
    card.style.setProperty('visibility', visible ? 'visible' : 'hidden', 'important')
    card.style.setProperty('opacity', visible ? '1' : '0', 'important')
    card.style.setProperty('transform', 'none', 'important')
  })
  // Keep the original slide-specific classes and grid rules, without any live
  // registry classes/attributes. The real stage remains unmodified in flow.
  const wrapper = document.createElement('div')
  wrapper.className = `${scene.stage.className} gallery-proxy-scene`
  wrapper.dataset.hasContent = scene.stage.dataset.hasContent ?? 'false'
  wrapper.inert = true
  wrapper.setAttribute('aria-hidden', 'true')
  const visual = document.createElement('div')
  visual.className = 'scene-visual'
  visual.append(clone)
  wrapper.append(visual)
  return wrapper
}
