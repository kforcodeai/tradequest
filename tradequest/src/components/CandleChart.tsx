import { useLayoutEffect, useMemo, useRef, useState, type MouseEvent } from 'react'
import type { Bar } from '../lib/types'
import { price as fmtPrice } from '../lib/format'

export const C = {
  up: '#0aac23',
  down: '#eb6263',
  you: '#338ced',
  house: '#e76624',
  openBuyer: '#00a888',
  stop: '#dc3c3d',
  maxEntry: '#d28e05',
  trigger: '#338ced',
  neutral: '#8a94a0',
  grid: '#222933',
  axis: '#3a4350',
  text: '#a3adb8',
  surface: '#151a21',
}

export interface PriceLine {
  price: number
  color: string
  label: string
  dash?: boolean
  faint?: boolean
}

export interface Marker {
  idx: number
  price: number
  color: string
  kind: 'buy' | 'sell'
  label: string
}

export interface StepPath {
  points: { idx: number; price: number }[]
  /** Last bar the path extends to. */
  until: number
  color: string
  label: string
}

interface Props {
  bars: Bar[]
  /** First and last slot to show. `to` may run past the data to leave room on the right. */
  from?: number
  to?: number
  height?: number
  lines?: PriceLine[]
  markers?: Marker[]
  paths?: StepPath[]
  overlay?: { prices: number[]; color: string }
  xLabel?: (i: number) => string
  xTickEvery?: number
  onPick?: (idx: number, price: number) => void
  pickLabel?: string
  showVolume?: boolean
  ariaLabel?: string
}

const M = { l: 6, r: 66, t: 10, b: 22 }

function niceStep(range: number, count: number): number {
  const raw = range / count
  const mag = Math.pow(10, Math.floor(Math.log10(raw)))
  const n = raw / mag
  const s = n < 1.5 ? 1 : n < 3 ? 2 : n < 7 ? 5 : 10
  return s * mag
}

export function CandleChart({
  bars,
  from = 0,
  to,
  height = 360,
  lines = [],
  markers = [],
  paths = [],
  overlay,
  xLabel = (i) => String(i),
  xTickEvery = 15,
  onPick,
  pickLabel,
  showVolume = true,
  ariaLabel = 'Price chart',
}: Props) {
  const wrap = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(800)
  const [hover, setHover] = useState<{ x: number; y: number } | null>(null)

  useLayoutEffect(() => {
    const el = wrap.current
    if (!el) return
    const ro = new ResizeObserver(() => setWidth(Math.max(280, el.clientWidth)))
    ro.observe(el)
    setWidth(Math.max(280, el.clientWidth))
    return () => ro.disconnect()
  }, [])

  const end = Math.max(to ?? bars.length - 1, from + 10)
  const slots = end - from + 1
  const plotW = width - M.l - M.r
  const volH = showVolume ? Math.round(height * 0.16) : 0
  const priceH = height - M.t - M.b - volH - (showVolume ? 6 : 0)
  const slotW = plotW / slots
  const visible = useMemo(() => bars.slice(from, Math.min(bars.length, end + 1)), [bars, from, end])

  const [lo, hi] = useMemo(() => {
    let a = Infinity
    let b = -Infinity
    for (const k of visible) {
      a = Math.min(a, k.l)
      b = Math.max(b, k.h)
    }
    if (!Number.isFinite(a)) {
      const ref = lines[0]?.price ?? 100
      a = ref * 0.99
      b = ref * 1.01
    }
    const span = Math.max(b - a, b * 0.004)
    // Include price lines, but never let one squash the bars into a sliver.
    for (const l of lines) {
      if (l.price >= a - span * 0.9 && l.price <= b + span * 0.9) {
        a = Math.min(a, l.price)
        b = Math.max(b, l.price)
      }
    }
    for (const p of paths) for (const q of p.points) if (q.price >= a - span && q.price <= b + span) a = Math.min(a, q.price)
    const pad = (b - a) * 0.06
    return [a - pad, b + pad]
  }, [visible, lines, paths])

  const vMax = useMemo(() => Math.max(1, ...visible.map((k) => k.v)), [visible])
  const y = (p: number) => M.t + ((hi - p) / (hi - lo)) * priceH
  const x = (i: number) => M.l + (i - from + 0.5) * slotW
  const yInv = (py: number) => hi - ((py - M.t) / priceH) * (hi - lo)
  const volTop = M.t + priceH + 6
  const overlayPoints = overlay?.prices.slice(from, from + visible.length).map((value, i) => `${x(from + i)},${y(value)}`).join(' ')

  const step = niceStep(hi - lo, 5)
  const ticks: number[] = []
  for (let v = Math.ceil(lo / step) * step; v <= hi; v += step) ticks.push(v)

  const xTicks: number[] = []
  const every = slots > 200 ? xTickEvery * 4 : slots > 100 ? xTickEvery * 2 : slots < 25 ? Math.max(1, Math.round(xTickEvery / 3)) : xTickEvery
  for (let i = Math.ceil(from / every) * every; i <= end; i += every) xTicks.push(i)

  const candleW = Math.max(1, Math.min(14, slotW * 0.68))

  // Right-axis labels for price lines, pushed apart so they never overlap.
  const labels = useMemo(() => {
    const ls = lines
      .filter((l) => l.price >= lo && l.price <= hi)
      .map((l) => ({ ...l, yy: y(l.price) }))
      .sort((a, b) => a.yy - b.yy)
    for (let k = 1; k < ls.length; k++) if (ls[k].yy - ls[k - 1].yy < 17) ls[k].yy = ls[k - 1].yy + 17
    return ls
  }, [lines, lo, hi, priceH])

  const hIdx = hover ? Math.floor((hover.x - M.l) / slotW) + from : null
  const hBar = hIdx !== null && hIdx >= from && hIdx < bars.length && hIdx <= end ? bars[hIdx] : null
  const hPrice = hover && hover.y >= M.t && hover.y <= M.t + priceH ? yInv(hover.y) : null

  const onMove = (e: MouseEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    const px = e.clientX - r.left
    const py = e.clientY - r.top
    if (px < M.l || px > M.l + plotW) return setHover(null)
    setHover({ x: px, y: py })
  }
  const onClick = () => {
    if (!onPick || hIdx === null || hPrice === null) return
    onPick(Math.max(0, Math.min(bars.length - 1, hIdx)), hPrice)
  }

  return (
    <div className="chart-wrap" ref={wrap}>
      <svg
        width={width}
        height={height}
        role="img"
        aria-label={ariaLabel}
        onMouseMove={onMove}
        onMouseLeave={() => setHover(null)}
        onClick={onClick}
        style={{ cursor: onPick ? 'crosshair' : 'default' }}
      >
        {/* grid */}
        {ticks.map((t) => (
          <g key={t}>
            <line x1={M.l} x2={M.l + plotW} y1={y(t)} y2={y(t)} stroke={C.grid} strokeWidth={1} />
            {!labels.some((l) => Math.abs(l.yy - y(t)) < 12) && (
              <text x={M.l + plotW + 6} y={y(t) + 4} fill={C.text} fontSize={11} className="tabular">
                {fmtPrice(t)}
              </text>
            )}
          </g>
        ))}
        {xTicks.map((i) => (
          <g key={i}>
            <line x1={x(i)} x2={x(i)} y1={M.t} y2={M.t + priceH} stroke={C.grid} strokeWidth={1} opacity={0.6} />
            <text x={x(i)} y={height - 6} fill={C.text} fontSize={11} textAnchor="middle">
              {xLabel(i)}
            </text>
          </g>
        ))}
        <line x1={M.l} x2={M.l + plotW} y1={M.t + priceH} y2={M.t + priceH} stroke={C.axis} />

        {/* volume */}
        {showVolume &&
          visible.map((k, j) => {
            const i = from + j
            const h = (k.v / vMax) * volH
            return (
              <rect
                key={`v${i}`}
                x={x(i) - candleW / 2}
                y={volTop + volH - h}
                width={candleW}
                height={Math.max(0.5, h)}
                fill={k.c >= k.o ? C.up : C.down}
                opacity={0.35}
              />
            )
          })}

        {/* candles */}
        {visible.map((k, j) => {
          const i = from + j
          const up = k.c >= k.o
          const col = up ? C.up : C.down
          const top = y(Math.max(k.o, k.c))
          const bh = Math.max(1, Math.abs(y(k.o) - y(k.c)))
          return (
            <g key={i}>
              <line x1={x(i)} x2={x(i)} y1={y(k.h)} y2={y(k.l)} stroke={col} strokeWidth={1} />
              <rect x={x(i) - candleW / 2} y={top} width={candleW} height={bh} fill={col} rx={candleW > 5 ? 1 : 0} />
            </g>
          )
        })}

        {overlay && <polyline points={overlayPoints} fill="none" stroke={overlay.color} strokeWidth={2} pointerEvents="none" />}

        {/* stop paths */}
        {paths.map((p, pi) => {
          if (!p.points.length) return null
          let d = ''
          p.points.forEach((q, k) => {
            const isLast = k + 1 >= p.points.length
            const nx = isLast ? p.until : p.points[k + 1].idx
            if (nx < from || q.idx > end) return
            const x0 = x(Math.max(q.idx, from)) - slotW / 2
            const x1 = isLast ? x(Math.min(nx, end)) + slotW / 2 : x(Math.min(nx, end + 1)) - slotW / 2
            d += `${d ? 'L' : 'M'}${x0},${y(q.price)}L${x1},${y(q.price)}`
          })
          return <path key={pi} d={d} fill="none" stroke={p.color} strokeWidth={2} strokeDasharray="4 3" opacity={0.9} />
        })}

        {/* price lines */}
        {lines.map((l, k) =>
          l.price >= lo && l.price <= hi ? (
            <line
              key={k}
              x1={M.l}
              x2={M.l + plotW}
              y1={y(l.price)}
              y2={y(l.price)}
              stroke={l.color}
              strokeWidth={l.faint ? 1 : 1.5}
              strokeDasharray={l.dash ? '5 4' : undefined}
              opacity={l.faint ? 0.6 : 1}
            />
          ) : null,
        )}
        {labels.map((l, k) => (
          <g key={`lab${k}`}>
            <rect x={M.l + plotW + 2} y={l.yy - 8} width={M.r - 4} height={16} rx={4} fill={C.surface} stroke={l.color} strokeWidth={1.2} />
            <text x={M.l + plotW + 6} y={l.yy + 4} fill="#e8edf2" fontSize={10.5} className="tabular">
              {fmtPrice(l.price)}
            </text>
          </g>
        ))}

        {/* markers */}
        {markers.map((m, k) => {
          if (m.idx < from || m.idx > end) return null
          const cx = x(m.idx)
          const cy = y(m.price)
          const s = 7
          const pts =
            m.kind === 'buy'
              ? `${cx - s - 3},${cy - s} ${cx - 3},${cy} ${cx - s - 3},${cy + s}`
              : `${cx + s + 3},${cy - s} ${cx + 3},${cy} ${cx + s + 3},${cy + s}`
          return (
            <polygon key={k} points={pts} fill={m.color} stroke={C.surface} strokeWidth={2} strokeLinejoin="round">
              <title>{m.label}</title>
            </polygon>
          )
        })}

        {/* crosshair */}
        {hover && hIdx !== null && hIdx >= from && hIdx <= end && (
          <g pointerEvents="none">
            <line x1={x(hIdx)} x2={x(hIdx)} y1={M.t} y2={M.t + priceH + (showVolume ? volH + 6 : 0)} stroke="#6f7a86" strokeDasharray="3 3" />
            {hPrice !== null && (
              <>
                <line x1={M.l} x2={M.l + plotW} y1={hover.y} y2={hover.y} stroke="#6f7a86" strokeDasharray="3 3" />
                <rect x={M.l + plotW + 2} y={hover.y - 8} width={M.r - 4} height={16} rx={4} fill="#384252" />
                <text x={M.l + plotW + 6} y={hover.y + 4} fill="#fff" fontSize={10.5}>
                  {fmtPrice(hPrice)}
                </text>
              </>
            )}
          </g>
        )}
      </svg>
      {hover && hBar && hIdx !== null && (
        <div
          className="chart-tip"
          style={{
            left: hover.x > width * 0.6 ? undefined : hover.x + 14,
            right: hover.x > width * 0.6 ? width - hover.x + 14 : undefined,
            top: 8,
          }}
        >
          <div className="faint">{xLabel(hIdx)}</div>
          <div>
            O {fmtPrice(hBar.o)} · H {fmtPrice(hBar.h)}
          </div>
          <div>
            L {fmtPrice(hBar.l)} · C <span className={hBar.c >= hBar.o ? 'up' : 'down'}>{fmtPrice(hBar.c)}</span>
          </div>
          {lineHits(lines, hBar).map((t) => (
            <div key={t} className="faint">
              {t}
            </div>
          ))}
          {markers
            .filter((m) => m.idx === hIdx)
            .map((m, k) => (
              <div key={k}>
                <span className="sw" style={{ display: 'inline-block', width: 8, height: 8, borderRadius: 2, background: m.color, marginRight: 6 }} />
                {m.label}
              </div>
            ))}
          {onPick && pickLabel && <div className="warn">Click: {pickLabel}</div>}
        </div>
      )}
    </div>
  )
}

function lineHits(lines: PriceLine[], b: Bar): string[] {
  return lines.filter((l) => !l.faint && l.price >= b.l && l.price <= b.h).map((l) => `Touches ${l.label}`)
}

export function ChartLegend({ items }: { items: { color: string; label: string; dash?: boolean }[] }) {
  return (
    <div className="legend">
      {items.map((it) => (
        <span key={it.label}>
          <span
            className="sw"
            style={
              it.dash
                ? { background: 'transparent', borderTop: `2px dashed ${it.color}`, height: 0, width: 14, borderRadius: 0, verticalAlign: 3 }
                : { background: it.color }
            }
          />
          {it.label}
        </span>
      ))}
    </div>
  )
}
