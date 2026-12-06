import { useSave } from '../lib/store'
import { LEAKS, type LeakId } from '../lib/engine/leaks'
import { rMult, signedRupees } from '../lib/format'
import { Refs, Stat } from '../components/ui'
import { navigate } from '../router'
import { SWING_CASES } from '../lib/content/swing'

const LEVEL_NAME: Record<string, string> = { L4: 'Pull the trigger', L5: 'Manage and exit', L8: 'Season', FREE: 'Free play' }

export function Journal() {
  return (
    <div className="col gap24">
      <SwingJournal />
      <OpeningJournal />
    </div>
  )
}

function SwingJournal() {
  const { save } = useSave()
  const attempts = save.swing?.completed ?? []

  return (
    <section className="card" style={{ overflowX: 'auto' }}>
      <h1>Swing journal</h1>
      {attempts.length === 0 ? (
        <div className="col gap6 mt12">
          <p className="muted">Complete a swing case to record its decision score and the example outcome.</p>
          <div><a className="btn" href="#/swing">Your First Swing →</a></div>
        </div>
      ) : (
        <>
          <p className="small muted mt8">The example outcome follows the playbook. Your score reflects the decisions you made.</p>
          <table className="table mt8">
            <thead>
              <tr><th scope="col">Case</th><th scope="col">Process</th><th scope="col">Example outcome</th></tr>
            </thead>
            <tbody>
              {attempts.slice(-10).reverse().map((attempt, index) => (
                <tr key={`${attempt.caseId}-${index}`}>
                  <td>{SWING_CASES.find((scenario) => scenario.id === attempt.caseId)?.company ?? attempt.caseId}</td>
                  <td className={attempt.gated ? 'bad' : 'num'}>{attempt.gated ? 'Risk breach' : `${attempt.score}/100`}</td>
                  <td className="num">{attempt.outcome.r === null || attempt.outcome.net === null ? 'No position' : `${rMult(attempt.outcome.r)} · ${signedRupees(attempt.outcome.net)}`}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="row wrap mt12">
            <a className="btn" href="#/swing">Replay a swing case</a>
            <a className="btn ghost" href="#/swing/practice">Swing practice</a>
          </div>
        </>
      )}
    </section>
  )
}

function OpeningJournal() {
  const { save } = useSave()
  const d = save.decisions
  if (!d.length) {
    return (
      <div className="card center" style={{ padding: 40 }}>
        <h2>Opening EP journal</h2>
        <p className="muted mt8">Graded Opening EP trades will appear here.</p>
        <button className="btn mt16" onClick={() => navigate('/')}>
          Browse the career tracks
        </button>
      </div>
    )
  }
  const counts = new Map<LeakId, number>()
  for (const x of d) for (const l of x.leaks) counts.set(l, (counts.get(l) ?? 0) + 1)
  const leaks = [...counts.entries()].sort((a, b) => b[1] - a[1])
  const maxC = Math.max(1, ...leaks.map(([, c]) => c))
  const avg = Math.round(d.reduce((a, x) => a + x.score, 0) / d.length)
  const last10 = d.slice(-10)
  const avg10 = Math.round(last10.reduce((a, x) => a + x.score, 0) / last10.length)
  const clean = d.filter((x) => x.leaks.length === 0).length
  const gated = d.filter((x) => x.gated).length
  const validOffered = d.filter((x) => x.houseValid).length
  const validTaken = d.filter((x) => x.houseValid && x.filled).length
  const totalR = d.filter((x) => x.filled).reduce((a, x) => a + x.r, 0)
  const top = leaks[0]

  return (
    <div className="col gap16">
      <div>
        <div className="section-title" style={{ margin: 0 }}>
          Opening EP journal
        </div>
        <h2>Review your opening decisions</h2>
        <Refs ids={['DD P2-R26', 'MC P6-R41']} />
      </div>
      <div className="card">
        <div className="stats">
          <Stat k="Trades graded" v={d.length} />
          <Stat k="Avg score" v={avg} />
          <Stat k="Last 10" v={avg10} cls={avg10 >= avg ? 'good' : 'warn'} />
          <Stat k="Clean trades" v={`${clean} / ${d.length}`} />
          <Stat k="Rule breaches" v={gated} cls={gated ? 'bad' : 'good'} />
          <Stat k="Valid setups taken" v={`${validTaken} / ${validOffered}`} />
          <Stat k="Total (filled)" v={rMult(totalR)} />
        </div>
      </div>
      <div className="grid2">
        <div className="card">
          <h3>Leaks, most frequent first</h3>
          {leaks.length === 0 && <p className="good small">No leaks recorded. Keep it that way.</p>}
          <div className="col gap6 mt8">
            {leaks.map(([id, c]) => (
              <div key={id} className="areabar" style={{ gridTemplateColumns: '1fr 120px 40px' }}>
                <span className={LEAKS[id].gate ? 'bad' : ''}>
                  {LEAKS[id].label}
                  {LEAKS[id].gate ? ' · breach' : ''}
                </span>
                <div className="track">
                  <div className="fill low" style={{ width: `${(c / maxC) * 100}%` }} />
                </div>
                <span className="num" style={{ textAlign: 'right' }}>
                  {c}
                </span>
              </div>
            ))}
          </div>
        </div>
        {top && (
          <div className="coach">
            <div className="avatar">MS</div>
            <div>
              <div className="who">Coach Meera · your biggest leak</div>
              <h4>{LEAKS[top[0]].label}</h4>
              <p className="muted small">{LEAKS[top[0]].why}</p>
              <p className="small mt8">
                Fix this one habit before anything else. It appeared in {top[1]} of your {d.length} graded trades.
              </p>
              <Refs ids={LEAKS[top[0]].refs} />
            </div>
          </div>
        )}
      </div>
      <div className="card" style={{ overflowX: 'auto' }}>
        <h3>Recent trades</h3>
        <table className="table mt8">
          <thead>
            <tr>
              <th>When</th>
              <th>Where</th>
              <th>Trade</th>
              <th className="r">Score</th>
              <th className="r">Outcome</th>
              <th>Leaks</th>
            </tr>
          </thead>
          <tbody>
            {d
              .slice(-30)
              .reverse()
              .map((x, k) => (
                <tr key={k}>
                  <td className="small faint">{new Date(x.at).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</td>
                  <td className="small">{LEVEL_NAME[x.level] ?? x.level}</td>
                  <td className="small">{x.title}</td>
                  <td className="r num">{x.gated ? <span className="bad">0</span> : x.score}</td>
                  <td className="r num small">{x.filled ? `${rMult(x.r)} · ${signedRupees(x.pnl)}` : 'No fill'}</td>
                  <td className="small">{x.leaks.length ? x.leaks.map((l) => LEAKS[l].label).join(' · ') : <span className="good">Clean</span>}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
