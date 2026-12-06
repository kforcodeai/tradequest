import { useMemo, useState } from 'react'
import { TUNER_MODES, tunerPopulation, tunerStats, type TunerMode } from '../lib/content/season'
import { pct, rMult } from '../lib/format'
import { RBars } from '../components/charts'
import { Refs, Stat } from '../components/ui'

export function TrailTuner({ onComplete }: { onComplete: (score: number) => void }) {
  const trades = useMemo(() => tunerPopulation(5000, 30), [])
  const stats = useMemo(() => Object.fromEntries(TUNER_MODES.map((m) => [m.id, tunerStats(trades, m.id)])) as Record<TunerMode, ReturnType<typeof tunerStats>>, [trades])
  const notLoss = (m: TunerMode) => (stats[m].wins + stats[m].scratches) / trades.length
  const [mode, setMode] = useState<TunerMode>('be1')
  const [seen, setSeen] = useState<Set<TunerMode>>(new Set(['be1']))
  const [q1, setQ1] = useState<TunerMode | null>(null)
  const [q2, setQ2] = useState<TunerMode | null>(null)
  const [done, setDone] = useState(false)
  const bestTotal = TUNER_MODES.reduce((a, m) => (stats[m.id].total > stats[a].total ? m.id : a), 'be1' as TunerMode)
  const bestNotLoss = TUNER_MODES.reduce((a, m) => (notLoss(m.id) > notLoss(a) ? m.id : a), 'be1' as TunerMode)
  const s = stats[mode]
  const score = (q1 === bestTotal ? 50 : 0) + (q2 === bestNotLoss ? 50 : 0)
  const label = (m: TunerMode) => TUNER_MODES.find((x) => x.id === m)!.label

  return (
    <div className="col gap16">
      <div className="hint">
        <strong>The trail tuner.</strong> The same 30 entries, filled exactly as the house playbook fills them. Only the management changes. Look at all five styles, then answer two questions.
      </div>
      <div className="card">
        <div className="row wrap gap6">
          {TUNER_MODES.map((m) => (
            <button
              key={m.id}
              className={`btn sm ${mode === m.id ? 'on' : ''}`}
              onClick={() => {
                setMode(m.id)
                setSeen(new Set([...seen, m.id]))
              }}
            >
              {m.label}
              {seen.has(m.id) ? '' : ' •'}
            </button>
          ))}
        </div>
        <p className="small muted mt8">{TUNER_MODES.find((m) => m.id === mode)!.detail}</p>
        <div className="stats mt16">
          <Stat k="Total" v={rMult(s.total)} cls={s.total >= 0 ? 'good' : 'bad'} />
          <Stat k="Not a loss" v={pct(notLoss(mode), 0)} />
          <Stat k="Win / scratch / loss" v={`${s.wins} / ${s.scratches} / ${s.losses}`} />
          <Stat k="Best trade" v={rMult(s.best)} />
          <Stat k="Top 3 trades’ share of gains" v={pct(s.top3, 0)} />
        </div>
        <div className="section-title mt16">R per trade, same 30 entries</div>
        <RBars values={s.rs} labels={trades.map((t, k) => `Trade ${k + 1} · ${t.alias}`)} />
      </div>

      <div className="card">
        <h3>Check yourself</h3>
        {seen.size < TUNER_MODES.length && <p className="small warn">Look at every style first ({seen.size}/5 seen).</p>}
        <div className="section-title mt12">1. Which style made the most total R?</div>
        <div className="row wrap gap6">
          {TUNER_MODES.map((m) => (
            <button
              key={m.id}
              className={`choice ${q1 === m.id ? 'sel' : ''} ${done && m.id === bestTotal ? 'right' : ''} ${done && q1 === m.id && m.id !== bestTotal ? 'wrong' : ''}`}
              style={{ width: 'auto' }}
              disabled={done || seen.size < TUNER_MODES.length}
              onClick={() => setQ1(m.id)}
            >
              {m.label}
            </button>
          ))}
        </div>
        <div className="section-title mt12">2. Which style avoided a loss most often?</div>
        <div className="row wrap gap6">
          {TUNER_MODES.map((m) => (
            <button
              key={m.id}
              className={`choice ${q2 === m.id ? 'sel' : ''} ${done && m.id === bestNotLoss ? 'right' : ''} ${done && q2 === m.id && m.id !== bestNotLoss ? 'wrong' : ''}`}
              style={{ width: 'auto' }}
              disabled={done || seen.size < TUNER_MODES.length}
              onClick={() => setQ2(m.id)}
            >
              {m.label}
            </button>
          ))}
        </div>
        {!done ? (
          <button className="btn primary mt16" disabled={!q1 || !q2} onClick={() => setDone(true)}>
            Check
          </button>
        ) : (
          <div className="mt16 col">
            <div style={{ overflowX: 'auto' }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>Style</th>
                    <th className="r">Total</th>
                    <th className="r">Not a loss</th>
                    <th className="r">Best trade</th>
                    <th className="r">Top-3 share</th>
                  </tr>
                </thead>
                <tbody>
                  {TUNER_MODES.map((m) => (
                    <tr key={m.id} className={m.id === 'reclaim' ? 'sel' : ''}>
                      <td>{m.label}</td>
                      <td className="r num">{rMult(stats[m.id].total)}</td>
                      <td className="r num">{pct(notLoss(m.id), 0)}</td>
                      <td className="r num">{rMult(stats[m.id].best)}</td>
                      <td className="r num">{pct(stats[m.id].top3, 0)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="coach exec">
              <div className="avatar">RV</div>
              <div>
                <div className="who">Coach Ravi · execution desk</div>
                <h4>
                  {label(bestNotLoss)} feels best. {label(bestTotal)} pays best.
                </h4>
                <p className="muted small">
                  Moving to cost early buys a high “not a loss” rate and pays for it with the big winners: the trades that run after a shake-out. Every style has its poison. The house trails only after a
                  pullback is reclaimed, so the stop moves when the market proves the trend, not when your nerves ask.
                </p>
                <Refs ids={['MC P6-R23', 'MC P6-R28', 'DD P4-R32', 'MC P7-R16']} />
              </div>
            </div>
            <div className="row">
              <span className="num">Tuner score: {score}/100</span>
              <span className="grow" />
              <button className="btn primary lg" onClick={() => onComplete(score)}>
                Continue →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
