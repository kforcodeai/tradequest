import { useMemo, useState } from 'react'
import { checkAnswer, dojoPuzzles } from '../lib/content/dojo'
import { recordLevel, useSave } from '../lib/store'
import { ProgressBar, Refs, Stars, starsFor } from '../components/ui'
import { navigate } from '../router'

const UNIT: Record<string, string> = { shares: 'shares', rupees: '₹', R: 'R', pct: '%', choice: '' }

export function Dojo() {
  const { save, update } = useSave()
  const plays = save.levels['L0']?.plays ?? 0
  const puzzles = useMemo(() => dojoPuzzles(100 + plays), [plays])
  const [i, setI] = useState(0)
  const [answer, setAnswer] = useState('')
  const [checked, setChecked] = useState<null | boolean>(null)
  const [right, setRight] = useState(0)
  const [finished, setFinished] = useState(false)
  const p = puzzles[i]
  const restart = () => {
    setI(0)
    setAnswer('')
    setChecked(null)
    setRight(0)
    setFinished(false)
  }

  const check = () => {
    if (checked !== null || !answer) return
    const ok = checkAnswer(p, answer)
    setChecked(ok)
    if (ok) setRight((n) => n + 1)
  }
  const next = () => {
    if (i + 1 >= puzzles.length) {
      const score = Math.round((right / puzzles.length) * 100)
      const passed = right >= 16
      update((s) => recordLevel(s, 'L0', score, starsFor(right, 16, 18, 20), passed))
      setFinished(true)
      return
    }
    setI(i + 1)
    setAnswer('')
    setChecked(null)
  }

  if (finished) {
    const passed = right >= 16
    return (
      <div className="container narrow" style={{ padding: 0 }}>
        <div className="card center" style={{ padding: 32 }}>
          <div className="section-title">Level 0 · Survive first</div>
          <div className="scorebig">
            {right}
            <small>/ 20</small>
          </div>
          <div className="mt8">
            <Stars n={passed ? starsFor(right, 16, 18, 20) : 0} />
          </div>
          <p className="muted mt12">
            {passed
              ? 'You can size a trade before the market opens. That habit alone puts you ahead of most beginners.'
              : 'Not yet: 16 correct passes. Sizing must be automatic before 9:15, because there is no time to calculate at the open.'}
          </p>
          <Refs ids={['MC P4-R33']} />
          <div className="row mt24" style={{ justifyContent: 'center' }}>
            {passed ? (
              <button className="btn primary lg" onClick={() => navigate('/level/L1')}>
                Next: read the results →
              </button>
            ) : (
              <button className="btn primary lg" onClick={restart}>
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
            Level 0 · Survive first
          </div>
          <h2>The Dojo</h2>
        </div>
        <span className="num muted">
          {i + 1} / {puzzles.length} · {right} correct
        </span>
      </div>
      <ProgressBar value={i / puzzles.length} />
      <div className="card mt16" style={{ padding: 24 }}>
        <div className="section-title">{p.title}</div>
        <p className="bigq">{p.prompt}</p>
        <dl className="given mt16">
          {p.given.map(([k, v]) => (
            <div key={k} style={{ display: 'contents' }}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt16">
          {p.unit === 'choice' ? (
            <div className="col gap6">
              {p.choices!.map((c) => {
                const isAns = checked !== null && c.id === p.answer
                const isWrong = checked === false && answer === c.id
                return (
                  <button key={c.id} className={`choice ${answer === c.id ? 'sel' : ''} ${isAns ? 'right' : ''} ${isWrong ? 'wrong' : ''}`} disabled={checked !== null} onClick={() => setAnswer(c.id)}>
                    {c.label}
                  </button>
                )
              })}
            </div>
          ) : (
            <form
              className="row"
              onSubmit={(e) => {
                e.preventDefault()
                if (checked === null) check()
                else next()
              }}
            >
              {p.unit === 'rupees' && <span className="muted">₹</span>}
              <input className={`input ${checked === false ? 'err' : ''}`} style={{ maxWidth: 220, fontSize: 18, height: 44 }} autoFocus inputMode="decimal" value={answer} onChange={(e) => setAnswer(e.target.value)} disabled={checked !== null} placeholder="Your answer" />
              {p.unit !== 'rupees' && <span className="muted">{UNIT[p.unit]}</span>}
            </form>
          )}
        </div>
        {checked !== null && (
          <div className={`card tight mt16`} style={{ background: checked ? '#10301b' : '#2a1416', borderColor: checked ? '#1f7a3a' : '#7a2d31' }}>
            <div style={{ fontWeight: 650 }}>
              {checked ? '✓ Correct' : `✗ Not quite. Answer: ${p.unit === 'choice' ? p.choices!.find((c) => c.id === p.answer)!.label : `${p.unit === 'rupees' ? '₹' : ''}${p.answer}${p.unit === 'pct' ? '%' : p.unit === 'R' ? 'R' : p.unit === 'shares' ? ' shares' : ''}`}`}
            </div>
            <div className="mt8 small">
              {p.explain.map((t, k) => (
                <p key={k} style={{ marginBottom: 4 }}>
                  {t}
                </p>
              ))}
            </div>
            <Refs ids={p.refs} />
          </div>
        )}
        <div className="row mt16">
          {checked === null ? (
            <button className="btn primary lg" disabled={!answer} onClick={check}>
              Check
            </button>
          ) : (
            <button className="btn primary lg" onClick={next} autoFocus>
              {i + 1 >= puzzles.length ? 'Finish' : 'Next →'}
            </button>
          )}
          <span className="small faint">Account ₹2,00,000 · risk 0.5% = ₹1,000 per attempt · cap 25%</span>
        </div>
      </div>
    </div>
  )
}
