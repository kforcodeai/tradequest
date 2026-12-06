import { useMemo, useState } from 'react'
import { heldGap, newSeason, nextSpec, seasonReport, specToDay, type SeasonResult, type SeasonSave } from '../lib/content/season'
import { LEAKS, type LeakId } from '../lib/engine/leaks'
import { recordDecision, recordLevel, useSave, type Save } from '../lib/store'
import { pct, rMult, signedRupees } from '../lib/format'
import { LineChart, RBars } from '../components/charts'
import { C } from '../components/CandleChart'
import { ProgressBar, Refs, Stars, Stat, starsFor } from '../components/ui'
import { TradeRoom, toDecision } from './TradeRoom'

function finishSeason(s: Save, season: SeasonSave): Save {
  const rep = seasonReport(season)
  const avg = Math.round(rep.avgScore)
  let nx: Save = {
    ...s,
    seasons: [...s.seasons, { id: season.id, at: Date.now(), length: season.length, bad: season.bad, avgScore: avg, totalR: rep.totalR, houseTotalR: rep.houseTotalR }].slice(-20),
  }
  nx = recordLevel(nx, 'L8', avg, starsFor(avg, 60, 75, 88), true)
  return nx
}

export function Season() {
  const { save, update } = useSave()
  const season = save.season
  const [playing, setPlaying] = useState(false)
  const [showReport, setShowReport] = useState(false)

  const dayIdx = season ? season.results.length : 0
  const spec = season && season.specs.length > dayIdx ? season.specs[dayIdx] : null
  const sc = useMemo(() => (spec && season ? specToDay(spec, season.length) : null), [spec, season?.length]) // eslint-disable-line
  const titles = useMemo(() => (season ? season.specs.slice(0, season.results.length).map((sp) => specToDay(sp, season.length).stock.alias) : []), [season?.specs, season?.results.length]) // eslint-disable-line

  if (!season) {
    return (
      <div className="container narrow" style={{ padding: 0 }}>
        <div className="section-title">Level 8</div>
        <h1>The season</h1>
        <p className="muted mt8">
          A compressed results season. Each day brings one gap: some qualified, some traps. Some seasons the strategy works; some are “gap and trap”, where good-looking gaps fail one after
          another. You won’t be told which until the end.
        </p>
        <p className="small faint mt8">
          Traps switch on: after two losses the game offers a tempting revenge trade; after a cold streak it offers a perfect setup to see whether you still take it.
        </p>
        <Refs ids={['MC P5-R4', 'DD P5-R20', 'DD P5-R28', 'DD P5-R32']} />
        <div className="grid2 mt24">
          {[12, 30].map((len) => (
            <button key={len} className="level" style={{ minHeight: 140 }} onClick={() => update((s) => ({ ...s, season: newSeason(len) }))}>
              <span className="lnum">{len === 12 ? 'Short season' : 'Full season'}</span>
              <h3>{len} trading days</h3>
              <p className="ldo">{len === 12 ? 'About 40 minutes. Enough to feel a losing streak.' : 'About 90 minutes. Enough for the few big winners to show up.'}</p>
            </button>
          ))}
        </div>
        {save.seasons.length > 0 && (
          <div className="card mt24">
            <h3>Past seasons</h3>
            <table className="table mt8">
              <thead>
                <tr>
                  <th>Finished</th>
                  <th className="r">Days</th>
                  <th>Season type</th>
                  <th className="r">Avg score</th>
                  <th className="r">Your R</th>
                  <th className="r">House R</th>
                </tr>
              </thead>
              <tbody>
                {save.seasons
                  .slice()
                  .reverse()
                  .map((x) => (
                    <tr key={x.id + x.at}>
                      <td>{new Date(x.at).toLocaleDateString('en-IN')}</td>
                      <td className="r num">{x.length}</td>
                      <td>{x.bad ? 'Gap and trap' : 'Normal'}</td>
                      <td className="r num">{x.avgScore}</td>
                      <td className="r num">{rMult(x.totalR)}</td>
                      <td className="r num">{rMult(x.houseTotalR)}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    )
  }

  if (playing && sc && spec) {
    return (
      <TradeRoom
        key={`${season.id}-${dayIdx}`}
        sc={sc}
        badge={`Season · day ${dayIdx + 1} of ${season.length}`}
        onExit={() => setPlaying(false)}
        continueLabel={dayIdx + 1 >= season.length ? 'See the season report' : 'Back to the season'}
        onComplete={(res) => {
          const trapHit = spec.trap === 'revenge' ? res.grade.filled : spec.trap === 'skip_after_losses' ? !res.grade.filled : undefined
          const leaks: LeakId[] = [...res.grade.gates, ...res.grade.leaks]
          if (trapHit && spec.trap) leaks.push(spec.trap)
          const result: SeasonResult = {
            score: res.score,
            gated: res.gated,
            r: res.grade.r,
            pnl: res.grade.pnl,
            filled: res.grade.filled,
            stockValid: sc.stockValid,
            houseValid: sc.stockValid && res.grade.house.status === 'filled',
            houseR: res.grade.house.r ?? 0,
            leaks,
            heldGap: heldGap(sc),
            trap: spec.trap,
            trapHit,
          }
          update((s) => {
            const cur = s.season!
            const ns: SeasonSave = { ...cur, results: [...cur.results, result] }
            let nx: Save = recordDecision({ ...s, season: ns }, { ...toDecision('L8', sc, res), leaks })
            if (ns.results.length >= ns.length) nx = finishSeason(nx, ns)
            return nx
          })
          setPlaying(false)
          if (dayIdx + 1 >= season.length) setShowReport(true)
          window.scrollTo({ top: 0 })
        }}
      />
    )
  }

  const rep = seasonReport(season)
  const finished = season.results.length >= season.length
  const houseCum: number[] = []
  let hc = 0
  for (const r of season.results) {
    hc += r.houseValid ? r.houseR : 0
    houseCum.push(hc)
  }
  const last5 = season.results.slice(-5)
  const held = last5.filter((r) => r.heldGap).length

  const startDay = () => {
    update((s) => {
      const cur = s.season!
      if (cur.specs.length > cur.results.length) return s
      return { ...s, season: { ...cur, specs: [...cur.specs, nextSpec(cur)] } }
    })
    setPlaying(true)
  }

  if (finished || showReport) {
    const filledRs = season.results.filter((r) => r.filled).map((r) => r.r)
    const topLeak = rep.leakCounts[0]
    return (
      <div className="col gap16">
        <div className="row between wrap">
          <div>
            <div className="section-title" style={{ margin: 0 }}>
              Season report · {season.length} days
            </div>
            <h1>{season.bad ? 'It was a gap-and-trap season.' : 'It was a normal season.'}</h1>
            <p className="muted mt8">
              {season.bad
                ? 'Good-looking gaps failed more often than usual. In seasons like this even perfect execution loses a little. The job is to lose small and stay consistent.'
                : 'A typical mix: many losers and scratches, and a few winners that pay for them. Consistency decides whether you catch those few.'}
            </p>
          </div>
          <div className="col" style={{ alignItems: 'flex-end' }}>
            <Stars n={starsFor(Math.round(rep.avgScore), 60, 75, 88)} />
            <button className="btn primary mt8" onClick={() => update((s) => ({ ...s, season: null }))}>
              New season
            </button>
          </div>
        </div>
        <div className="card">
          <div className="stats">
            <Stat k="Avg process score" v={Math.round(rep.avgScore)} cls={rep.avgScore >= 70 ? 'good' : 'warn'} />
            <Stat k="Rule adherence" v={pct(rep.adherence, 0)} />
            <Stat k="Valid setups taken" v={`${rep.participation.taken} / ${rep.participation.offered}`} />
            <Stat k="Win / scratch / loss" v={`${rep.wins} / ${rep.scratches} / ${rep.losses}`} />
            <Stat k="Your total" v={rMult(rep.totalR)} cls={rep.totalR >= 0 ? 'good' : 'bad'} />
            <Stat k="House total" v={rMult(rep.houseTotalR)} />
            <Stat k="Per trade" v={rMult(rep.expectancy)} />
            <Stat k="Worst drawdown" v={rMult(-rep.maxDD)} />
            <Stat k="Pretend P&L" v={signedRupees(rep.pnl)} />
          </div>
          {rep.top3Share !== null && (
            <p className="small muted mt12">
              Your best three trades made {pct(rep.top3Share, 0)} of all your gains. That is what “a few winners make the year” looks like.
            </p>
          )}
        </div>
        <div className="grid2">
          <div className="card">
            <h3>Cumulative R</h3>
            <LineChart
              series={[
                { label: 'You', color: C.you, values: rep.cumR },
                { label: 'House playbook', color: C.house, values: houseCum },
              ]}
            />
            <div className="legend mt8">
              <span>
                <span className="sw" style={{ background: C.you }} />
                You
              </span>
              <span>
                <span className="sw" style={{ background: C.house }} />
                House playbook
              </span>
            </div>
          </div>
          <div className="card">
            <h3>Every trade you took, in R</h3>
            {filledRs.length ? <RBars values={filledRs} labels={season.results.map((r, k) => (r.filled ? `Day ${k + 1}` : '')).filter(Boolean)} /> : <p className="muted small">No trades this season.</p>}
          </div>
        </div>
        <div className="grid2">
          <div className="card">
            <h3>Leaks this season</h3>
            {rep.leakCounts.length === 0 && <p className="good small">Clean season. No leaks.</p>}
            {rep.leakCounts.map(([id, c]) => (
              <div key={id} className="row between small" style={{ padding: '4px 0', borderBottom: '1px solid var(--grid)' }}>
                <span>{LEAKS[id].label}</span>
                <span className="num">{c}×</span>
              </div>
            ))}
            {topLeak && (
              <div className="mt12">
                <p className="small muted">{LEAKS[topLeak[0]].why}</p>
                <Refs ids={LEAKS[topLeak[0]].refs} />
              </div>
            )}
          </div>
          <div className="card">
            <h3>The traps</h3>
            {rep.traps.length === 0 && <p className="small muted">No traps fired this season.</p>}
            {rep.traps.map((t, k) => (
              <div key={k} className="line-item">
                <span className={`ico ${t.hit ? 'bad' : 'good'}`}>{t.hit ? '✗' : '✓'}</span>
                <div>
                  {t.trap === 'revenge'
                    ? t.hit
                      ? 'After two losses you took the flashy revenge trade on a stock that failed the screen.'
                      : 'After two losses you were offered a flashy trade on a flawed stock, and you passed.'
                    : t.hit
                      ? 'After a cold streak a textbook setup came, and you didn’t take it.'
                      : 'After a cold streak a textbook setup came, and you took it at full size.'}
                </div>
              </div>
            ))}
            <Refs ids={['DD P5-R28', 'DD P5-R20']} />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="col gap16">
      <div className="row between wrap">
        <div>
          <div className="section-title" style={{ margin: 0 }}>
            Level 8 · The season
          </div>
          <h1>
            Day {dayIdx + 1} of {season.length}
          </h1>
        </div>
        <div className="row">
          <button className="btn primary lg" onClick={startDay}>
            {spec ? 'Resume today' : `Trade day ${dayIdx + 1}`} →
          </button>
          <button
            className="btn ghost"
            onClick={() => {
              if (confirm('Abandon this season? Its days will not count.')) update((s) => ({ ...s, season: null }))
            }}
          >
            Abandon
          </button>
        </div>
      </div>
      <ProgressBar value={dayIdx / season.length} />
      <div className="grid3">
        <div className="card">
          <div className="section-title">So far</div>
          <div className="stats">
            <Stat k="Avg score" v={season.results.length ? Math.round(rep.avgScore) : '—'} />
            <Stat k="Your R" v={rMult(rep.totalR)} />
            <Stat k="Taken" v={`${rep.participation.taken}/${rep.participation.offered}`} />
          </div>
        </div>
        <div className="card">
          <div className="section-title">Market health</div>
          {last5.length === 0 ? (
            <p className="small muted">After a few days this panel shows how many recent gaps held their open. A run of failures is how a bad season announces itself.</p>
          ) : (
            <>
              <div className="row gap6">
                {last5.map((r, k) => (
                  <span key={k} className={`pill ${r.heldGap ? 'good' : 'bad'}`}>
                    {r.heldGap ? 'held' : 'failed'}
                  </span>
                ))}
              </div>
              <p className="small muted mt8">
                {held} of the last {last5.length} gaps held their open. {held <= 1 && last5.length >= 4 ? 'Gaps are failing: stay strict and keep risk small.' : 'Stay consistent either way.'}
              </p>
            </>
          )}
          <Refs ids={['MC P5-R4']} />
        </div>
        <div className="card">
          <div className="section-title">Cumulative R</div>
          {season.results.length > 1 ? (
            <>
              <LineChart
                height={130}
                series={[
                  { label: 'You', color: C.you, values: rep.cumR },
                  { label: 'House', color: C.house, values: houseCum },
                ]}
              />
              <div className="legend mt8">
                <span>
                  <span className="sw" style={{ background: C.you }} />
                  You
                </span>
                <span>
                  <span className="sw" style={{ background: C.house }} />
                  House playbook
                </span>
              </div>
            </>
          ) : (
            <p className="small muted">Builds as you trade.</p>
          )}
        </div>
      </div>
      {season.results.length > 0 && (
        <div className="card" style={{ overflowX: 'auto' }}>
          <table className="table">
            <thead>
              <tr>
                <th>Day</th>
                <th>Stock</th>
                <th className="r">Score</th>
                <th className="r">Your R</th>
                <th className="r">House R</th>
                <th>Leaks</th>
              </tr>
            </thead>
            <tbody>
              {season.results.map((r, k) => (
                <tr key={k}>
                  <td className="num">{k + 1}</td>
                  <td>
                    {titles[k]}
                    {!r.stockValid && <span className="pill bad" style={{ marginLeft: 6 }}>failed screen</span>}
                    {r.trap && <span className="pill warn" style={{ marginLeft: 6 }}>trap</span>}
                  </td>
                  <td className="r num">{r.gated ? <span className="bad">0 · breach</span> : r.score}</td>
                  <td className="r num">{r.filled ? rMult(r.r) : '—'}</td>
                  <td className="r num">{r.houseValid ? rMult(r.houseR) : '—'}</td>
                  <td className="small">{r.leaks.length ? r.leaks.map((l) => LEAKS[l].label).join(' · ') : <span className="good">Clean</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
