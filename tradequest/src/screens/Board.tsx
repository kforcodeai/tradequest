import { useEffect, useMemo, useState } from 'react'
import { FLAW_TEXT, boardScore, boards } from '../lib/content/drills'
import { recordLevel, useSave } from '../lib/store'
import { crore, pct, signedPct } from '../lib/format'
import { ProgressBar, Refs, Stars, starsFor } from '../components/ui'
import { navigate } from '../router'

const TIME = 7 * 60

export function BoardDrill() {
  const { save, update } = useSave()
  const plays = save.levels['L2']?.plays ?? 0
  const list = useMemo(() => boards(300 + plays), [plays])
  const [bi, setBi] = useState(0)
  const [picked, setPicked] = useState<Set<string>>(new Set())
  const [submitted, setSubmitted] = useState(false)
  const [scores, setScores] = useState<number[]>([])
  const [left, setLeft] = useState(TIME)
  const [finished, setFinished] = useState(false)
  const b = list[bi]

  useEffect(() => {
    setLeft(TIME)
  }, [bi])
  useEffect(() => {
    if (!b?.timed || submitted || finished) return
    if (left <= 0) {
      submit()
      return
    }
    const t = setTimeout(() => setLeft((x) => x - 1), 1000)
    return () => clearTimeout(t)
    // eslint-disable-next-line
  }, [left, b, submitted, finished])

  const sc = submitted ? boardScore(b, picked) : null
  const submit = () => {
    if (submitted) return
    setSubmitted(true)
    setScores((s) => [...s, boardScore(b, picked).score])
  }
  const next = () => {
    if (bi + 1 >= list.length) {
      const all = [...scores]
      const avg = all.reduce((a, x) => a + x, 0) / all.length
      const score = Math.round(avg * 100)
      update((s) => recordLevel(s, 'L2', score, starsFor(score, 60, 80, 95), score >= 60))
      setFinished(true)
      return
    }
    setBi(bi + 1)
    setPicked(new Set())
    setSubmitted(false)
  }
  const toggle = (id: string) => {
    if (submitted) return
    setPicked((prev) => {
      const n = new Set(prev)
      if (n.has(id)) n.delete(id)
      else n.add(id)
      return n
    })
  }

  if (finished) {
    const avg = Math.round((scores.reduce((a, x) => a + x, 0) / scores.length) * 100)
    const passed = avg >= 60
    return (
      <div className="container narrow" style={{ padding: 0 }}>
        <div className="card center" style={{ padding: 32 }}>
          <div className="section-title">Level 2 · Screen the morning</div>
          <div className="scorebig">
            {avg}
            <small>%</small>
          </div>
          <div className="mt8">
            <Stars n={passed ? starsFor(avg, 60, 80, 95) : 0} />
          </div>
          <p className="muted mt12">
            {passed
              ? 'The screen is the cheapest risk control you have: every name you cut at 9:08 is a loss you never take.'
              : 'Not yet: 60% passes. Picking a flawed name costs as much as missing a good one.'}
          </p>
          <Refs ids={['MC P7-R23', 'DD P2-R35', 'DD P2-R37']} />
          <div className="row mt24" style={{ justifyContent: 'center' }}>
            {passed ? (
              <button className="btn primary lg" onClick={() => navigate('/level/L3')}>
                Next: read the daily chart →
              </button>
            ) : (
              <button
                className="btn primary lg"
                onClick={() => {
                  setBi(0)
                  setPicked(new Set())
                  setSubmitted(false)
                  setScores([])
                  setFinished(false)
                }}
              >
                Try new boards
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
    <div>
      <div className="row between" style={{ marginBottom: 10 }}>
        <div>
          <div className="section-title" style={{ margin: 0 }}>
            Level 2 · Screen the morning · board {bi + 1} of {list.length}
          </div>
          <h2>9:08 · {b.title}</h2>
          <p className="small muted">{b.note} Tick every stock worth a tile at 9:15. Leave the rest.</p>
        </div>
        {b.timed && !submitted && (
          <span className={`pill ${left < 60 ? 'bad' : 'warn'} timer`} style={{ fontSize: 15, padding: '6px 12px' }}>
            ⏱ {Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}
          </span>
        )}
      </div>
      <ProgressBar value={bi / list.length} />
      <div className="card mt16" style={{ overflowX: 'auto' }}>
        <table className="table">
          <thead>
            <tr>
              <th style={{ width: 36 }} />
              <th>Stock</th>
              <th className="r">Gap</th>
              <th className="r">Mcap</th>
              <th className="r">Turnover/day</th>
              <th className="r">Band</th>
              <th className="r">Last 5d</th>
              <th>Catalyst</th>
            </tr>
          </thead>
          <tbody>
            {b.rows.map((r) => {
              const on = picked.has(r.id)
              const cls = submitted ? (r.flaw ? (on ? 'flawed-reveal' : '') : 'valid-reveal') : on ? 'picked' : ''
              return (
                <tr key={r.id} className={`board-row click ${cls}`} onClick={() => toggle(r.id)}>
                  <td>
                    <input type="checkbox" className="check" checked={on} readOnly disabled={submitted} aria-label={`Pick ${r.alias}`} />
                  </td>
                  <td>
                    <div style={{ fontWeight: 600 }}>{r.alias}</div>
                    <div className="tiny faint">{r.sector}</div>
                  </td>
                  <td className="r num up">{signedPct(r.gap)}</td>
                  <td className="r num">{crore(r.mcapCr)}</td>
                  <td className="r num">{crore(r.turnoverCr)}</td>
                  <td className="r">{r.band === null ? 'None (F&O)' : `${r.band}%`}</td>
                  <td className={`r num ${r.chg5d > 0.1 ? 'warn' : ''}`}>{signedPct(r.chg5d)}</td>
                  <td className="small">
                    {r.catalyst}
                    {submitted && (
                      <div className={`tiny mt8 ${r.flaw ? 'bad' : 'good'}`}>
                        {r.flaw ? `✗ ${FLAW_TEXT[r.flaw].why}` : on ? '✓ Qualified, and you took it.' : '✓ Qualified. You left it out.'}
                      </div>
                    )}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <div className="row mt16 wrap">
        {!submitted ? (
          <>
            <button className="btn primary lg" onClick={submit}>
              Lock the shortlist ({picked.size})
            </button>
            <span className="small faint">Universe: ₹1,000 cr+ mcap, ₹5 cr+ turnover, no 5% band · gap 3–10% · check band room · no run-ups, no hype, real results.</span>
          </>
        ) : (
          <>
            <div className="card tight grow">
              <div className="row gap24 wrap">
                <span>
                  Score <strong className="num">{pct(sc!.score, 0)}</strong>
                </span>
                <span className="good">{sc!.tp} right picks</span>
                <span className="bad">{sc!.fp} traps picked</span>
                <span className="warn">{sc!.fn} good names missed</span>
              </div>
              <div className="refs">
                {[...new Set(b.rows.filter((r) => r.flaw && picked.has(r.id)).flatMap((r) => FLAW_TEXT[r.flaw!].refs))].slice(0, 4).map((id) => (
                  <Refs key={id} ids={[id]} />
                ))}
              </div>
            </div>
            <button className="btn primary lg" onClick={next}>
              {bi + 1 >= list.length ? 'Finish' : 'Next board →'}
            </button>
          </>
        )}
      </div>
    </div>
  )
}
