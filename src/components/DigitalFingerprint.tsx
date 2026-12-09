import { useMemo, useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import { Fingerprint, RotateCcw } from 'lucide-react'

const CX = 260
const CY = 210

function arcPath(rx: number, ry: number, start: number, end: number, rotation = 0) {
  const p1 = [CX + rx * Math.cos((start * Math.PI) / 180), CY + ry * Math.sin((start * Math.PI) / 180)]
  const p2 = [CX + rx * Math.cos((end * Math.PI) / 180), CY + ry * Math.sin((end * Math.PI) / 180)]
  const large = Math.abs(end - start) > 180 ? 1 : 0
  return `M ${p1[0].toFixed(1)} ${p1[1].toFixed(1)} A ${rx} ${ry} ${rotation} ${large} 1 ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`
}

export function DigitalFingerprint() {
  const ref = useRef<HTMLDivElement>(null)
  const [trace, setTrace] = useState(0)

  const ridges = useMemo(
    () =>
      Array.from({ length: 12 }, (_, index) => {
        const rx = 54 + index * 12
        const ry = 78 + index * 14
        const gap = index % 3 === 0 ? 16 : index % 3 === 1 ? 9 : 24
        return {
          d: arcPath(rx, ry, -146 + (index % 4) * 6, 146 - (index % 3) * 11, index % 2 ? 4 : -3),
          gap,
          delay: index * 0.16,
          key: index,
        }
      }),
    [],
  )

  const threads = [
    'M 92 316 C 156 268, 166 174, 232 136 C 284 106, 342 132, 366 190',
    'M 104 128 C 158 166, 196 112, 260 116 C 326 120, 362 168, 404 138',
    'M 130 352 C 190 304, 232 342, 286 302 C 340 262, 380 280, 416 244',
    'M 168 82 C 204 132, 174 184, 216 222 C 258 260, 316 236, 352 288',
  ]

  const handlePointer = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') return
    const node = ref.current
    if (!node) return
    const rect = node.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    node.style.setProperty('--fp-x', `${(x * 12).toFixed(2)}px`)
    node.style.setProperty('--fp-y', `${(y * 10).toFixed(2)}px`)
    node.style.setProperty('--fp-rx', `${(y * -4).toFixed(2)}deg`)
    node.style.setProperty('--fp-ry', `${(x * 5).toFixed(2)}deg`)
  }

  const resetPointer = () => {
    const node = ref.current
    if (!node) return
    node.style.setProperty('--fp-x', '0px')
    node.style.setProperty('--fp-y', '0px')
    node.style.setProperty('--fp-rx', '0deg')
    node.style.setProperty('--fp-ry', '0deg')
  }

  return (
    <section className="fingerprint section-pad" aria-labelledby="fingerprint-title">
      <div className="fingerprint-copy">
        <span className="eyebrow">AETHERON / DIGITAL FINGERPRINT</span>
        <h2 id="fingerprint-title">
          Every system has
          <br />
          <em>a pattern.</em>
        </h2>
        <p>
          A visual signature for how Aetheron works: separate disciplines, connected by deliberate
          lines of thought. The pattern responds to the cursor, but it never asks for or stores
          anything about you.
        </p>
        <div className="fingerprint-specs">
          <div><span>01</span><b>Connected thinking</b><small>Strategy, design and engineering share one thread.</small></div>
          <div><span>02</span><b>Visible structure</b><small>Every decision has a boundary and a reason.</small></div>
          <div><span>03</span><b>Human direction</b><small>Automation supports judgement; it does not replace it.</small></div>
        </div>
        <button type="button" className="fingerprint-trace" onClick={() => setTrace(current => current + 1)}>
          <RotateCcw size={14} /> Trace the pattern
        </button>
      </div>

      <div
        ref={ref}
        className="fingerprint-art"
        onPointerMove={handlePointer}
        onPointerLeave={resetPointer}
        aria-hidden="true"
      >
        <div className="fingerprint-halo" />
        <svg key={trace} viewBox="0 0 520 420" focusable="false">
          <defs>
            <linearGradient id="fp-stroke" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.95" />
              <stop offset="58%" stopColor="#79a9ff" stopOpacity="0.55" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0.18" />
            </linearGradient>
          </defs>

          <circle cx={CX} cy={CY} r="190" className="fp-orbit" />
          <circle cx={CX} cy={CY} r="148" className="fp-orbit is-dashed" />

          <g className="fp-ridges">
            {ridges.map(ridge => (
              <path
                key={ridge.key}
                d={ridge.d}
                className="fp-ridge"
                style={{
                  strokeDasharray: `${160 - ridge.gap} ${ridge.gap}`,
                  animationDelay: `${ridge.delay}s`,
                }}
              />
            ))}
          </g>

          <g className="fp-threads">
            {threads.map((d, index) => (
              <path key={d} d={d} className="fp-thread" style={{ animationDelay: `${0.3 + index * 0.18}s` }} />
            ))}
          </g>

          {[
            [184, 150], [330, 128], [150, 268], [368, 250], [260, 94], [260, 326],
          ].map(([x, y], index) => (
            <g key={`${x}-${y}`} className="fp-node" style={{ animationDelay: `${0.2 + index * 0.14}s` }}>
              <circle cx={x} cy={y} r={index === 4 ? 5 : 3.2} />
              {index % 2 === 0 && <circle cx={x} cy={y} r="11" className="is-ring" />}
            </g>
          ))}

          <text x="260" y="206" textAnchor="middle" className="fp-core">A</text>
          <text x="260" y="234" textAnchor="middle" className="fp-core-label">AETHERON</text>
          <text x="24" y="36" className="fp-note">SIGNATURE / 01</text>
          <text x="496" y="396" textAnchor="end" className="fp-note">PATTERN IN MOTION</text>
        </svg>
        <span className="fingerprint-coordinate">CURSOR / PARALLAX<br />IDENTITY / ORIGINAL</span>
      </div>

      <p className="fingerprint-note">
        <Fingerprint size={14} /> An original generative brand graphic. It is not biometric data,
        identification or a stored personal signature.
      </p>
    </section>
  )
}
