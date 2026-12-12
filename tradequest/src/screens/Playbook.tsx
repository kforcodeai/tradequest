import { PLAYBOOK, HOUSE, RISK_BUDGET } from '../lib/playbook'
import { LEAKS, type LeakId } from '../lib/engine/leaks'
import { VIDEOS, type VideoKey } from '../lib/refs'
import { rupees } from '../lib/format'
import { Refs } from '../components/ui'

const OPENING_SOURCES: VideoKey[] = ['MC', 'DD', 'OE', 'MT', 'QR', 'AM']

export function Playbook() {
  const gates = (Object.keys(LEAKS) as LeakId[]).filter((k) => LEAKS[k].gate)
  const leaks = (Object.keys(LEAKS) as LeakId[]).filter((k) => !LEAKS[k].gate)
  return (
    <div className="container narrow" style={{ padding: 0 }}>
      <div className="section-title">Opening EP</div>
      <h1>Opening EP playbook</h1>
      <p className="muted mt8">
        These rules grade the opening earnings-gap scenarios. Each rule links to its source in the trading notes.
      </p>
      <div className="row wrap mt12">
        <a className="btn ghost" href="#/playbook">End-of-day swing rules</a>
        <a className="btn ghost" href="#/lessons/intraday-vwap">VWAP reclaim lesson</a>
      </div>
      <div className="card mt16">
        <div className="section-title">The numbers</div>
        <dl className="given">
          <dt>Account</dt>
          <dd>{rupees(HOUSE.account)}</dd>
          <dt>Risk per attempt</dt>
          <dd>
            {HOUSE.riskPct * 100}% = {rupees(RISK_BUDGET)}
          </dd>
          <dt>Shares</dt>
          <dd>budget ÷ (max entry − stop + 0.1% slippage), rounded down</dd>
          <dt>Position cap</dt>
          <dd>{HOUSE.capPct * 100}% of the account</dd>
          <dt>Max entry</dt>
          <dd>trigger + {HOUSE.maxEntryBuffer * 100}%</dd>
          <dt>Stop</dt>
          <dd>below the setup low, ≤ {HOUSE.maxStopPct * 100}% from max entry</dd>
          <dt>Attempts</dt>
          <dd>{HOUSE.maxAttempts} per stock per day</dd>
          <dt>Square-off</dt>
          <dd>15:20 for day trades</dd>
        </dl>
      </div>
      <div className="col gap6 mt16">
        {PLAYBOOK.map((r) => (
          <div key={r.decision} className="card">
            <div className="row between">
              <h3 style={{ margin: 0 }}>{r.decision}</h3>
            </div>
            <p className="mt8">{r.rule}</p>
            {r.gameDefault && <p className="small faint mt8">In the game: {r.gameDefault}</p>}
            <Refs ids={r.refs} />
          </div>
        ))}
      </div>
      <div className="card mt16">
        <h3>How you’re graded</h3>
        <p className="small muted">
          Every trade scores 100: Selection 25, Risk 30, Execution 20, Management 15, Review 10. Profit is shown, never scored. A <strong>rule breach</strong> zeroes the trade, whatever it made.
        </p>
        <div className="section-title mt12">Rule breaches (score → 0)</div>
        {gates.map((g) => (
          <div key={g} className="line-item">
            <span className="ico bad">⛔</span>
            <div>
              <strong>{LEAKS[g].label}.</strong> <span className="muted">{LEAKS[g].why}</span>
            </div>
          </div>
        ))}
        <div className="section-title mt12">Leaks (cost points)</div>
        {leaks.map((g) => (
          <div key={g} className="line-item">
            <span className="ico warn">!</span>
            <div>
              <strong>{LEAKS[g].label}.</strong> <span className="muted">{LEAKS[g].why}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="card mt16">
        <h3>Sources</h3>
        <p className="small muted">The rules are distilled from these sessions. The game’s coaches are fictional; no speaker appears as a character.</p>
        <div className="col gap6 mt8">
          {OPENING_SOURCES.map((k) => (
            <a key={k} href={`https://youtu.be/${VIDEOS[k].id}`} target="_blank" rel="noreferrer" className="ref" style={{ alignSelf: 'flex-start' }}>
              <span className="play">▶</span> {k} · {VIDEOS[k].title}
            </a>
          ))}
        </div>
      </div>
      <p className="tiny faint mt16">
        SEBI found 71% of individual intraday traders in the equity cash segment lost money in FY23, and 80% of those making more than 500 trades a year. This game teaches risk control; its simulated
        world is not evidence that the strategy makes money.
      </p>
    </div>
  )
}

const swingRules = [
  {
    title: 'Screen after the close',
    body: 'Screen liquid Nifty 500 leaders only when the index closes above its rising 50-day average. Check relative strength, the sector and the results calendar. Keep cash available when the market gate is off or the shortlist is empty.',
  },
  {
    title: 'Confirm one setup',
    body: 'Look for a tight shelf after an advance. Mark its high as the pivot and set the initial stop one tick below its low. Require a close above the pivot in the top third of its daily range, on at least 1.5 times the previous 20 sessions’ average volume.',
  },
  {
    title: 'Size from the stop',
    body: 'Allow 0.25% of account equity in planned risk per trade and 0.50% across open positions and pending buys. Use at most two positions, one per theme and 10% maximum cash allocation each. Subtract estimated costs and slippage from the risk budget before dividing by the buy limit minus the stop. Round the share count down.',
  },
  {
    title: 'Check the next session',
    body: 'Keep the buy limit within 2% of the pivot, the stop within 5% of the buy limit, and room to overhead resistance of at least twice the stop distance. Skip if the open is outside the entry band. For an eligible order, verify what filled, cancel any remainder and protect the shares actually held. A triggered stop-limit can still be waiting to fill.',
  },
  {
    title: 'Manage by rule',
    body: 'Keep the protective stop active. Exit after a close at or below the pivot, if the fifth session closes below +0.5R before the trail arms, or ahead of scheduled results. A close at or above +2R arms a trail one tick below the lowest low of the last five completed sessions. Raise the stop only. One R is the original price risk from actual entry to initial stop.',
  },
  {
    title: 'Review before scaling',
    body: 'Journal entries, exits and skips. Pause new trades after three consecutive losses, a 2% drawdown from the account equity high, or a protection failure. Review decisions and rehearse fresh setups before resuming. The simulator illustrates decisions and order behavior. These starter rules still need testing on paper.',
  },
]

export function SwingPlaybook() {
  return (
    <div className="container narrow" style={{ padding: 0 }}>
      <div className="section-title">End-of-day swing</div>
      <h1>Swing trading playbook</h1>
      <p className="muted mt8">Use these rules to plan one tight continuation breakout at a time.</p>
      <div className="row wrap mt16">
        <a className="btn primary" href="#/swing">Practise a swing trade</a>
        <a className="btn ghost" href="#/playbook/opening">Opening EP rules</a>
      </div>
      <div className="col gap6 mt16">
        {swingRules.map(({ title, body }) => (
          <section className="card" key={title}>
            <h3>{title}</h3>
            <p className="muted">{body}</p>
          </section>
        ))}
      </div>
      <section className="card mt16">
        <h3>Source sessions</h3>
        <div className="row wrap">
          <a href="https://youtu.be/OKSFo_iGekE?t=2754" target="_blank" rel="noreferrer">Neel Naik on market context and the close ↗</a>
          <a href="https://youtu.be/_G508yzwhWg?t=1975" target="_blank" rel="noreferrer">Nitin Ranjan on market and stock selection ↗</a>
        </div>
      </section>
    </div>
  )
}
