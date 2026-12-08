// file-path: apps/presentation/src/pages/homepage/homepage.tsx
import { useEffect, useId, useRef } from 'react'
import type { FocusEvent, MouseEvent, PointerEvent, RefObject } from 'react'
import { homepageContent } from '../../content/homepage.content'
import { useHomepageMotion } from '../../hooks/useSceneMotion'
import '../../components/scenes/shared/sceneVisuals.css'
import './homepage.css'
import '../../styles/presentation-copy.css'

interface HomepageProps { onStart: () => void }

const STARS = [
  [24, 30, 1.4, .64], [74, 84, 1.1, .45], [116, 21, 1.8, .82],
  [168, 62, 1.2, .55], [218, 38, .9, .65], [270, 109, 1.3, .4],
  [325, 18, 1.5, .75], [372, 83, 1, .52], [425, 48, 1.1, .6],
  [478, 129, 1.2, .36], [525, 29, 1.7, .75], [573, 75, .9, .48],
  [626, 15, 1.1, .58], [680, 113, 1.4, .5], [732, 44, .9, .42],
  [791, 20, 1.6, .72], [842, 91, 1.2, .48], [891, 55, 1.4, .64],
  [945, 24, 1.1, .6], [990, 120, .9, .48], [1035, 70, 1.7, .74],
  [1094, 15, 1.2, .57], [1141, 100, 1.1, .48], [1195, 44, 1.3, .68],
  [1250, 83, 1.7, .66], [1308, 27, .9, .54], [1359, 113, 1.3, .45],
  [1418, 51, 1.5, .77], [1474, 19, 1.1, .58], [1554, 76, 1.6, .72],
  [46, 175, 1.2, .32], [206, 198, 1, .28], [361, 155, 1.3, .31],
  [607, 201, .9, .3], [1014, 184, 1, .32], [1229, 163, 1.2, .34],
  [1492, 199, 1.1, .35], [1574, 151, 1.3, .42],
] as const

function NightSky() {
  const trail = useId()
  return (
    <div className="homepage__sky" aria-hidden="true">
      <svg className="homepage__stars" viewBox="0 0 1600 240" preserveAspectRatio="none" focusable="false">
        {STARS.map(([x, y, radius, opacity]) => <circle key={x} cx={x} cy={y} r={radius} fill="#d8e8ff" opacity={opacity} />)}
        <g fill="none" stroke="#dceaff" strokeWidth="1" opacity=".55">
          <path d="M92 43v10m-5-5h10 M408 24v8m-4-4h8 M1178 72v10m-5-5h10 M1511 105v8m-4-4h8" />
        </g>
      </svg>
      <svg className="homepage__meteor-field" viewBox="0 0 320 180" preserveAspectRatio="xMinYMin meet" focusable="false">
        <defs>
          <linearGradient id={trail} x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#8dbce4" stopOpacity="0" />
            <stop offset=".68" stopColor="#b9d9ff" stopOpacity=".65" />
            <stop offset="1" stopColor="#fff" />
          </linearGradient>
        </defs>
        <g className="homepage__meteor sv-motion" data-decorative-motion>
          <path d="M-68-34 40 20" stroke={`url(#${trail})`} strokeWidth="9" opacity=".12" fill="none" strokeLinecap="round" />
          <path d="M-68-34 40 20" stroke={`url(#${trail})`} strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <circle cx="40" cy="20" r="3" fill="#fff" />
        </g>
      </svg>
    </div>
  )
}

const EYES = [{ x: 83, y: 100 }, { x: 117, y: 100 }] as const
const PUPIL_RX = 4
const PUPIL_RY = 5.5

function InteractiveMoon({ root }: { root: RefObject<HTMLElement | null> }) {
  const svg = useRef<SVGSVGElement>(null)
  const left = useRef<SVGGElement>(null)
  const right = useRef<SVGGElement>(null)
  const light = useId()
  const halo = useId()

  useEffect(() => {
    const home = root.current
    const moon = svg.current
    const leftPupil = left.current
    const rightPupil = right.current
    if (!home || !moon || !leftPupil || !rightPupil) return

    const pupils = [leftPupil, rightPupil]
    let inverse: DOMMatrix | null = null
    let scrollX = 0
    let scrollY = 0
    let last = ['', '']
    let frame: number | null = null
    let point: { x: number; y: number } | null = null

    function center() {
      if (frame !== null) window.cancelAnimationFrame(frame)
      frame = null
      pupils.forEach((pupil) => pupil.removeAttribute('transform'))
      last = ['', '']
    }

    function measure() {
      // Cache SVG-to-document geometry; no layout reads during pointermove.
      const matrix = moon!.getScreenCTM()
      scrollX = window.scrollX
      scrollY = window.scrollY
      inverse = matrix?.inverse() ?? null
      if (inverse && ![inverse.a, inverse.b, inverse.c, inverse.d, inverse.e, inverse.f].every(Number.isFinite)) inverse = null
    }

    function running() {
      return home!.dataset.svMotion === 'running' && home!.dataset.moonCovered !== 'true' && document.visibilityState === 'visible'
    }

    function draw() {
      frame = null
      if (!point || !inverse || !running()) return
      const x = point.x - scrollX
      const y = point.y - scrollY
      const localX = inverse.a * x + inverse.c * y + inverse.e
      const localY = inverse.b * x + inverse.d * y + inverse.f
      EYES.forEach((eye, index) => {
        const dx = localX - eye.x
        const dy = localY - eye.y
        const distance = Math.max(Math.hypot(dx, dy), 30)
        const transform = `translate(${(dx / distance * PUPIL_RX).toFixed(2)} ${(dy / distance * PUPIL_RY).toFixed(2)})`
        if (transform !== last[index]) {
          pupils[index].setAttribute('transform', transform)
          last[index] = transform
        }
      })
    }

    function schedule() {
      if (frame === null && point && inverse && running()) frame = window.requestAnimationFrame(draw)
    }

    function move(event: globalThis.PointerEvent) {
      if (event.pointerType !== 'mouse') return
      point = { x: event.pageX, y: event.pageY }
      schedule()
    }

    function enter(event: globalThis.PointerEvent) {
      if (event.pointerType !== 'mouse') return
      measure()
      move(event)
    }

    function leave() { point = null; center() }
    function sync() {
      if (!running()) { center(); return }
      measure()
      schedule()
    }

    const gate = new MutationObserver(sync)
    gate.observe(home, { attributes: true, attributeFilter: ['data-sv-motion', 'data-moon-covered'] })
    const geometry = new ResizeObserver(() => { measure(); schedule() })
    geometry.observe(home)
    geometry.observe(moon)
    home.addEventListener('pointerenter', enter)
    home.addEventListener('pointermove', move, { passive: true })
    home.addEventListener('pointerleave', leave)
    home.addEventListener('pointercancel', leave)
    window.addEventListener('resize', sync)
    window.addEventListener('blur', leave)
    sync()
    return () => {
      gate.disconnect()
      geometry.disconnect()
      home.removeEventListener('pointerenter', enter)
      home.removeEventListener('pointermove', move)
      home.removeEventListener('pointerleave', leave)
      home.removeEventListener('pointercancel', leave)
      window.removeEventListener('resize', sync)
      window.removeEventListener('blur', leave)
      leave()
    }
  }, [root])

  return (
    <svg ref={svg} className="homepage__moon" viewBox="0 0 200 200" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={light} cx="30%" cy="24%" r="82%">
          <stop stopColor="#fffef5" />
          <stop offset=".66" stopColor="#e0e4e9" />
          <stop offset="1" stopColor="#8c9bae" />
        </radialGradient>
        <radialGradient id={halo}>
          <stop offset=".48" stopColor="#b9d7ff" stopOpacity=".17" />
          <stop offset="1" stopColor="#b9d7ff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="99" fill={`url(#${halo})`} />
      <circle cx="100" cy="100" r="67" fill={`url(#${light})`} />
      <g fill="#8e9db1" opacity=".27">
        <circle cx="70" cy="62" r="12" /><circle cx="121" cy="53" r="7" />
        <circle cx="143" cy="122" r="12" /><circle cx="62" cy="126" r="7" />
        <circle cx="97" cy="45" r="4" /><circle cx="151" cy="82" r="4" /><circle cx="91" cy="153" r="5" />
      </g>
      <g className="homepage__moon-open">
        <g fill="#fff" stroke="#a7b3c0" strokeWidth=".7">
          <ellipse cx="83" cy="100" rx="12" ry="15" /><ellipse cx="117" cy="100" rx="12" ry="15" />
        </g>
        <g ref={left} data-home-pupil><circle cx="83" cy="100" r="6" fill="#263344" /><circle cx="85" cy="97.5" r="1.7" fill="#fff" /></g>
        <g ref={right} data-home-pupil><circle cx="117" cy="100" r="6" fill="#263344" /><circle cx="119" cy="97.5" r="1.7" fill="#fff" /></g>
      </g>
      <g className="homepage__moon-closed" fill="none" stroke="#465364" strokeWidth="2.4" strokeLinecap="round"><path d="M72 101Q83 112 94 101M106 101Q117 112 128 101" /></g>
      <path d="M89 126Q100 135 111 126" fill="none" stroke="#7b899b" strokeWidth="1.8" strokeLinecap="round" />
      {/* Nested groups have their shoulder pivots in the existing 200-unit viewBox. */}
      <g transform="translate(35 119)"><g className="homepage__moon-arm" data-decorative-motion="">
        <path d="M0 0Q-15 9 -17 -7Q-20 -27 -3 -33L37 -22" fill="none" stroke="#83583b" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="48" cy="-19" rx="15" ry="11" fill="#9d6d49" stroke="#754d35" strokeWidth="1.5" />
        <path d="M39 -23L51 -24M40 -18L53 -19" stroke="#c39a75" strokeWidth="1.5" strokeLinecap="round" />
      </g></g>
      <g transform="translate(165 119) scale(-1 1)"><g className="homepage__moon-arm" data-decorative-motion="">
        <path d="M0 0Q-15 9 -17 -7Q-20 -27 -3 -33L37 -22" fill="none" stroke="#83583b" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="48" cy="-19" rx="15" ry="11" fill="#9d6d49" stroke="#754d35" strokeWidth="1.5" />
        <path d="M39 -23L51 -24M40 -18L53 -19" stroke="#c39a75" strokeWidth="1.5" strokeLinecap="round" />
      </g></g>
    </svg>
  )
}

function WaveLayers() {
  const surface = useId()
  return (
    <svg className="homepage__waves" viewBox="0 0 1600 320" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs><linearGradient id={surface} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#fff" /><stop offset="1" stopColor="#eaf1f7" /></linearGradient></defs>
      <path fill="#344b63" d="M0 90C230-12 420 157 690 84S1240-10 1600 74V320H0Z" />
      <g className="homepage__wave homepage__wave--deep sv-motion" data-decorative-motion>
        <path fill="#718da9" d="M-360 129C-115 12 70 190 345 107S815 15 1100 111 1540 14 1960 122V340H-360Z" />
      </g>
      <g className="homepage__wave homepage__wave--mid sv-motion" data-decorative-motion>
        <path fill="#bccdde" d="M-360 166C-120 65 100 225 390 148S860 67 1140 153 1600 71 1960 160V340H-360Z" />
      </g>
      <g className="homepage__wave homepage__wave--front sv-motion" data-decorative-motion>
        <path fill={`url(#${surface})`} d="M-360 198C-90 129 160 247 450 190S900 125 1180 192 1620 130 1960 198V340H-360Z" />
      </g>
    </svg>
  )
}

const SWIPE_THRESHOLD = 12
export default function Homepage({ onStart }: HomepageProps) {
  const root = useRef<HTMLElement>(null)
  const gesture = useRef<{ id: number; x: number; y: number; cancelled: boolean } | null>(null)
  const reaction = useRef({ hovered: false, focused: false })
  useHomepageMotion(root)

  function syncReaction() {
    if (root.current) root.current.dataset.moonCovered = String(reaction.current.hovered || reaction.current.focused)
  }
  useEffect(() => {
    const home = root.current
    function reset() {
      reaction.current = { hovered: false, focused: false }
      if (home) delete home.dataset.moonCovered
    }
    function onVisibility() { if (document.visibilityState !== 'visible') reset() }
    window.addEventListener('blur', reset)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      window.removeEventListener('blur', reset)
      document.removeEventListener('visibilitychange', onVisibility)
      reset()
    }
  }, [])

  function hover(event: PointerEvent<HTMLButtonElement>) {
    if (event.pointerType !== 'mouse' || !window.matchMedia('(any-hover: hover) and (any-pointer: fine)').matches) return
    reaction.current.hovered = true; syncReaction()
  }
  function unhover() { reaction.current.hovered = false; syncReaction() }
  function focus(event: FocusEvent<HTMLButtonElement>) {
    reaction.current.focused = event.currentTarget.matches(':focus-visible'); syncReaction()
  }
  function blur() { reaction.current.focused = false; syncReaction() }

  function startPointer(event: PointerEvent<HTMLButtonElement>) {
    if (event.pointerType === 'mouse') { gesture.current = null; return }
    if (!event.isPrimary) {
      if (gesture.current) gesture.current.cancelled = true
      return
    }
    gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY, cancelled: false }
  }
  function checkPointer(event: PointerEvent<HTMLButtonElement>) {
    const active = gesture.current
    if (active?.id === event.pointerId && Math.hypot(event.clientX - active.x, event.clientY - active.y) > SWIPE_THRESHOLD) active.cancelled = true
  }
  function cancelPointer() {
    if (gesture.current) gesture.current.cancelled = true
    unhover()
  }
  function start(event: MouseEvent<HTMLButtonElement>) {
    const cancelled = gesture.current?.cancelled
    gesture.current = null
    if (event.detail !== 0 && cancelled) return
    onStart()
  }

  return (
    <main ref={root} className="homepage" data-static-view="home" lang="tr" aria-labelledby="homepage-title">
      <section className="homepage__panel">
        <NightSky />
        <InteractiveMoon root={root} />
        <div className="homepage__brand">
          <img className="homepage__logo" src={homepageContent.logo.src} width={200} height={200} alt={homepageContent.logo.alt} />
        </div>
        <div className="homepage__intro">
          <div className="homepage__heading">
            <p className="homepage__eyebrow">{homepageContent.eyebrow}</p>
            <h1 id="homepage-title" tabIndex={-1} className="homepage__title">
              <span className="homepage__title-main">{homepageContent.title}</span>
            </h1>
            <p className="homepage__subtitle">{homepageContent.subtitle}</p>
            <dl className="homepage__metrics">{homepageContent.metrics.map((metric) => <div key={metric.label}>
              <dt>{metric.label}</dt><dd>{metric.value}</dd>
            </div>)}</dl>
            <p className="homepage__date">{homepageContent.date}</p>
            <p className="homepage__author">{homepageContent.author}</p>
          </div>
        </div>
      </section>
      <button className="homepage__start" type="button" onClick={start} onPointerEnter={hover} onPointerLeave={unhover} onFocus={focus} onBlur={blur} onPointerDown={startPointer} onPointerMove={checkPointer} onPointerUp={checkPointer} onPointerCancel={cancelPointer}>
        <WaveLayers />
        <span className="homepage__cta sv-motion" data-decorative-motion="" lang="tr">
          <span>{homepageContent.start}</span>
          <svg className="homepage__arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m5 9 7 7 7-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </span>
      </button>
    </main>
  )
}
