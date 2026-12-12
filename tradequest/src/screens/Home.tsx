import { useSave } from '../lib/store'
import { LEVELS, freePlayUnlocked, isUnlocked, nextLevel } from '../lib/levels'
import { LEAKS } from '../lib/engine/leaks'
import { Refs, Stars, Stat } from '../components/ui'
import { navigate } from '../router'

export function Home() {
  const { save } = useSave()
  const next = nextLevel(save)
  const recent = save.decisions.slice(-10)
  const avg = recent.length ? Math.round(recent.reduce((a, d) => a + d.score, 0) / recent.length) : null
  const counts = new Map<string, number>()
  for (const d of save.decisions.slice(-40)) for (const l of d.leaks) counts.set(l, (counts.get(l) ?? 0) + 1)
  const top = [...counts.entries()].sort((a, b) => b[1] - a[1])[0]
  const done = LEVELS.filter((l) => save.levels[l.id]?.done).length
  const playable = LEVELS.filter((l) => l.kind !== 'soon').length
  const free = freePlayUnlocked(save)

  return (
    <div className="col gap24">
      <div className="hero">
        <div className="card hero-main">
          <div className="section-title">End-of-day swing trading</div>
          <h1>Learn to plan a swing trade after the close.</h1>
          <p className="lede">
            Start with ₹1 lakh in fictional capital. Read a daily chart, set a buy limit and stop, then decide what to do when the next session opens. Practise at your own pace.
          </p>
          <div className="row wrap mt24">
            <button className="btn primary lg" onClick={() => navigate('/swing')}>
              {save.swing ? 'Continue Your First Swing' : 'Start Your First Swing'} →
            </button>
            <button className="btn ghost lg" onClick={() => navigate('/playbook')}>
              Swing rules
            </button>
          </div>
        </div>
        <div className="card col gap16">
          <div>
            <h2>Practise the routine</h2>
            <p className="muted mt8">Study EP entries, VWAP, market selection and risk, or apply the swing routine in six practice missions.</p>
          </div>
          <div className="row wrap">
            <button className="btn" onClick={() => navigate('/lessons')}>Trading lessons →</button>
            <button className="btn ghost" onClick={() => navigate('/swing/practice')}>Swing practice</button>
          </div>
        </div>
      </div>

      <div>
        <div className="row between wrap" style={{ marginBottom: 12 }}>
          <div>
            <h2>Opening EP</h2>
            <p className="small muted mt8">A separate track for earnings gaps and one-minute opening replays.</p>
          </div>
          <div className="row wrap">
            <button className="btn" onClick={() => navigate(`/level/${next.id}`)}>
              {done === 0 ? 'Start Opening EP' : `Continue: ${next.title}`} →
            </button>
            {free && <button className="btn" onClick={() => navigate('/free')}>Free play</button>}
            <a className="btn ghost" href="#/playbook/opening">Opening rules</a>
          </div>
        </div>
        <div className="card" style={{ marginBottom: 16 }}>
          <div className="stats">
            <Stat k="Opening levels done" v={`${done} / ${playable}`} />
            <Stat k="Avg score, last 10" v={avg === null ? '—' : avg} cls={avg === null ? '' : avg >= 70 ? 'good' : 'warn'} />
            <Stat k="Trades graded" v={save.decisions.length} />
          </div>
          {top && (
            <div className="mt12">
              <div className="section-title">Your biggest opening habit</div>
              <strong>{LEAKS[top[0] as keyof typeof LEAKS].label}</strong>
              <p className="small muted">{LEAKS[top[0] as keyof typeof LEAKS].why}</p>
              <Refs ids={LEAKS[top[0] as keyof typeof LEAKS].refs.slice(0, 2)} />
            </div>
          )}
        </div>
        <div className="levels">
          {LEVELS.map((l) => {
            const p = save.levels[l.id]
            const open = isUnlocked(save, l)
            const isNext = l.id === next.id && open && !p?.done
            return (
              <button
                key={l.id}
                className={`level ${open ? '' : 'locked'} ${isNext ? 'next' : ''}`}
                onClick={() => open && navigate(`/level/${l.id}`)}
                disabled={!open}
                aria-label={`Level ${l.num}: ${l.title}${open ? '' : ' (locked)'}`}
              >
                <div className="row between">
                  <span className="lnum">Level {l.num}</span>
                  {p?.done ? <Stars n={p.stars} /> : l.kind === 'soon' ? <span className="pill">Coming next</span> : !open ? <span className="pill">🔒 Locked</span> : isNext ? <span className="pill warn">Up next</span> : null}
                </div>
                <h3>{l.title}</h3>
                <p className="ldo">{l.does}</p>
                <p className="tiny faint">{l.learns}</p>
                <div className="lfoot">
                  <span>Pass: {l.pass}</span>
                  {p && <span>Best {p.best}</span>}
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
