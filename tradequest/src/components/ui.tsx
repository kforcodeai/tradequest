import type { ReactNode } from 'react'
import { REFS, VIDEOS, refStamp, refUrl, type RefId } from '../lib/refs'
import type { Area, CoachPoint, Line } from '../lib/engine/grade'
import type { QuarterTable } from '../lib/types'
import { qoq, yoy } from '../lib/gen/results'
import { signedPct } from '../lib/format'

export function RefLink({ id }: { id: RefId }) {
  const r = REFS[id]
  return (
    <a className="ref" href={refUrl(id)} target="_blank" rel="noreferrer" title={`${VIDEOS[r.video].title} @ ${refStamp(r.t)}\n${r.text}`}>
      <span className="play">▶</span>
      <span>
        {r.video} {r.rule} · {refStamp(r.t)}
      </span>
    </a>
  )
}

export function Refs({ ids }: { ids?: readonly RefId[] }) {
  if (!ids || !ids.length) return null
  return (
    <div className="refs">
      {ids.map((id) => (
        <RefLink key={id} id={id} />
      ))}
    </div>
  )
}

export function Stars({ n, of = 3 }: { n: number; of?: number }) {
  return (
    <span className="stars" aria-label={`${n} of ${of} stars`}>
      {Array.from({ length: of }, (_, i) => (
        <span key={i} className={i < n ? '' : 'off'}>
          ★
        </span>
      ))}
    </span>
  )
}

export function LineItem({ line }: { line: Line }) {
  return (
    <div className="line-item">
      <span className={`ico ${line.good ? 'good' : 'bad'}`}>{line.good ? '✓' : '✗'}</span>
      <div className="grow">
        <div>{line.text}</div>
        {line.refs && line.refs.length > 0 && <Refs ids={line.refs} />}
      </div>
    </div>
  )
}

export function AreaBar({ label, score, max }: { label: string; score: number; max: number }) {
  const f = max ? score / max : 0
  return (
    <div className="areabar">
      <span className="muted">{label}</span>
      <div className="track">
        <div className={`fill ${f >= 0.999 ? 'full' : f < 0.5 ? 'low' : ''}`} style={{ width: `${Math.max(2, f * 100)}%` }} />
      </div>
      <span className="num" style={{ textAlign: 'right' }}>
        {score}/{max}
      </span>
    </div>
  )
}

export function AreaBars({ areas, review }: { areas: Area[]; review?: number | null }) {
  return (
    <div className="col gap6">
      {areas.map((a) => (
        <AreaBar key={a.key} label={a.label} score={a.score} max={a.max} />
      ))}
      <AreaBar label="Review" score={review ?? 0} max={10} />
    </div>
  )
}

export function Coach({ point, who }: { point: CoachPoint; who?: string }) {
  const exec = point.school === 'execution'
  return (
    <div className={`coach ${exec ? 'exec' : ''}`}>
      <div className="avatar">{exec ? 'RV' : 'MS'}</div>
      <div className="grow">
        <div className="who">{who ?? (exec ? 'Coach Ravi · execution desk' : 'Coach Meera · framework')}</div>
        <h4>{point.title}</h4>
        <p className="muted">{point.text}</p>
        <Refs ids={point.refs} />
      </div>
    </div>
  )
}

export function Modal({ children, onClose }: { children: ReactNode; onClose?: () => void }) {
  return (
    <div className="modal-back" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        {children}
      </div>
    </div>
  )
}

const fmtCr = (n: number) => (Math.abs(n) >= 100 ? n.toFixed(0) : n.toFixed(1)).replace('-', '−')

export function ResultsTable({ t, compact }: { t: QuarterTable; compact?: boolean }) {
  const rows: [string, number[], boolean][] = [
    ['Revenue', t.revenue, true],
    ['Operating profit', t.opProfit, true],
    ['Other income', t.otherIncome, false],
    ['Net profit', t.netProfit, true],
    ['EPS (₹)', t.eps, true],
  ]
  const last = t.labels.length - 1
  const margin = t.revenue.map((r, i) => (r > 0 ? t.opProfit[i] / r : 0))
  return (
    <div style={{ overflowX: 'auto' }}>
      <table className="resultsq">
        <thead>
          <tr>
            <th>{compact ? '₹ cr' : 'Quarter (₹ cr)'}</th>
            {t.labels.map((l, i) => (
              <th key={l} className={i === last ? 'latest' : ''}>
                {l}
              </th>
            ))}
            <th>YoY</th>
            <th>QoQ</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, arr, hl]) => {
            const y = yoy(arr)
            const q = qoq(arr)
            return (
              <tr key={name} className={hl ? 'hl' : ''}>
                <td>{name}</td>
                {arr.map((v, i) => (
                  <td key={i} className={i === last ? 'latest' : ''}>
                    {name.startsWith('EPS') ? v.toFixed(2).replace('-', '−') : fmtCr(v)}
                  </td>
                ))}
                <td className={y === null ? 'faint' : y > 0 ? 'up' : 'down'}>{y === null ? '—' : signedPct(y, 0)}</td>
                <td className={q === null ? 'faint' : q > 0 ? 'up' : 'down'}>{q === null ? '—' : signedPct(q, 0)}</td>
              </tr>
            )
          })}
          <tr>
            <td className="faint">Op. margin</td>
            {margin.map((m, i) => (
              <td key={i} className={`faint ${i === last ? 'latest' : ''}`}>
                {(m * 100).toFixed(1)}%
              </td>
            ))}
            <td />
            <td />
          </tr>
        </tbody>
      </table>
    </div>
  )
}

export function ProgressBar({ value }: { value: number }) {
  return (
    <div className="progress">
      <div style={{ width: `${Math.max(0, Math.min(1, value)) * 100}%` }} />
    </div>
  )
}

export function Stat({ k, v, cls }: { k: string; v: ReactNode; cls?: string }) {
  return (
    <div className="stat">
      <span className="k">{k}</span>
      <span className={`v ${cls ?? ''}`}>{v}</span>
    </div>
  )
}

export function starsFor(score: number, t1: number, t2: number, t3: number): number {
  return score >= t3 ? 3 : score >= t2 ? 2 : score >= t1 ? 1 : 0
}
