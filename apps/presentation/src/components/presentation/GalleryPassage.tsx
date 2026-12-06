// file-path: apps/presentation/src/components/presentation/GalleryPassage.tsx
import { useId } from 'react'
import '../../styles/transitions.css'

type Props = { from: number; to: number }
const ACCENTS = ['#a4a9ad', '#6faaa0', '#81b1cf', '#c6a477', '#cf8d78', '#c6ba8e'] as const
const pad = (index: number) => String(index).padStart(2, '0')
const accent = (index: number) => ACCENTS[index - 1] ?? '#9ba9b4'

/** An independent decorative gallery in normal document flow, never a slide or a pin. */
export default function GalleryPassage({ from, to }: Props) {
  const uid = useId()
  const paint = (name: string) => `url(#${uid}-${name})`
  return (
    <div className="gallery-passage" data-gallery-from={from} data-gallery-to={to} aria-hidden="true">
      <svg className="gallery-passage__art" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" focusable="false">
        <defs>
          <linearGradient id={`${uid}-ceiling`} x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#a99c86" /><stop offset=".62" stopColor="#4f5054" /><stop offset="1" stopColor="#303941" />
          </linearGradient>
          <linearGradient id={`${uid}-left`} x1="0" y1="0" x2="1" y2="0">
            <stop stopColor="#77716a" /><stop offset="1" stopColor="#333a43" />
          </linearGradient>
          <linearGradient id={`${uid}-right`} x1="1" y1="0" x2="0" y2="0">
            <stop stopColor="#77716a" /><stop offset="1" stopColor="#333a43" />
          </linearGradient>
          <linearGradient id={`${uid}-floor`} x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#343d45" /><stop offset="1" stopColor="#827b70" />
          </linearGradient>
          <linearGradient id={`${uid}-portal`} x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#122431" /><stop offset="1" stopColor={accent(to)} />
          </linearGradient>
          <radialGradient id={`${uid}-light`}>
            <stop stopColor="#fff3d5" stopOpacity=".37" /><stop offset="1" stopColor="#fff3d5" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`${uid}-vignette`}>
            <stop offset=".55" stopColor="#0a111b" stopOpacity="0" /><stop offset="1" stopColor="#0a111b" stopOpacity=".45" />
          </radialGradient>
        </defs>
        <rect width="1600" height="900" fill="#303941" />
        {/* All geometry is deterministic; architectural lines converge at the far wall. */}
        <path d="M0 0H1600L1030 292H570Z" fill={paint('ceiling')} />
        <path d="M0 0L570 292V608L0 900Z" fill={paint('left')} />
        <path d="M1600 0L1030 292V608L1600 900Z" fill={paint('right')} />
        <path d="M0 900L570 608H1030L1600 900Z" fill={paint('floor')} />
        <rect x="570" y="292" width="460" height="316" fill="#4d4c48" />
        <g fill="none" stroke="#b6a790" strokeWidth="2" opacity=".35">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => <path key={i} d={`M${i * 200} 900L${570 + i * 57.5} 608`} />)}
          {[620, 636, 657, 684, 718, 760, 815, 875].map(y => {
            const spread = (y - 608) * 570 / 292
            return <path key={y} d={`M${570 - spread} ${y}H${1030 + spread}`} />
          })}
          <path d="M0 0L570 292M1600 0L1030 292M0 900L570 608M1600 900L1030 608" strokeWidth="3" />
        </g>
        {/* Recessed architectural ribs and warm, fixed ceiling light strips. */}
        <g fill="none" strokeLinejoin="round">
          {[{ x: 130, y: 66, b: 834 }, { x: 330, y: 169, b: 731 }, { x: 465, y: 238, b: 662 }].map(({ x, y, b }) => (
            <g key={x}>
              <path d={`M${x} ${b}V${y}H${1600 - x}V${b}`} stroke="#1b242e" strokeWidth="13" opacity=".45" />
              <path d={`M${x} ${b}V${y}H${1600 - x}V${b}`} stroke="#baab94" strokeWidth="3" opacity=".55" />
            </g>
          ))}
        </g>
        {[{ y: 70, w: 400, h: 12 }, { y: 160, w: 300, h: 9 }, { y: 232, w: 205, h: 6 }].map(({ y, w, h }) => (
          <g key={y}>
            <ellipse cx="800" cy={y} rx={w * .7} ry={h * 7} fill={paint('light')} />
            <rect x={800 - w / 2} y={y - h / 2} width={w} height={h} rx={h / 2} fill="#fff0cc" />
          </g>
        ))}
        {/* Near and far artworks: flat vector material placed on the perspective walls. */}
        <g strokeLinejoin="round">
          <path d="M48 193L372 333V579L48 719Z" fill="#24292d" stroke="#c0aa84" strokeWidth="12" />
          <path d="M66 217L354 342V568L66 693Z" fill={accent(from)} />
          <path d="M66 570L157 338L244 473L354 396V568L66 693Z" fill="#364d57" opacity=".86" />
          <path d="M66 617L190 463L265 538L354 473V568L66 693Z" fill="#172c39" opacity=".73" />
          <path d="M408 343L526 395V516L408 568Z" fill="#24292d" stroke="#c0aa84" strokeWidth="6" />
          <path d="M420 359L514 401V510L420 552Z" fill="#8c9291" />
          <path d="M432 480L502 425M432 502L502 456M432 522L502 486" stroke="#d7cdb8" strokeWidth="5" opacity=".8" />
          <path d="M1552 193L1228 333V579L1552 719Z" fill="#24292d" stroke="#c0aa84" strokeWidth="12" />
          <path d="M1534 217L1246 342V568L1534 693Z" fill={accent(to)} />
          <path d="M1534 570L1432 347L1349 476L1246 398V568L1534 693Z" fill="#385060" opacity=".83" />
          <path d="M1534 616L1400 472L1318 537L1246 473V568L1534 693Z" fill="#182c3b" opacity=".72" />
          <path d="M1192 343L1074 395V516L1192 568Z" fill="#24292d" stroke="#c0aa84" strokeWidth="6" />
          <path d="M1180 359L1086 401V510L1180 552Z" fill="#929f9f" />
          <path d="M1168 480L1098 425M1168 502L1098 456M1168 522L1098 486" stroke="#e2d6b9" strokeWidth="5" opacity=".8" />
        </g>
        {/* Direction-neutral numbered exhibit plaques; no extra route or interactive control. */}
        <g fill="#f2e6cb" fontFamily="system-ui, sans-serif" fontWeight="600" fontSize="25" letterSpacing="3">
          <text x="403" y="600" transform="rotate(-24 403 600)">{pad(from)}</text>
          <text x="1197" y="600" textAnchor="end" transform="rotate(24 1197 600)">{pad(to)}</text>
        </g>
        {/* The far doorway suggests depth; it is artwork, not a transformed live slide. */}
        <path d="M688 608V354H912V608" fill="#1b232b" stroke="#b5a17f" strokeWidth="12" strokeLinejoin="round" />
        <path d="M708 608V374H892V608Z" fill={paint('portal')} />
        <path d="M708 608L760 550H840L892 608Z" fill="#768486" opacity=".7" />
        <path d="M708 374L760 410V550L708 608M892 374L840 410V550L892 608" fill="none" stroke="#d1cbb6" strokeOpacity=".4" strokeWidth="2" />
        <rect x="755" y="310" width="90" height="28" rx="3" fill="#cbb99a" />
        <text x="800" y="331" fontFamily="system-ui, sans-serif" fontSize="17" fontWeight="700" textAnchor="middle" fill="#30343a" letterSpacing="3">{pad(from)} / {pad(to)}</text>
        <ellipse cx="800" cy="620" rx="210" ry="74" fill={paint('light')} opacity=".45" />
        <rect width="1600" height="900" fill={paint('vignette')} pointerEvents="none" />
      </svg>
    </div>
  )
}
