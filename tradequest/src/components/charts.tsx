import { useLayoutEffect, useRef, useState, type MouseEvent } from 'react'
import { rMult } from '../lib/format'
import { C } from './CandleChart'

function useWidth(min = 260) {
  const ref = useRef<HTMLDivElement>(null)
  const [w, setW] = useState(600)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(() => setW(Math.max(min, el.clientWidth)))
    ro.observe(el)
    setW(Math.max(min, el.clientWidth))
    return () => ro.disconnect()
  }, [min])
  return [ref, w] as const
}

const POS = '#338ced'
const NEG = '#eb6263'

/** One bar per trade, diverging from zero: blue for gains, red for losses. */
export function RBars({ values, labels, height = 180, cap = 10 }: { values: number[]; labels?: string[]; height?: number; cap?: number }) {
  const [ref, width] = useWidth()
  const [hi, setHi] = useState<number | null>(null)
  const m = { l: 40, r: 8, t: 8, b: 8 }
  const top = Math.ceil(Math.max(1, ...values.map((v) => Math.min(cap, v))))
  const bot = Math.floor(Math.min(-1, ...values.map((v) => Math.max(-cap, v))))
  const ph = height - m.t - m.b
  const y = (v: number) => m.t + ((top - v) / (top - bot)) * ph
  const pw = width - m.l - m.r
  const slot = pw / Math.max(1, values.length)
  const bw = Math.max(2, slot - 2)
  const ticks: number[] = []
  const st = top - bot > 8 ? 2 : 1
  for (let v = bot; v <= top; v += st) ticks.push(v)
  const onMove = (e: MouseEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    const i = Math.floor((e.clientX - r.left - m.l) / slot)
    setHi(i >= 0 && i < values.length ? i : null)
  }
  return (
    <div ref={ref} className="chart-wrap">
      <svg width={width} height={height} onMouseMove={onMove} onMouseLeave={() => setHi(null)} role="img" aria-label="R multiple per trade">
        {ticks.map((t) => (
          <g key={t}>
            <line x1={m.l} x2={m.l + pw} y1={y(t)} y2={y(t)} stroke={t === 0 ? C.axis : C.grid} />
            <text x={m.l - 6} y={y(t) + 4} fontSize={11} fill={C.text} textAnchor="end">
              {t > 0 ? `+${t}R` : t < 0 ? `−${-t}R` : '0'}
            </text>
          </g>
        ))}
        {values.map((v, i) => {
          const vv = Math.max(-cap, Math.min(cap, v))
          const y0 = y(0)
          const y1 = y(vv)
          const h = Math.max(1, Math.abs(y1 - y0))
          return (
            <rect
              key={i}
              x={m.l + i * slot + 1}
              y={Math.min(y0, y1)}
              width={bw}
              height={h}
              rx={Math.min(4, bw / 2)}
              fill={v >= 0 ? POS : NEG}
              opacity={hi === null || hi === i ? 1 : 0.55}
            />
          )
        })}
      </svg>
      {hi !== null && (
        <div className="chart-tip" style={{ left: Math.min(width - 150, m.l + hi * slot + 10), top: 4 }}>
          {labels?.[hi] && <div className="faint">{labels[hi]}</div>}
          <div>{rMult(values[hi])}</div>
        </div>
      )}
    </div>
  )
}

export interface Series {
  label: string
  color: string
  values: number[]
}

/** Cumulative R over the days of a season. */
export function LineChart({ series, height = 200, xLabel = (i) => `Day ${i + 1}` }: { series: Series[]; height?: number; xLabel?: (i: number) => string }) {
  const [ref, width] = useWidth()
  const [hi, setHi] = useState<number | null>(null)
  const m = { l: 44, r: 12, t: 10, b: 22 }
  const n = Math.max(1, ...series.map((s) => s.values.length))
  const all = series.flatMap((s) => s.values)
  const top = Math.ceil(Math.max(1, ...all))
  const bot = Math.floor(Math.min(-1, ...all))
  const ph = height - m.t - m.b
  const pw = width - m.l - m.r
  const x = (i: number) => m.l + (n <= 1 ? pw / 2 : (i / (n - 1)) * pw)
  const y = (v: number) => m.t + ((top - v) / (top - bot)) * ph
  const st = Math.max(1, Math.ceil((top - bot) / 6))
  const ticks: number[] = []
  for (let v = Math.ceil(bot / st) * st; v <= top; v += st) ticks.push(v)
  const onMove = (e: MouseEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    const px = e.clientX - r.left
    const i = n <= 1 ? 0 : Math.round(((px - m.l) / pw) * (n - 1))
    setHi(i >= 0 && i < n ? i : null)
  }
  return (
    <div ref={ref} className="chart-wrap">
      <svg width={width} height={height} onMouseMove={onMove} onMouseLeave={() => setHi(null)} role="img" aria-label="Cumulative R">
        {ticks.map((t) => (
          <g key={t}>
            <line x1={m.l} x2={m.l + pw} y1={y(t)} y2={y(t)} stroke={t === 0 ? C.axis : C.grid} />
            <text x={m.l - 6} y={y(t) + 4} fontSize={11} fill={C.text} textAnchor="end">
              {t > 0 ? `+${t}R` : t < 0 ? `−${-t}R` : '0'}
            </text>
          </g>
        ))}
        {Array.from({ length: n }, (_, i) => i)
          .filter((i) => n <= 12 || i % Math.ceil(n / 10) === 0 || i === n - 1)
          .map((i) => (
            <text key={i} x={x(i)} y={height - 6} fontSize={11} fill={C.text} textAnchor="middle">
              {i + 1}
            </text>
          ))}
        {series.map((s) => (
          <g key={s.label}>
            <polyline points={s.values.map((v, i) => `${x(i)},${y(v)}`).join(' ')} fill="none" stroke={s.color} strokeWidth={2} strokeLinejoin="round" />
            {s.values.length > 0 && (
              <circle cx={x(s.values.length - 1)} cy={y(s.values[s.values.length - 1])} r={4} fill={s.color} stroke={C.surface} strokeWidth={2} />
            )}
          </g>
        ))}
        {hi !== null && (
          <g pointerEvents="none">
            <line x1={x(hi)} x2={x(hi)} y1={m.t} y2={m.t + ph} stroke="#6f7a86" strokeDasharray="3 3" />
            {series.map((s) =>
              s.values[hi] !== undefined ? <circle key={s.label} cx={x(hi)} cy={y(s.values[hi])} r={4} fill={s.color} stroke={C.surface} strokeWidth={2} /> : null,
            )}
          </g>
        )}
      </svg>
      {hi !== null && (
        <div className="chart-tip" style={{ left: x(hi) > width * 0.6 ? undefined : x(hi) + 12, right: x(hi) > width * 0.6 ? width - x(hi) + 12 : undefined, top: 4 }}>
          <div className="faint">{xLabel(hi)}</div>
          {series.map((s) =>
            s.values[hi] !== undefined ? (
              <div key={s.label}>
                <span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: 2, background: s.color, marginRight: 6 }} />
                {s.label}: {rMult(s.values[hi])}
              </div>
            ) : null,
          )}
        </div>
      )}
    </div>
  )
}
