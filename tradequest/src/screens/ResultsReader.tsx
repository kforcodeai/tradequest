import { useMemo, useState } from 'react'
import { RESULTS_CHOICES, RESULTS_REFS, resultsSet } from '../lib/content/drills'
import { RESULTS_EXPLAIN, RESULTS_LABEL } from '../lib/gen/results'
import type { ResultsKind } from '../lib/types'
import { recordLevel, useSave } from '../lib/store'
import { ProgressBar, Refs, ResultsTable, Stars, starsFor } from '../components/ui'
import { navigate } from '../router'

export function ResultsReader() {
  const { save, update } = useSave()
  const plays = save.levels['L1']?.plays ?? 0
  const items = useMemo(() => resultsSet(200 + plays), [plays])
  const [i, setI] = useState(0)
  const [pick, setPick] = useState<ResultsKind | null>(null)
  const [right, setRight] = useState(0)
  const [finished, setFinished] = useState(false)
  const it = items[i]

  const choose = (k: ResultsKind) => {
    if (pick) return
    setPick(k)
    if (k === it.answer) setRight((n) => n + 1)
  }
  const next = () => {
    if (i + 1 >= items.length) {
      const passed = right >= 7
      update((s) => recordLevel(s, 'L1', right * 10, starsFor(right, 7, 9, 10), passed))
      setFinished(true)
      return
    }
    setI(i + 1)
    setPick(null)
  }

  if (finished) {
    const passed = right >= 7
    return (
      <div className="container narrow" style={{ padding: 0 }}>
        <div className="card center" style={{ padding: 32 }}>
          <div className="section-title">Level 1 · Read the results</div>
          <div className="scorebig">
            {right}
            <small>/ 10</small>
          </div>
          <div className="mt8">
            <Stars n={passed ? starsFor(right, 7, 9, 10) : 0} />
          </div>
          <p className="muted mt12">
            {passed ? 'You can tell real operating growth from accounting noise. That decides which gaps are worth a look.' : 'Not yet: 7 correct passes. Read revenue → operating profit → other income → EPS, in that order.'}
          </p>
          <div className="row mt24" style={{ justifyContent: 'center' }}>
            {passed ? (
              <button className="btn primary lg" onClick={() => navigate('/level/L2')}>
                Next: screen the morning →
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
    <div className="container narrow" style={{ padding: 0 }}>
      <div className="row between" style={{ marginBottom: 10 }}>
        <div>
          <div className="section-title" style={{ margin: 0 }}>
            Level 1 · Read the results
          </div>
          <h2>What is really going on?</h2>
        </div>
        <span className="num muted">
          {i + 1} / {items.length} · {right} correct
        </span>
      </div>
      <ProgressBar value={i / items.length} />
      <div className="card mt16" style={{ padding: 24 }}>
        <div className="row between">
          <h3 style={{ margin: 0 }}>{it.alias}</h3>
          <span className="small faint">Latest quarter highlighted. ₹ crore.</span>
        </div>
        <div className="mt12">
          <ResultsTable t={it.table} />
        </div>
        <p className="small muted mt12">Read in order: revenue → operating profit → other income → net profit → EPS. Compare the latest quarter with last quarter and with the same quarter last year.</p>
        <div className="grid2 mt16" style={{ gap: 8 }}>
          {RESULTS_CHOICES.map((k) => {
            const isAns = pick !== null && k === it.answer
            const isWrong = pick === k && k !== it.answer
            return (
              <button key={k} className={`choice ${pick === k ? 'sel' : ''} ${isAns ? 'right' : ''} ${isWrong ? 'wrong' : ''}`} disabled={pick !== null} onClick={() => choose(k)}>
                {RESULTS_LABEL[k]}
              </button>
            )
          })}
        </div>
        {pick && (
          <div className="card tight mt16" style={{ background: pick === it.answer ? '#10301b' : '#2a1416', borderColor: pick === it.answer ? '#1f7a3a' : '#7a2d31' }}>
            <div style={{ fontWeight: 650 }}>{pick === it.answer ? '✓ Correct' : `✗ It’s: ${RESULTS_LABEL[it.answer]}`}</div>
            <p className="small mt8">{RESULTS_EXPLAIN[it.answer]}</p>
            <Refs ids={RESULTS_REFS[it.answer]} />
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
