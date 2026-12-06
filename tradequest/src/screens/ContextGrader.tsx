import { useMemo, useState } from 'react'
import { CONTEXT_EXPLAIN, CONTEXT_LABEL, contextSet } from '../lib/content/drills'
import type { ContextKind } from '../lib/types'
import { recordLevel, useSave } from '../lib/store'
import { CandleChart, ChartLegend } from '../components/CandleChart'
import { ProgressBar, Refs, Stars, starsFor } from '../components/ui'
import { navigate } from '../router'

const ORDER: ContextKind[] = ['base', 'mild_up', 'steep_runup', 'downtrend', 'extended']

export function ContextGrader() {
  const { save, update } = useSave()
  const plays = save.levels['L3']?.plays ?? 0
  const items = useMemo(() => contextSet(400 + plays), [plays])
  const [i, setI] = useState(0)
  const [pick, setPick] = useState<ContextKind | null>(null)
  const [right, setRight] = useState(0)
  const [finished, setFinished] = useState(false)
  const it = items[i]
  const n = it.daily.length

  const choose = (k: ContextKind) => {
    if (pick) return
    setPick(k)
    if (k === it.answer) setRight((x) => x + 1)
  }
  const next = () => {
    if (i + 1 >= items.length) {
      const passed = right >= 6
      update((s) => recordLevel(s, 'L3', Math.round((right / items.length) * 100), starsFor(right, 6, 7, 8), passed))
      setFinished(true)
      return
    }
    setI(i + 1)
    setPick(null)
  }

  if (finished) {
    const passed = right >= 6
    return (
      <div className="container narrow" style={{ padding: 0 }}>
        <div className="card center" style={{ padding: 32 }}>
          <div className="section-title">Level 3 · Read the daily chart</div>
          <div className="scorebig">
            {right}
            <small>/ 8</small>
          </div>
          <div className="mt8">
            <Stars n={passed ? starsFor(right, 6, 7, 8) : 0} />
          </div>
          <p className="muted mt12">
            {passed ? 'Neglect is the fuel. You can now spot the quiet stocks a surprise can reprice, and the run-ups that already spent it.' : 'Not yet: 6 correct passes. Look at the last week first, then the months before it.'}
          </p>
          <div className="row mt24" style={{ justifyContent: 'center' }}>
            {passed ? (
              <button className="btn primary lg" onClick={() => navigate('/level/L4')}>
                Next: pull the trigger →
              </button>
            ) : (
              <button
                className="btn primary lg"
                onClick={() => {
                  setI(0)
                  setPick(null)
                  setRight(0)
                  setFinished(false)
                }}
              >
                Try a new set
              </button>
            )}
            <button className="btn lg" onClick={() => navigate('/')}>
              Career
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container narrow" style={{ padding: 0, maxWidth: 1000 }}>
      <div className="row between" style={{ marginBottom: 10 }}>
        <div>
          <div className="section-title" style={{ margin: 0 }}>
            Level 3 · Read the daily chart
          </div>
          <h2>The night before the gap</h2>
        </div>
        <span className="num muted">
          {i + 1} / {items.length} · {right} correct
        </span>
      </div>
      <ProgressBar value={i / items.length} />
      <div className="card mt16 chart-card">
        <div className="chart-tabs">
          <span className="small muted">Six months of daily bars. Results came out last night; the stock will open at the dashed line.</span>
          <span className="grow" />
          <ChartLegend items={[{ color: '#f2a600', label: 'Indicated open', dash: true }]} />
        </div>
        <CandleChart
          bars={it.daily}
          to={n + 2}
          height={340}
          xTickEvery={20}
          xLabel={(k) => (k >= n ? 'Today' : k === n - 1 ? 'Prev' : `−${n - 1 - k}d`)}
          lines={[{ price: it.open, color: '#f2a600', label: 'Open', dash: true }]}
          ariaLabel="Daily chart"
        />
      </div>
      <div className="card mt16">
        <h3>How would you grade this context?</h3>
        <div className="col gap6 mt8">
          {ORDER.map((k) => {
            const isAns = pick !== null && k === it.answer
            const isWrong = pick === k && k !== it.answer
            return (
              <button key={k} className={`choice ${pick === k ? 'sel' : ''} ${isAns ? 'right' : ''} ${isWrong ? 'wrong' : ''}`} disabled={pick !== null} onClick={() => choose(k)}>
                {CONTEXT_LABEL[k]}
              </button>
            )
          })}
        </div>
        {pick && (
          <div className="card tight mt16" style={{ background: pick === it.answer ? '#10301b' : '#2a1416', borderColor: pick === it.answer ? '#1f7a3a' : '#7a2d31' }}>
            <div style={{ fontWeight: 650 }}>{pick === it.answer ? '✓ Correct' : `✗ It’s: ${CONTEXT_LABEL[it.answer]}`}</div>
            <p className="small mt8">{CONTEXT_EXPLAIN[it.answer].text}</p>
            <Refs ids={CONTEXT_EXPLAIN[it.answer].refs} />
          </div>
        )}
        <div className="row mt16">
          <button className="btn primary lg" disabled={!pick} onClick={next}>
            {i + 1 >= items.length ? 'Finish' : 'Next →'}
          </button>
        </div>
      </div>
    </div>
  )
}
