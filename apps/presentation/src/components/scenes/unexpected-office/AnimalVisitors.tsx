// file-path: apps/presentation/src/components/scenes/unexpected-office/AnimalVisitors.tsx
import type { ArtworkPlacement } from '../../../types/sceneVisual.types'
import { placement } from '../shared/sceneGeometry'

type Props = ArtworkPlacement & { kind: 'bear' | 'snake' | 'lion'; motionTargets?: boolean }
const dark = '#36455e'

function Bear({ motionTargets }: { motionTargets: boolean }) {
  return <>
    <g stroke="#77543f" strokeWidth="9" strokeLinecap="round" fill="none"><path d="M-9 -21L7 -15L6 -4M8 -21L24 -15L22 -4" /></g>
    <ellipse cx="2" cy="-32" rx="18" ry="23" fill="#997458" />
    <ellipse cx="3" cy="-29" rx="12" ry="15" fill="#c09c79" />
    {motionTargets ? <>
      <path d="M-13 -39L-22 -31L-14 -24" stroke="#997458" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path data-bear-typing="" d="M13 -39L27 -39L34 -46" stroke="#997458" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </> : <path d="M-13 -39L-22 -31L-14 -24M13 -39L27 -39L34 -42" stroke="#997458" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" fill="none" />}
    <circle cx="-13" cy="-73" r="8" fill="#77543f" /><circle cx="14" cy="-73" r="8" fill="#77543f" />
    <circle cx="-13" cy="-73" r="4" fill="#d2aa86" /><circle cx="14" cy="-73" r="4" fill="#d2aa86" />
    <ellipse cx="1" cy="-58" rx="21" ry="20" fill="#ac896a" />
    <ellipse cx="3" cy="-51" rx="13" ry="9" fill="#dfc3a0" />
    <g fill={dark}><circle cx="-6" cy="-61" r="2.3" /><circle cx="9" cy="-61" r="2.3" /><ellipse cx="3" cy="-54" rx="4.1" ry="2.7" /></g>
    <path d="M-3 -49Q3 -44 9 -49" stroke={dark} strokeWidth="1.4" strokeLinecap="round" fill="none" />
  </>
}

function Snake({ motionTargets }: { motionTargets: boolean }) {
  return <>
    <ellipse cx="5" cy="-18" rx="24" ry="11" fill="#176b75" />
    <path d="M-19 -17Q-30 -32 -8 -31Q22 -31 11 -43Q1 -56 17 -65" fill="none" stroke="#176b75" strokeWidth="17" strokeLinecap="round" />
    <path d="M-19 -17Q-30 -32 -8 -31Q22 -31 11 -43Q1 -56 17 -65" fill="none" stroke="#4caa85" strokeWidth="13" strokeLinecap="round" />
    <path d="M-11 -32L-10 -24M8 -42L16 -44M8 -54L17 -52" stroke="#a6d7ad" strokeWidth="2.3" strokeLinecap="round" />
    <g data-snake-head={motionTargets ? '' : undefined}>
      <ellipse cx="21" cy="-65" rx="17" ry="12" fill="#75bd92" stroke="#176b75" strokeWidth="1.3" />
      <ellipse cx="28" cy="-59" rx="9" ry="4" fill="#b5e2cf" />
      <g fill={dark}><circle cx="17" cy="-69" r="2.3" /><circle cx="29" cy="-68" r="2.3" /><circle cx="33" cy="-63" r=".9" /></g>
      <path d="M22 -59Q29 -56 35 -60" stroke="#176b75" strokeWidth="1.1" fill="none" strokeLinecap="round" />
    </g>
  </>
}

function Lion({ motionTargets }: { motionTargets: boolean }) {
  return <>
    <path d="M-12 -20Q-32 -20 -31 -39Q-30 -47 -36 -51" stroke="#ad7439" strokeWidth="5" strokeLinecap="round" fill="none" /><circle cx="-36" cy="-51" r="5" fill="#8f5935" />
    <g stroke="#c58e45" strokeWidth="9" strokeLinecap="round" fill="none"><path d="M-8 -21L7 -15L6 -4M8 -21L24 -15L22 -4" /></g>
    <ellipse cy="-32" rx="17" ry="23" fill="#d6a451" />
    <path d="M-13 -39L-23 -30L-13 -23M13 -39L27 -38L34 -42" stroke="#d6a451" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    {Array.from({ length: 10 }, (_, index) => {
      const angle = index * Math.PI * 2 / 10
      return <circle key={index} cx={Math.cos(angle) * 16} cy={-58 + Math.sin(angle) * 16} r="11" fill="#ad7439" />
    })}
    <circle cx="-14" cy="-73" r="6.5" fill="#e5b76b" /><circle cx="14" cy="-73" r="6.5" fill="#e5b76b" />
    <ellipse cy="-58" rx="18" ry="19" fill="#e5b76b" />
    <ellipse cx="2" cy="-51" rx="12" ry="9" fill="#f0d6a2" />
    <g fill={dark}><circle cx="-6" cy="-61" r="2.3" /><circle cx="8" cy="-61" r="2.3" /><path d="M-2 -54H6L2 -50Z" /></g>
    <path data-lion-smile={motionTargets ? '' : undefined} d="M-4 -48Q2 -44 8 -48" stroke={dark} strokeWidth="1.3" strokeLinecap="round" fill="none" />
    {motionTargets && <g data-lion-surprise="" opacity="0"><ellipse cx="2" cy="-46" rx="3" ry="3.5" fill={dark} /><path d="M-11 -66L-4 -68M5 -68L12 -66" stroke={dark} strokeWidth="1.5" strokeLinecap="round" /></g>}
  </>
}

/** Friendly seated silhouettes; caller owns all motion. */
export default function AnimalVisitors({ kind, motionTargets = false, ...position }: Props) {
  return <g transform={placement(position)} data-sv-asset="animal-visitor" data-animal={kind}>
    <ellipse cx="5" cy="2" rx="22" ry="5" fill="#101a28" opacity=".17" />
    {kind === 'bear' ? <Bear motionTargets={motionTargets} /> : kind === 'snake' ? <Snake motionTargets={motionTargets} /> : <Lion motionTargets={motionTargets} />}
  </g>
}
