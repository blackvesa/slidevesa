// file-path: apps/presentation/src/components/presentation/GalleryArt.tsx
import { useId } from 'react'

type Props = { pair: number }

/** Original vector exhibits: one shared classical plinth and five curated pieces.
 * Unique SVG ids survive React StrictMode and multiple mounted presentations. */
export default function GalleryArt({ pair }: Props) {
  const id = useId()
  const fill = (name: string) => `url(#${id}-${name})`
  return (
    <svg viewBox="0 0 260 480" preserveAspectRatio="xMidYMax meet" focusable="false" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-stone`} x1="0" x2="1" y1="0" y2="0">
          <stop stopColor="#a8a8a1" /><stop offset=".22" stopColor="#e4e1d7" /><stop offset=".48" stopColor="#fffdf5" /><stop offset=".73" stopColor="#d9d5ca" /><stop offset="1" stopColor="#989993" />
        </linearGradient>
        <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="1" y2=".35">
          <stop stopColor="#6b4211" /><stop offset=".19" stopColor="#bd8b32" /><stop offset=".43" stopColor="#ffe7a0" /><stop offset=".59" stopColor="#d1a34b" /><stop offset=".78" stopColor="#9a6820" /><stop offset="1" stopColor="#6c4716" />
        </linearGradient>
        <linearGradient id={`${id}-gold-light`} x1="0" y1="0" x2=".8" y2="1">
          <stop stopColor="#fff4c1" /><stop offset=".34" stopColor="#e9c66b" /><stop offset="1" stopColor="#ad7424" />
        </linearGradient>
        <linearGradient id={`${id}-cloth`} x1="0" x2="1" y1="0" y2=".1">
          <stop stopColor="#591019" /><stop offset=".20" stopColor="#c03b45" /><stop offset=".34" stopColor="#80151f" /><stop offset=".48" stopColor="#d24c55" /><stop offset=".68" stopColor="#9a222e" /><stop offset=".86" stopColor="#6d101b" /><stop offset="1" stopColor="#a52430" />
        </linearGradient>
        <linearGradient id={`${id}-bronze`} x1="0" x2="1" y1="0" y2=".4">
          <stop stopColor="#232923" /><stop offset=".4" stopColor="#8d8c6b" /><stop offset=".6" stopColor="#515544" /><stop offset="1" stopColor="#292b26" />
        </linearGradient>
        <linearGradient id={`${id}-ceramic`} x1="0" x2="1" y1="0" y2="0">
          <stop stopColor="#2b5869" /><stop offset=".25" stopColor="#c4dde0" /><stop offset=".45" stopColor="#edf7f2" /><stop offset=".72" stopColor="#78a0ad" /><stop offset="1" stopColor="#294c61" />
        </linearGradient>
      </defs>
      {/* A fluted Roman column fragment with a stepped circular base and top. */}
      <g>
        <ellipse cx="130" cy="464" rx="101" ry="12" fill="#68665d" opacity=".14" />
        <path d="M35 439Q130 421 225 439V455Q130 477 35 455Z" fill={fill('stone')} stroke="#b5b4ab" />
        <ellipse cx="130" cy="439" rx="95" ry="16" fill="#e4e1d7" stroke="#bab9b0" />
        <path d="M48 422Q130 409 212 422V439Q130 457 48 439Z" fill={fill('stone')} stroke="#bebbb2" />
        <path d="M66 252Q130 233 194 252V421Q130 441 66 421Z" fill={fill('stone')} stroke="#b2afa7" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => {
          const x = 72 + i * 14.5
          const bend = 13 * (1 - Math.pow((x - 130) / 64, 2))
          return <g key={i}><path d={`M${x} ${257 + bend}V${416 + bend}`} stroke="#aaa79d" strokeWidth="5" strokeLinecap="round" opacity=".68" /><path d={`M${x + 3} ${257 + bend}V${415 + bend}`} stroke="#f9f7ef" strokeWidth="2" strokeLinecap="round" /></g>
        })}
        <path d="M59 238Q130 223 201 238V254Q130 276 59 254Z" fill={fill('stone')} stroke="#b2afa7" />
        <path d="M46 222Q130 207 214 222V239Q130 261 46 239Z" fill={fill('stone')} stroke="#b2afa7" />
        <ellipse cx="130" cy="222" rx="84" ry="17" fill="#eae7df" stroke="#c2bdb3" />
        {/* Surface marks suggest aged marble, not broken geometry. */}
        <path d="M90 298l9 12 -5 11m59 57 -8 13 7 9M43 451l14 -5 8 4" fill="none" stroke="#aaa498" strokeWidth="1.1" opacity=".55" />
      </g>
      {(pair === 1 || pair === 2) && <g>
        {/* Red velvet draped over the tabletop. Folds terminate at different heights. */}
        <ellipse cx="130" cy="219" rx="88" ry="16" fill="#bd3544" />
        <path d="M43 218Q81 232 130 232T217 218L211 289Q190 274 177 310Q161 291 146 316Q128 297 112 313Q94 287 79 300Q64 272 49 288Z" fill={fill('cloth')} stroke="#751924" strokeWidth="1.1" />
        <path d="M70 229L65 281M100 232L91 290M125 233L116 300M150 232L151 301M181 228L185 290M204 223L205 280" stroke="#f4777b" strokeWidth="2" strokeLinecap="round" opacity=".43" />
        <path d="M50 287Q64 272 79 300Q94 287 112 313Q128 297 146 316Q161 291 177 310Q190 274 211 289" fill="none" stroke="#e3a45b" strokeWidth="1.6" opacity=".8" />
      </g>}
      {pair === 1 && <g>
        {/* Hand-drawn Roman portrait sculpture: head, neck and small gilt base. */}
        <ellipse cx="130" cy="218" rx="57" ry="10" fill="#66151b" opacity=".6" />
        <path d="M83 201H177L186 212V219Q130 230 74 219V212Z" fill={fill('gold')} stroke="#78531f" />
        <ellipse cx="130" cy="201" rx="47" ry="8" fill="#e8c36e" />
        <path d="M109 157L107 188Q92 191 87 202Q130 217 173 202Q166 190 151 186L150 149Z" fill={fill('gold')} stroke="#9c6d2b" strokeWidth="1.5" />
        <path d="M112 165L114 187Q130 195 144 187L145 154" fill="#895b21" opacity=".45" />
        <path d="M83 85Q78 44 110 30Q141 18 164 40Q185 59 176 99L174 129Q169 153 149 168Q135 176 120 169L97 148Q87 134 84 113Z" fill={fill('gold')} stroke="#8f6528" strokeWidth="1.5" />
        <path d="M87 96Q73 80 78 62Q82 36 106 26Q129 10 154 25Q176 30 182 54Q186 77 175 91L166 73Q158 67 151 54Q128 72 108 59Q99 79 87 96Z" fill="#9c6927" stroke="#79501b" strokeWidth="1.5" />
        {/* Sculpted short curls with asymmetric highlights. */}
        {[[91,60,10],[101,43,11],[115,35,11],[131,31,12],[146,36,10],[159,45,11],[171,60,9],[111,55,9],[128,49,10],[145,52,9],[164,67,7],[87,75,7]].map(([x,y,r],i) => <g key={i}>
          <path d={`M${x-r} ${y}a${r} ${r*.8} 0 1 1 ${r*1.6} ${r*.5}q${-r*.5} ${r*.5} ${-r*.72} ${-r*.2}`} fill="none" stroke="#d7a954" strokeWidth="4" strokeLinecap="round" />
          <path d={`M${x-r*.65} ${y-r*.27}q${r*.7} ${-r*.8} ${r*1.2} ${r*.1}`} fill="none" stroke="#ffe2a1" strokeWidth="1.8" strokeLinecap="round" />
        </g>)}
        {/* Forehead, temples, eye sockets, nose bridge, cheekbones and lips. */}
        <path d="M101 70Q124 62 150 67L160 88Q140 85 123 91L97 87Z" fill={fill('gold-light')} />
        <path d="M89 94Q78 85 77 103Q79 119 90 122L93 109Z" fill="#b88132" stroke="#86591d" />
        <path d="M84 100Q89 98 86 113" fill="none" stroke="#78511c" strokeWidth="2" />
        <path d="M98 93Q110 85 124 92M142 91Q153 85 166 93" fill="none" stroke="#865c25" strokeWidth="4" strokeLinecap="round" />
        <path d="M99 99Q109 93 121 99Q112 106 100 101ZM143 99Q154 93 163 99Q155 105 144 102Z" fill="#e5bd64" stroke="#9a692a" strokeWidth="1.2" />
        <path d="M129 88L124 117L116 123Q128 130 140 122L137 116L137 94" fill={fill('gold-light')} stroke="#b08136" strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M131 94L128 116L137 120" fill="none" stroke="#fff0b6" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M96 116Q106 107 118 110L108 132Q101 134 96 125Z" fill="#f0cc79" opacity=".65" />
        <path d="M148 112Q162 108 170 117L162 138L148 129Z" fill="#8b5d24" opacity=".35" />
        <path d="M116 140Q128 133 141 139L146 143Q129 149 114 143Z" fill="#b17a32" stroke="#845820" strokeWidth="1" />
        <path d="M117 145Q131 153 143 144M122 158Q134 163 146 155" fill="none" stroke="#f5d487" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M100 138Q107 153 121 166M168 129Q165 148 151 160" fill="none" stroke="#95662b" strokeWidth="1.5" opacity=".6" />
        <path d="M100 72Q109 65 120 66" fill="none" stroke="#fff1ba" strokeWidth="2" opacity=".75" />
      </g>}
      {pair === 2 && <g transform="translate(15 0)">
        <path d="M107 84L73 219M140 84L170 219M123 131L123 220" stroke="#7d6147" strokeWidth="7" strokeLinecap="round" />
        <path d="M52 96L179 84L184 197L57 210Z" fill="#806040" stroke="#674c31" strokeWidth="2" />
        <path d="M60 103L171 92L176 190L65 201Z" fill="#d8b678" />
        <path d="M65 107L166 98L171 185L70 195Z" fill="#b9d0d6" />
        <path d="M69 147L102 118L132 140L168 114L171 185L70 195Z" fill="#718b89" />
        <path d="M69 161L105 144L132 153L169 133L171 185L70 195Z" fill="#3e6c63" />
        <path d="M72 188L104 163L126 171L151 151L170 165L171 185L70 195Z" fill="#d1b68a" />
        <circle cx="149" cy="119" r="9" fill="#f9e8b4" />
        <path d="M81 186L81 148L91 137L101 147V182Z" fill="#e7d6b3" /><path d="M78 150L91 134L104 148" stroke="#9b7354" strokeWidth="4" fill="none" />
      </g>}
      {pair === 3 && <g>
        <ellipse cx="130" cy="218" rx="51" ry="9" fill="#77796b" opacity=".28" />
        <path d="M83 205H177V219H83Z" fill={fill('bronze')} />
        <path d="M106 205Q62 175 88 133Q102 111 133 99Q165 79 144 48Q198 76 178 119Q167 143 139 154Q114 168 147 205Z" fill={fill('bronze')} stroke="#454a3e" strokeWidth="2" />
        <path d="M106 199Q76 166 105 138Q115 124 143 110Q171 96 160 76" fill="none" stroke="#c4b991" strokeWidth="4" opacity=".65" strokeLinecap="round" />
      </g>}
      {pair === 4 && <g>
        <ellipse cx="130" cy="218" rx="45" ry="9" fill="#78828a" opacity=".25" />
        <path d="M110 67Q130 76 150 67L148 100Q146 113 169 136Q193 172 163 206Q130 229 97 206Q68 173 91 136Q114 112 112 100Z" fill={fill('ceramic')} stroke="#6a8c9a" strokeWidth="1.4" />
        <ellipse cx="130" cy="67" rx="20" ry="5" fill="#365664" stroke="#a8c6cd" strokeWidth="2" />
        <path d="M90 149Q130 160 170 149M87 160Q130 174 173 160M91 188Q130 200 169 188" fill="none" stroke="#416c81" strokeWidth="3" opacity=".6" />
        <path d="M112 119Q94 145 99 171" stroke="#fff" strokeWidth="4" fill="none" opacity=".6" strokeLinecap="round" />
      </g>}
      {pair === 5 && <g>
        <ellipse cx="130" cy="219" rx="54" ry="9" fill="#8b8570" opacity=".28" />
        <path d="M87 208H173V220H87Z" fill="#d3c8af" stroke="#b6a78a" />
        <path d="M130 55L190 135L130 208L70 135Z M130 89L96 135L130 175L164 135Z" fill={fill('gold')} fillRule="evenodd" stroke="#a17f3a" strokeWidth="2" />
        <path d="M130 55L190 135H164L130 89Z M70 135L130 208V175L96 135Z" fill="#f1d789" opacity=".8" />
        <path d="M130 55L70 135L96 135L130 89Z" fill="#98722d" opacity=".65" />
      </g>}
    </svg>
  )
}
