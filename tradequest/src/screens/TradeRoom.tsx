import { useEffect, useMemo, useState } from 'react'
import type { DayScenario, FactTag } from '../lib/types'
import {
  arm,
  canArm,
  cancel,
  initSim,
  modify,
  pass,
  requestAdd,
  requestExit,
  setCarry,
  setStop,
  step,
  stepN,
  stepToEvent,
  stepToIdx,
  unrealized,
  type Objective,
  type OrderInput,
  type SimEvent,
  type SimState,
} from '../lib/engine/sim'
import { buildReview, finalScore, gradeDay, scoreReview, type Grade, type PrepCall } from '../lib/engine/grade'
import { runHouse, trailAt } from '../lib/engine/house'
import { plannedRisk, sizeFor } from '../lib/engine/sizing'
import type { StopType } from '../lib/engine/orders'
import type { LeakId } from '../lib/engine/leaks'
import { FACTS, FACT_ORDER, HOUSE, RISK_BUDGET } from '../lib/playbook'
import { TICK, ceilTick, clock, crore, floorTick, pct, price, rMult, roundTick, rupees, signedPct, signedRupees } from '../lib/format'
import { distFromHigh, fiveDayChange } from '../lib/gen/daily'
import { gapOf } from '../lib/gen/archetypes'
import type { DecisionRecord } from '../lib/store'
import { C, CandleChart, ChartLegend, type Marker, type PriceLine, type StepPath } from '../components/CandleChart'
import { AreaBars, Coach, LineItem, Refs, ResultsTable } from '../components/ui'

export interface DayResult {
  score: number
  gated: boolean
  grade: Grade
  sim: SimState
  prep: PrepCall
  review: number
}

export function toDecision(level: string, sc: DayScenario, res: DayResult): DecisionRecord {
  return {
    at: Date.now(),
    level,
    title: sc.title,
    score: res.score,
    gated: res.gated,
    r: res.grade.r,
    pnl: res.grade.pnl,
    leaks: [...res.grade.gates, ...res.grade.leaks],
    houseValid: sc.stockValid && res.grade.house.status === 'filled',
    filled: res.grade.filled,
  }
}

interface Props {
  sc: DayScenario
  onComplete: (r: DayResult) => void
  onExit?: () => void
  continueLabel?: string
  badge?: string
}

export function TradeRoom({ sc, onComplete, onExit, continueLabel = 'Continue', badge }: Props) {
  const [phase, setPhase] = useState<'prep' | 'live' | 'debrief'>('prep')
  const [chips, setChips] = useState<Set<FactTag>>(new Set())
  const [prep, setPrep] = useState<PrepCall>('watch')
  const [sim, setSim] = useState<SimState>(initSim)

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [phase])

  return (
    <div>
      <div className="room-head">
        {onExit && (
          <button className="btn ghost sm" onClick={onExit}>
            ← Back
          </button>
        )}
        {badge && <span className="pill blue">{badge}</span>}
        <h2>{sc.title}</h2>
        <span className="pill">{phase === 'prep' ? '9:08 · pre-open' : phase === 'live' ? 'Live · 1-minute bars' : 'Debrief'}</span>
      </div>
      {phase === 'prep' && (
        <Prep
          sc={sc}
          chips={chips}
          setChips={setChips}
          onWatch={() => {
            setPrep('watch')
            setPhase('live')
          }}
          onPass={() => {
            setPrep('pass')
            setSim(pass(initSim()))
            setPhase('debrief')
          }}
        />
      )}
      {phase === 'live' && <Live sc={sc} sim={sim} setSim={setSim} onDebrief={() => setPhase('debrief')} />}
      {phase === 'debrief' && <Debrief sc={sc} sim={sim} prep={prep} chips={[...chips]} onDone={onComplete} continueLabel={continueLabel} />}
    </div>
  )
}

// ───────────────────────────── Prep (9:08)

function Prep({
  sc,
  chips,
  setChips,
  onWatch,
  onPass,
}: {
  sc: DayScenario
  chips: Set<FactTag>
  setChips: (s: Set<FactTag>) => void
  onWatch: () => void
  onPass: () => void
}) {
  const s = sc.stock
  const open = sc.intraday[0].o
  const gap = gapOf(sc)
  const five = fiveDayChange(sc.daily)
  const fromHigh = distFromHigh(sc.daily)
  const n = sc.daily.length
  const toggle = (f: FactTag) => {
    const nx = new Set(chips)
    if (nx.has(f)) nx.delete(f)
    else nx.add(f)
    setChips(nx)
  }
  const forTags = FACT_ORDER.filter((f) => FACTS[f].side === 'for')
  const againstTags = FACT_ORDER.filter((f) => FACTS[f].side === 'against')
  return (
    <div className="col gap16">
      {sc.intro && <div className="hint">{sc.intro}</div>}
      <div className="room">
        <div className="col gap16">
          <div className="card chart-card">
            <div className="chart-tabs">
              <span className="section-title" style={{ margin: 0 }}>
                Daily chart · last {n} sessions
              </span>
              <span className="grow" />
              <ChartLegend items={[{ color: '#f2a600', label: 'Indicated open today', dash: true }]} />
            </div>
            <CandleChart
              bars={sc.daily}
              to={n + 2}
              height={320}
              xTickEvery={20}
              xLabel={(i) => (i >= n ? 'Today' : i === n - 1 ? 'Prev' : `−${n - 1 - i}d`)}
              lines={[{ price: open, color: '#f2a600', label: 'Open', dash: true }]}
              ariaLabel="Daily chart for the last six months"
            />
          </div>
          {sc.results && (
            <div className="card">
              <h3>Quarterly results</h3>
              <p className="small muted" style={{ marginBottom: 8 }}>
                {sc.catalyst}
              </p>
              <ResultsTable t={sc.results} />
            </div>
          )}
        </div>
        <div className="panel">
          <div className="card">
            <div className="row between">
              <h3 style={{ margin: 0 }}>{s.alias}</h3>
              <span className="pill">{s.sector}</span>
            </div>
            <dl className="kv mt12">
              <dt>Previous close</dt>
              <dd>₹{price(s.prevClose)}</dd>
              <dt>Indicated open</dt>
              <dd>
                ₹{price(open)} <span className={gap >= 0 ? 'up' : 'down'}>({signedPct(gap)})</span>
              </dd>
              <dt>Market cap</dt>
              <dd>{crore(s.mcapCr)}</dd>
              <dt>Avg. daily turnover</dt>
              <dd>{crore(s.turnoverCr)}</dd>
              <dt>Price band</dt>
              <dd>{s.band === null ? 'No band (F&O stock)' : `${s.band}%`}</dd>
              {s.band !== null && (
                <>
                  <dt>Band room left at open</dt>
                  <dd className={s.band / 100 - gap < 0.04 ? 'warn' : ''}>{pct(s.band / 100 - gap)}</dd>
                </>
              )}
              <dt>Last 5 sessions</dt>
              <dd className={five > 0.1 ? 'warn' : ''}>{signedPct(five)}</dd>
              <dt>From 6-month high</dt>
              <dd>{signedPct(fromHigh)}</dd>
            </dl>
            {!sc.results && (
              <>
                <div className="divider" />
                <p className="small">{sc.catalyst}</p>
              </>
            )}
          </div>
          <div className="card">
            <h3>Tag the evidence</h3>
            <p className="small muted" style={{ marginBottom: 10 }}>
              Pick every statement that is true for this stock this morning. You’re scored on how well your read matches the facts.
            </p>
            <div className="section-title">For the trade</div>
            <div className="row wrap gap6">
              {forTags.map((f) => (
                <span key={f} className={`chip for ${chips.has(f) ? 'on' : ''}`} onClick={() => toggle(f)} role="checkbox" aria-checked={chips.has(f)}>
                  {FACTS[f].label}
                </span>
              ))}
            </div>
            <div className="section-title mt12">Against it</div>
            <div className="row wrap gap6">
              {againstTags.map((f) => (
                <span key={f} className={`chip against ${chips.has(f) ? 'on' : ''}`} onClick={() => toggle(f)} role="checkbox" aria-checked={chips.has(f)}>
                  {FACTS[f].label}
                </span>
              ))}
            </div>
          </div>
          <div className="card">
            <h3>Your call at 9:08</h3>
            <p className="small muted">Watch it at the open, or pass. Passing a stock that fails the screen is a full-marks decision.</p>
            <div className="row mt12">
              <button className="btn primary lg grow" onClick={onWatch}>
                Watch at 9:15 →
              </button>
              <button className="btn lg" onClick={onPass}>
                Pass
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ───────────────────────────── Live

interface Ticket {
  trigger: string
  stop: string
  qty: string
  stopType: StopType
  objective: Objective
}

const emptyTicket: Ticket = { trigger: '', stop: '', qty: '', stopType: 'SLM', objective: 'day' }

function eventText(e: SimEvent): string {
  switch (e.type) {
    case 'arm':
    case 'modify':
      return `${e.type === 'arm' ? 'Placed' : 'Modified'} buy-stop ₹${price(e.order.trigger)} (max ₹${price(e.order.maxEntry)}), stop ${
        e.order.stop === null ? 'NONE' : `₹${price(e.order.stop)}`
      }, ${e.order.qty} shares`
    case 'cancel':
      return 'Cancelled the working order'
    case 'fill':
      return `Filled ${e.qty} shares at ₹${price(e.price)}`
    case 'exit':
      return `Exited at ₹${price(e.price)} (${{ stop: 'stop hit', manual: 'your exit', squareoff: '15:20 square-off', carry: 'next open', gap: 'gapped through stop' }[e.reason]}) ${signedRupees(e.pnl)}`
    case 'stop_change':
      return `Stop moved ${e.from === null ? 'none' : `₹${price(e.from)}`} → ${e.to === null ? 'none' : `₹${price(e.to)}`}`
    case 'exit_request':
      return 'Exit order sent: fills at the next open'
    case 'add':
      return `Added ${e.qty} shares at ₹${price(e.price)}`
    case 'carry':
      return e.on ? 'Set to hold overnight' : 'Overnight hold cancelled'
    case 'sl_skip':
      return `Opened at ₹${price(e.open)}, below your SL-L limit ₹${price(e.limit)}. Stop NOT filled; still resting.`
    case 'pass':
      return 'Done for the day'
  }
}

function eventClock(e: SimEvent): string {
  if (e.idx > HOUSE.lastIdx) return 'Next open'
  if (e.idx < 0) return '9:08'
  const market = e.type === 'fill' || e.type === 'exit' || e.type === 'add' || e.type === 'sl_skip'
  return clock(market ? e.idx : e.idx + 1)
}

function stopPaths(sim: SimState, color: string): StepPath[] {
  const out: StepPath[] = []
  const build = (entryIdx: number, initial: number | null, until: number) => {
    if (initial === null) return
    const pts = [{ idx: entryIdx, price: initial }]
    for (const e of sim.events) if (e.type === 'stop_change' && e.idx >= entryIdx && e.idx < until && e.to !== null) pts.push({ idx: e.idx + 1, price: e.to })
    out.push({ points: pts, until: Math.min(until, HOUSE.lastIdx), color, label: 'Your stop' })
  }
  for (const t of sim.trades) build(t.entryIdx, t.initialStop, t.exitIdx)
  if (sim.position) build(sim.position.entryIdx, sim.position.initialStop, sim.revealed - 1)
  return out
}

function tradeMarkers(sim: SimState, color: string, who: string): Marker[] {
  const out: Marker[] = []
  for (const t of sim.trades) {
    out.push({ idx: t.entryIdx, price: t.entry, color, kind: 'buy', label: `${who} bought ₹${price(t.entry)}` })
    if (t.exitIdx <= HOUSE.lastIdx) out.push({ idx: t.exitIdx, price: t.exit, color, kind: 'sell', label: `${who} sold ₹${price(t.exit)} (${rMult(t.r)})` })
  }
  if (sim.position) out.push({ idx: sim.position.entryIdx, price: sim.position.entry, color, kind: 'buy', label: `${who} bought ₹${price(sim.position.entry)}` })
  return out
}

function Live({ sc, sim, setSim, onDebrief }: { sc: DayScenario; sim: SimState; setSim: (fn: (s: SimState) => SimState) => void; onDebrief: () => void }) {
  const bars = sc.intraday
  const [ticket, setTicket] = useState<Ticket>(emptyTicket)
  const [editing, setEditing] = useState(false)
  const [pick, setPick] = useState<'trigger' | 'stop' | null>(null)
  const [newStop, setNewStop] = useState('')
  const [addQty, setAddQty] = useState('')
  const house = useMemo(() => runHouse(sc), [sc])
  const li = sim.revealed - 1
  const last = li >= 0 ? bars[li] : null
  const pos = sim.position
  const order = sim.order

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement
      const tag = el?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return
      if (e.key === ' ' || (e.key === 'ArrowRight' && !e.shiftKey)) {
        e.preventDefault()
        // A focused button would also fire on Space: drop its focus so only the bar advances.
        if (tag === 'BUTTON') el.blur()
        setSim((s) => step(s, sc))
      } else if (e.key === 'ArrowRight' && e.shiftKey) {
        e.preventDefault()
        setSim((s) => stepN(s, sc, 5))
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [sc, setSim])

  useEffect(() => {
    if (pos) setTicket(emptyTicket)
  }, [pos?.entryIdx]) // eslint-disable-line

  useEffect(() => {
    if (pos) setNewStop(pos.stop === null ? '' : price(pos.stop).replace(/,/g, ''))
    // Only reset when the stop itself changes or a new position opens.
  }, [pos?.stop, pos?.entryIdx]) // eslint-disable-line

  // ── ticket maths
  const trig = parseFloat(ticket.trigger)
  const trigOk = Number.isFinite(trig) && trig > 0
  const trigR = trigOk ? roundTick(trig) : NaN
  const maxE = trigOk ? ceilTick(trigR * (1 + HOUSE.maxEntryBuffer)) : NaN
  const stopV = ticket.stop.trim() === '' ? null : roundTick(parseFloat(ticket.stop))
  const stopOk = stopV === null || (Number.isFinite(stopV) && stopV > 0 && trigOk && stopV < trigR)
  const qtyV = parseInt(ticket.qty, 10)
  const qtyOk = Number.isFinite(qtyV) && qtyV > 0
  const sz = trigOk && stopV !== null && stopOk ? sizeFor(maxE, stopV) : null
  const risk = trigOk && qtyOk && stopV !== null && stopOk ? plannedRisk(qtyV, maxE, stopV) : null
  const stopPct = sz ? sz.stopPct : null
  const posValue = trigOk && qtyOk ? qtyV * maxE : null
  const warnings: { text: string; level: 'bad' | 'warn' | 'info' }[] = []
  if (trigOk && stopV === null) warnings.push({ text: 'No stop. On a desk this zeroes the trade, profit or not.', level: 'bad' })
  if (stopV !== null && trigOk && !stopOk) warnings.push({ text: 'The stop must be below the trigger.', level: 'bad' })
  if (stopPct !== null && stopPct > 0.0201) warnings.push({ text: `Stop is ${pct(stopPct, 2)} from the max entry. The playbook skips trades that need more than 2%.`, level: 'warn' })
  if (sz && qtyOk && qtyV > sz.q * 1.02 + 1) warnings.push({ text: `${qtyV} shares is above the ${sz.q} that fit the budget and cap. Oversizing zeroes the trade.`, level: 'bad' })
  else if (sz && qtyOk && qtyV < sz.q * 0.8) warnings.push({ text: `Under the planned size of ${sz.q}. If it deserves taking, it deserves full size.`, level: 'warn' })
  if (last && trigOk && last.c >= trigR) warnings.push({ text: 'Price is already above your trigger: this fills at the next open if it is under your max entry. That is chasing.', level: 'warn' })
  const ticketValid = trigOk && stopOk && qtyOk

  const submit = () => {
    if (!ticketValid) return
    const o: OrderInput = { trigger: trigR, maxEntry: maxE, stop: stopV, stopType: ticket.stopType, qty: qtyV, objective: ticket.objective }
    setSim((s) => (editing && s.order ? modify(s, sc, o) : arm(s, sc, o)))
    setEditing(false)
    setPick(null)
  }

  const onPick = (idx: number, _p: number) => {
    if (!pick || li < 0) return
    const b = bars[Math.min(idx, li)]
    if (pick === 'trigger') setTicket((t) => ({ ...t, trigger: ceilTick(b.h + TICK).toFixed(2) }))
    else setTicket((t) => ({ ...t, stop: floorTick(b.l - TICK).toFixed(2) }))
    setPick(null)
  }

  // ── chart framing
  const to = sim.revealed <= 90 ? Math.max(29, sim.revealed + 5) : sim.revealed + 5
  const from = sim.revealed <= 90 ? 0 : sim.revealed - 90
  const lines: PriceLine[] = []
  if (order) {
    lines.push({ price: order.trigger, color: C.trigger, label: 'Buy-stop', dash: true })
    lines.push({ price: order.maxEntry, color: C.maxEntry, label: 'Max entry', dash: true })
    if (order.stop !== null) lines.push({ price: order.stop, color: C.stop, label: 'Stop', dash: true })
  } else if (!pos && trigOk) {
    lines.push({ price: trigR, color: C.trigger, label: 'Draft trigger', dash: true, faint: true })
    lines.push({ price: maxE, color: C.maxEntry, label: 'Draft max', dash: true, faint: true })
    if (stopV !== null && stopOk) lines.push({ price: stopV, color: C.stop, label: 'Draft stop', dash: true, faint: true })
  }
  if (pos) {
    lines.push({ price: pos.avg, color: C.you, label: 'Entry', faint: true })
    if (pos.stop !== null) lines.push({ price: pos.stop, color: C.stop, label: 'Stop' })
  }
  const markers = tradeMarkers(sim, C.you, 'You')
  const paths = stopPaths(sim, C.stop)

  const unr = unrealized(sim, sc)
  const firstPlan = sim.events.find((e) => e.type === 'arm') as Extract<SimEvent, { type: 'arm' }> | undefined
  const guided = sc.guided

  let hint: string | null = null
  let hintAction: (() => void) | null = null
  if (guided && !sim.done) {
    const st = house.setup
    if (sim.revealed === 0) hint = 'Press Space (or “Next bar”) to reveal the first minute. Nobody acts on the open itself.'
    else if (pos) {
      const allowed = pos.initialStop !== null ? trailAt(bars, pos.entryIdx, pos.entry, pos.initialStop, li) : null
      if (allowed !== null && pos.stop !== null && allowed > pos.stop + TICK / 2) {
        hint = `A pullback of 2+ bars was just reclaimed by a new high. The rule now allows your stop at ₹${price(allowed)}. Move it there.`
        hintAction = () => setNewStop(allowed.toFixed(2))
      } else hint = 'You’re in. Hands off the stop until a pullback of 2+ bars is reclaimed by a new high. Use “Next event” to move faster.'
    } else if (order) hint = `Order working. Nothing to do until it triggers. If price runs past ₹${price(order.maxEntry)} without you, it’s missed.`
    else if (st && li >= st.idx && sim.attempts === 0) {
      hint =
        st.kind === 'red_first'
          ? `The first bar closed red while the gap held. Trigger = its high + ₹0.05 = ₹${price(st.trigger)}. Stop = its low − ₹0.05 = ₹${price(st.stop)}. Size = ${sizeFor(st.maxEntry, st.stop).q} shares.`
          : `Setup complete: the bar at ${clock(st.idx)} paused near the high. Trigger = high + ₹0.05 = ₹${price(st.trigger)}. Stop = pause low − ₹0.05 = ₹${price(st.stop)}. Size = ${sizeFor(st.maxEntry, st.stop).q} shares.`
      hintAction = () => setTicket({ trigger: st.trigger.toFixed(2), stop: st.stop.toFixed(2), qty: String(sizeFor(st.maxEntry, st.stop).q), stopType: 'SLM', objective: 'day' })
    } else if (sim.trades.length > 0) {
      const t = sim.trades[sim.trades.length - 1]
      hint = `Trade closed at ${rMult(t.r)}. A second attempt needs a fresh pause near the highs. If none comes, click “Done today” and read the debrief.`
    } else if (st && li < st.idx) hint = 'Strong first bar. Now wait for a pause: a small bar that stays near the high without making a new one.'
    else hint = 'No setup right now. Waiting is a position.'
  }

  const showTicket = (canArm(sim) && !order) || (editing && !!order)
  const nowLabel = sim.done ? 'Closed' : sim.revealed === 0 ? '9:15 · opening' : clock(sim.revealed)

  return (
    <div className="room">
      <div className="col gap16">
        <div className="card chart-card">
          <div className="chart-tabs">
            <span className={`clock ${sim.done ? '' : 'live'}`}>{nowLabel}</span>
            {last && (
              <span className="num">
                ₹{price(last.c)} <span className={last.c >= sc.stock.prevClose ? 'up' : 'down'}>{signedPct(last.c / sc.stock.prevClose - 1, 2)}</span>
              </span>
            )}
            <span className="grow" />
            {pick && <span className="pill warn">Click a bar to set the {pick === 'trigger' ? 'trigger above its high' : 'stop below its low'}</span>}
          </div>
          <CandleChart
            bars={bars.slice(0, sim.revealed)}
            from={from}
            to={to}
            height={400}
            lines={lines}
            markers={markers}
            paths={paths}
            xLabel={clock}
            xTickEvery={5}
            onPick={pick ? onPick : undefined}
            pickLabel={pick === 'trigger' ? 'trigger = this high + ₹0.05' : pick === 'stop' ? 'stop = this low − ₹0.05' : undefined}
            ariaLabel="Intraday 1-minute chart"
          />
          <div className="controls">
            <button className="btn blue" onClick={() => setSim((s) => step(s, sc))} disabled={sim.done} title="Space or →">
              Next bar ⏵
            </button>
            <button className="btn" onClick={() => setSim((s) => stepN(s, sc, 5))} disabled={sim.done} title="Shift + →">
              +5 min
            </button>
            <button className="btn" onClick={() => setSim((s) => stepToEvent(s, sc, 30))} disabled={sim.done || (!order && !pos)} title="Run until a fill, an exit or 30 minutes">
              Next event
            </button>
            {sim.revealed < 30 && (
              <button className="btn ghost" onClick={() => setSim((s) => stepToIdx(s, sc, 29))} disabled={sim.done}>
                To 9:45
              </button>
            )}
            {sim.revealed >= 30 && sim.revealed < 75 && (
              <button className="btn ghost" onClick={() => setSim((s) => stepToIdx(s, sc, 74))} disabled={sim.done}>
                To 10:30
              </button>
            )}
            <button className="btn ghost" onClick={() => setSim((s) => stepToIdx(s, sc, HOUSE.lastIdx))} disabled={sim.done}>
              To close
            </button>
            <span className="grow" />
            <span className="tiny faint">Space = next bar · Shift+→ = 5 bars</span>
          </div>
        </div>
        <div className="card tight">
          <div className="section-title">Order log</div>
          <div className="log">
            {sim.events.length === 0 && <span className="faint">Nothing yet. The house rules: anchor, max entry +0.3%, stop ≤ 2%, risk {rupees(RISK_BUDGET)}, trail after a reclaim, out by 15:20.</span>}
            {sim.events.map((e, k) => (
              <div key={k}>
                <span className="t">{eventClock(e)}</span>
                {eventText(e)}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="panel">
        {hint && (
          <div className="hint">
            <strong>Coach:</strong> {hint}
            {hintAction && (
              <div className="mt8">
                <button className="btn sm blue" onClick={hintAction}>
                  {pos ? 'Fill in the new stop' : 'Fill the ticket with these numbers'}
                </button>
              </div>
            )}
          </div>
        )}

        {sim.done && (
          <div className="card">
            <h3>Market closed</h3>
            <p className="muted small">
              {sim.trades.length
                ? `Day result: ${signedRupees(sim.trades.reduce((a, t) => a + t.pnl, 0))} (${rMult(sim.trades.reduce((a, t) => a + t.r, 0))}). The score ignores that number.`
                : 'No trade today. Whether that was right is what the debrief is about.'}
            </p>
            <button className="btn primary lg block mt12" onClick={onDebrief}>
              See the debrief →
            </button>
          </div>
        )}

        {showTicket && (
          <div className="card">
            <div className="row between">
              <h3 style={{ margin: 0 }}>{editing ? 'Modify order' : 'Order ticket'}</h3>
              <span className="pill">Buy-stop · {sim.attempts}/{HOUSE.maxAttempts} attempts used</span>
            </div>
            {sim.revealed === 0 ? (
              <p className="small muted mt8">Orders open after the first minute prints.</p>
            ) : (
              <div className="col mt12">
                <div className="row gap6" style={{ alignItems: 'flex-end' }}>
                  <div className="field grow">
                    <label>Trigger (buy above)</label>
                    <input className="input" inputMode="decimal" value={ticket.trigger} onChange={(e) => setTicket({ ...ticket, trigger: e.target.value })} placeholder="e.g. high + 0.05" />
                  </div>
                  <button className={`btn sm ${pick === 'trigger' ? 'on' : ''}`} onClick={() => setPick(pick === 'trigger' ? null : 'trigger')} title="Click a bar on the chart">
                    Pick
                  </button>
                </div>
                <div className="row between small">
                  <span className="muted">Max entry (trigger + 0.3%)</span>
                  <span className="num">{trigOk ? `₹${price(maxE)}` : '—'}</span>
                </div>
                <div className="row gap6" style={{ alignItems: 'flex-end' }}>
                  <div className="field grow">
                    <label>Stop</label>
                    <input className={`input ${!stopOk ? 'err' : ''}`} inputMode="decimal" value={ticket.stop} onChange={(e) => setTicket({ ...ticket, stop: e.target.value })} placeholder="below the setup low" />
                  </div>
                  <button className={`btn sm ${pick === 'stop' ? 'on' : ''}`} onClick={() => setPick(pick === 'stop' ? null : 'stop')}>
                    Pick
                  </button>
                </div>
                <div className="row between">
                  <span className="small muted">Stop type</span>
                  <div className="seg">
                    <button className={ticket.stopType === 'SLM' ? 'on' : ''} onClick={() => setTicket({ ...ticket, stopType: 'SLM' })} title="Stop-loss market: always fills, maybe worse than your price">
                      SL-M
                    </button>
                    <button className={ticket.stopType === 'SLL' ? 'on' : ''} onClick={() => setTicket({ ...ticket, stopType: 'SLL' })} title="Stop-loss limit: may not fill at all if price gaps through">
                      SL-L
                    </button>
                  </div>
                </div>
                <div className="row gap6" style={{ alignItems: 'flex-end' }}>
                  <div className="field grow">
                    <label>Quantity (shares)</label>
                    <input className="input" inputMode="numeric" value={ticket.qty} onChange={(e) => setTicket({ ...ticket, qty: e.target.value.replace(/[^0-9]/g, '') })} />
                  </div>
                  <button className="btn sm" disabled={!sz} onClick={() => sz && setTicket({ ...ticket, qty: String(sz.q) })} title="Risk budget ÷ (max entry − stop + slippage), capped at 25%">
                    Size it
                  </button>
                </div>
                <div className="row between">
                  <span className="small muted">Objective</span>
                  <div className="seg">
                    <button className={ticket.objective === 'day' ? 'on' : ''} onClick={() => setTicket({ ...ticket, objective: 'day' })}>
                      Day trade
                    </button>
                    <button disabled={!sc.allowCarry} className={ticket.objective === 'carry' ? 'on' : ''} onClick={() => setTicket({ ...ticket, objective: 'carry' })} title={sc.allowCarry ? '' : 'Beginners trade intraday only'}>
                      Carry
                    </button>
                  </div>
                </div>
                <div className="readout">
                  <span className="muted">Planned risk</span>
                  <span className={`v ${risk !== null && risk > RISK_BUDGET * 1.03 ? 'bad' : ''}`}>
                    {risk === null ? (stopV === null && trigOk ? 'Unlimited' : '—') : `${rupees(risk)} · ${pct(risk / HOUSE.account, 2)}`}
                  </span>
                  <span className="muted">Stop distance</span>
                  <span className={`v ${stopPct !== null && stopPct > 0.0201 ? 'warn' : ''}`}>{stopPct === null ? '—' : pct(stopPct, 2)}</span>
                  <span className="muted">Position value</span>
                  <span className={`v ${posValue !== null && posValue > HOUSE.account * HOUSE.capPct * 1.02 ? 'bad' : ''}`}>
                    {posValue === null ? '—' : `${rupees(posValue)} · ${pct(posValue / HOUSE.account, 0)}`}
                  </span>
                  <span className="muted">Max size</span>
                  <span className="v">{sz ? `${sz.q} (${sz.binding === 'cap' ? '25% cap' : 'risk budget'})` : '—'}</span>
                </div>
                {warnings.map((w, k) => (
                  <div key={k} className={`small ${w.level === 'bad' ? 'bad' : w.level === 'warn' ? 'warn' : 'muted'}`}>
                    {w.level === 'bad' ? '⛔ ' : '⚠ '}
                    {w.text}
                  </div>
                ))}
                <div className="row">
                  <button className="btn primary grow" disabled={!ticketValid} onClick={submit}>
                    {editing ? 'Update order' : 'Place buy-stop'}
                  </button>
                  {editing ? (
                    <button className="btn" onClick={() => setEditing(false)}>
                      Keep old
                    </button>
                  ) : (
                    <button className="btn" onClick={() => setSim((s) => pass(s))} title="End the day without a trade">
                      Done today
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {order && !editing && (
          <div className="card">
            <div className="row between">
              <h3 style={{ margin: 0 }}>Working order</h3>
              <span className={`pill ${order.triggered ? 'warn' : 'blue'}`}>{order.triggered ? 'Triggered · resting at max' : 'Waiting for trigger'}</span>
            </div>
            <dl className="kv mt12">
              <dt>Buy-stop</dt>
              <dd>₹{price(order.trigger)}</dd>
              <dt>Max entry</dt>
              <dd>₹{price(order.maxEntry)}</dd>
              <dt>Stop ({order.stopType === 'SLM' ? 'SL-M' : 'SL-L'})</dt>
              <dd>{order.stop === null ? <span className="bad">None</span> : `₹${price(order.stop)}`}</dd>
              <dt>Quantity</dt>
              <dd>{order.qty}</dd>
            </dl>
            <div className="row mt12">
              <button
                className="btn grow"
                onClick={() => {
                  setTicket({ trigger: order.trigger.toFixed(2), stop: order.stop === null ? '' : order.stop.toFixed(2), qty: String(order.qty), stopType: order.stopType, objective: order.objective })
                  setEditing(true)
                }}
              >
                Modify
              </button>
              <button className="btn danger grow" onClick={() => setSim((s) => cancel(s))}>
                Cancel
              </button>
            </div>
          </div>
        )}

        {pos && (
          <div className="card">
            <div className="row between">
              <h3 style={{ margin: 0 }}>Position</h3>
              <span className={`pill ${unr >= 0 ? 'good' : 'bad'}`}>
                {signedRupees(unr)} · {rMult(unr / pos.R0)}
              </span>
            </div>
            <dl className="kv mt12">
              <dt>Holding</dt>
              <dd>
                {pos.qty} @ ₹{price(pos.avg)}
              </dd>
              <dt>Last</dt>
              <dd>{last ? `₹${price(last.c)}` : '—'}</dd>
              <dt>Stop</dt>
              <dd>
                {pos.stop === null ? <span className="bad">None</span> : `₹${price(pos.stop)} (${pos.stopType === 'SLM' ? 'SL-M' : 'SL-L'})`}
                {pos.restingStop && <span className="warn"> · resting</span>}
              </dd>
              <dt>At risk to stop</dt>
              <dd>{pos.stop === null || !last ? '—' : rupees(Math.max(0, (last.c - pos.stop) * pos.qty))}</dd>
            </dl>
            {unr > pos.R0 * 2 && <p className="tiny warn mt8">Open profit is risk: {rupees((last!.c - (pos.stop ?? 0)) * pos.qty)} could still go back to the stop.</p>}
            <div className="divider" />
            <div className="row gap6" style={{ alignItems: 'flex-end' }}>
              <div className="field grow">
                <label>Move stop to</label>
                <input className="input" inputMode="decimal" value={newStop} onChange={(e) => setNewStop(e.target.value)} />
              </div>
              <button
                className="btn"
                onClick={() => {
                  const v = newStop.trim() === '' ? null : roundTick(parseFloat(newStop))
                  if (v !== null && (!Number.isFinite(v) || (last && v >= last.c))) return
                  setSim((s) => setStop(s, v))
                }}
              >
                Set stop
              </button>
            </div>
            {(() => {
              const v = parseFloat(newStop)
              if (pos.stop !== null && Number.isFinite(v) && v < pos.stop - TICK / 2) return <p className="tiny bad mt8">⛔ Lowering a stop is a rule breach. It zeroes the trade.</p>
              if (last && Number.isFinite(v) && v >= last.c) return <p className="tiny warn mt8">A stop must sit below the last price.</p>
              return null
            })()}
            <div className="row mt12">
              <button className="btn grow" onClick={() => setSim((s) => requestExit(s, sc))} disabled={sim.pendingExit}>
                {sim.pendingExit ? 'Exit pending…' : unr > 0 ? `Book ${rupees(unr)} profit` : `Exit now (${signedRupees(unr)})`}
              </button>
            </div>
            <div className="row gap6 mt8" style={{ alignItems: 'flex-end' }}>
              <div className="field grow">
                <label>Buy more (shares)</label>
                <input className="input" inputMode="numeric" value={addQty} onChange={(e) => setAddQty(e.target.value.replace(/[^0-9]/g, ''))} />
              </div>
              <button
                className="btn"
                disabled={!addQty || sim.pendingExit}
                onClick={() => {
                  setSim((s) => requestAdd(s, parseInt(addQty, 10)))
                  setAddQty('')
                }}
              >
                Add
              </button>
            </div>
            {sim.pendingAdd > 0 && <p className="tiny muted mt8">Add of {sim.pendingAdd} fills at the next open.</p>}
            {li >= 345 && (
              <label className="row mt12 small" style={{ cursor: 'pointer' }}>
                <input type="checkbox" className="check" checked={sim.carry} onChange={(e) => setSim((s) => setCarry(s, sc, e.target.checked))} />
                Hold overnight instead of squaring off at 15:20
              </label>
            )}
          </div>
        )}

        {firstPlan && (
          <div className="plan-locked">
            <div className="section-title" style={{ marginBottom: 4 }}>
              Your plan · locked at {clock(firstPlan.idx + 1)}
            </div>
            Buy above ₹{price(firstPlan.order.trigger)} (max ₹{price(firstPlan.order.maxEntry)}), stop {firstPlan.order.stop === null ? 'none' : `₹${price(firstPlan.order.stop)}`},{' '}
            {firstPlan.order.qty} shares, {firstPlan.order.objective === 'day' ? 'day trade' : 'carry'}. Planned risk{' '}
            {firstPlan.order.stop === null ? 'unlimited' : rupees(plannedRisk(firstPlan.order.qty, firstPlan.order.maxEntry, firstPlan.order.stop))}.
          </div>
        )}
      </div>
    </div>
  )
}

// ───────────────────────────── Debrief

function Debrief({ sc, sim, prep, chips, onDone, continueLabel }: { sc: DayScenario; sim: SimState; prep: PrepCall; chips: FactTag[]; onDone: (r: DayResult) => void; continueLabel: string }) {
  const grade = useMemo(() => gradeDay(sc, sim, prep, chips), [sc, sim, prep, chips])
  const quiz = useMemo(() => buildReview(grade, sc.seed), [grade, sc.seed])
  const [mistake, setMistake] = useState<LeakId | 'none' | null>(null)
  const [again, setAgain] = useState<'yes' | 'no' | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [view, setView] = useState<'hour' | 'day'>('hour')
  const review = submitted ? scoreReview(quiz, mistake, again) : null
  const final = review ? finalScore(grade, review.score) : null
  const h = grade.house
  const ob = grade.openBuyer
  const bars = sc.intraday

  const markers: Marker[] = [...tradeMarkers(sim, C.you, 'You')]
  const paths: StepPath[] = [...stopPaths(sim, C.you)]
  if (h.status === 'filled') {
    markers.push({ idx: h.entryIdx!, price: h.entry!, color: C.house, kind: 'buy', label: `House bought ₹${price(h.entry!)}` })
    markers.push({ idx: h.exitIdx!, price: h.exit!, color: C.house, kind: 'sell', label: `House sold ₹${price(h.exit!)} (${rMult(h.r!)})` })
    paths.push({ points: h.stops!.map((q) => ({ idx: q.idx, price: q.stop })), until: h.exitIdx!, color: C.house, label: 'House stop' })
  }
  markers.push({ idx: 0, price: ob.entry!, color: C.openBuyer, kind: 'buy', label: `Open buyer bought ₹${price(ob.entry!)}` })
  markers.push({ idx: ob.exitIdx!, price: ob.exit!, color: C.openBuyer, kind: 'sell', label: `Open buyer sold ₹${price(ob.exit!)} (${rMult(ob.r!)})` })
  const lastAction = Math.max(
    ...sim.trades.map((t) => Math.min(t.exitIdx, HOUSE.lastIdx)),
    h.exitIdx ?? 0,
    sim.position ? sim.revealed : 0,
  )
  const hourTo = Math.min(HOUSE.lastIdx, Math.max(59, h.status === 'filled' ? Math.min(h.exitIdx! + 5, 120) : 59, lastAction < 120 ? lastAction + 5 : 59))

  const outcome = (label: string, color: string, filled: boolean, r: number | undefined, pnl: number | undefined, note: string) => (
    <div className="stat" style={{ borderLeft: `3px solid ${color}`, paddingLeft: 10 }}>
      <span className="k">{label}</span>
      <span className="v">{filled && r !== undefined ? rMult(r) : 'No trade'}</span>
      <span className="tiny faint">{filled && pnl !== undefined ? signedRupees(pnl) : note}</span>
    </div>
  )

  return (
    <div className="col gap16">
      {grade.gated && (
        <div className="banner-gate">
          <h3>Rule breach: this trade scores 0</h3>
          <p className="small mt8">
            {grade.gates.map((g) => g.replace(/_/g, ' ')).join(', ')}. On a real desk these end the conversation, whatever the P&amp;L says. The rest of the report still shows what you did well.
          </p>
        </div>
      )}
      <div className="room">
        <div className="col gap16">
          <div className="card">
            <div className="row gap24 wrap">
              <div>
                <div className="section-title">Process score</div>
                <div className="scorebig">
                  {final !== null ? final : grade.gated ? 0 : grade.preReview}
                  <small>/ {final !== null ? 100 : 90}</small>
                </div>
                <div className="tiny faint mt8">{final === null ? 'Review below adds up to 10.' : 'Final, including your review.'}</div>
              </div>
              <div className="grow" style={{ minWidth: 260 }}>
                <AreaBars areas={grade.areas} review={review?.score ?? null} />
              </div>
            </div>
            <div className="divider" />
            <div className="section-title">Outcome · shown, never scored</div>
            <div className="stats">
              {outcome('You', C.you, grade.filled, grade.r, grade.pnl, prep === 'pass' ? 'Passed at 9:08' : grade.traded ? 'Order never filled' : 'Stayed out')}
              {outcome('House playbook', C.house, h.status === 'filled', h.r, h.pnl, { missed: 'Missed: ran past max', no_setup: 'No setup formed', no_fill: 'Never triggered', skipped: 'Skipped at 9:08', filled: '' }[h.status])}
              {outcome('Open buyer', C.openBuyer, true, ob.r, ob.pnl, '')}
            </div>
          </div>
          <div className="card chart-card">
            <div className="chart-tabs">
              <ChartLegend
                items={[
                  { color: C.you, label: 'You' },
                  { color: C.house, label: 'House playbook' },
                  { color: C.openBuyer, label: 'Open buyer' },
                  { color: '#8a94a0', label: 'Stops (dashed)', dash: true },
                ]}
              />
              <span className="grow" />
              <div className="seg">
                <button className={view === 'hour' ? 'on' : ''} onClick={() => setView('hour')}>
                  Morning
                </button>
                <button className={view === 'day' ? 'on' : ''} onClick={() => setView('day')}>
                  Full day
                </button>
              </div>
            </div>
            <CandleChart bars={bars} from={0} to={view === 'hour' ? hourTo : HOUSE.lastIdx} height={380} markers={markers} paths={paths} xLabel={clock} xTickEvery={view === 'hour' ? 10 : 30} ariaLabel="The full day with every trader's entries and exits" />
          </div>
          <div className="grid2">
            {grade.areas.map((a) => (
              <div key={a.key} className="card">
                <div className="row between">
                  <h3 style={{ margin: 0 }}>{a.label}</h3>
                  <span className="num muted">
                    {a.score}/{a.max}
                  </span>
                </div>
                <div className="mt8">
                  {a.lines.map((l, k) => (
                    <LineItem key={k} line={l} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="panel">
          <Coach point={grade.coach} />
          <div className="card">
            <h3>Review · 10 points</h3>
            <p className="small muted">Name your main mistake honestly, then judge the decision, not the result.</p>
            <div className="section-title mt12">1. What was the main mistake?</div>
            <div className="col gap6">
              {quiz.options.map((o) => {
                const right = submitted && quiz.correctMistakes.includes(o.id)
                const wrong = submitted && mistake === o.id && !right
                return (
                  <button key={o.id} className={`choice ${mistake === o.id ? 'sel' : ''} ${right ? 'right' : ''} ${wrong ? 'wrong' : ''}`} disabled={submitted} onClick={() => setMistake(o.id)}>
                    {o.label}
                  </button>
                )
              })}
            </div>
            <div className="section-title mt12">2. Knowing only what you knew then, would you make this exact decision again?</div>
            <div className="row">
              {(['yes', 'no'] as const).map((v) => (
                <button
                  key={v}
                  className={`choice ${again === v ? 'sel' : ''} ${submitted && quiz.againCorrect === v ? 'right' : ''} ${submitted && again === v && quiz.againCorrect !== v ? 'wrong' : ''}`}
                  disabled={submitted}
                  onClick={() => setAgain(v)}
                  style={{ textAlign: 'center' }}
                >
                  {v === 'yes' ? 'Yes' : 'No'}
                </button>
              ))}
            </div>
            {!submitted ? (
              <button className="btn primary block mt12" disabled={mistake === null || again === null} onClick={() => setSubmitted(true)}>
                Submit review
              </button>
            ) : (
              <div className="mt12">
                {review!.lines.map((l, k) => (
                  <LineItem key={k} line={l} />
                ))}
              </div>
            )}
          </div>
          {submitted && sc.reveal && (
            <div className="card" style={{ borderColor: 'rgba(242,166,0,0.4)' }}>
              <div className="section-title">From the videos</div>
              <h3>{sc.reveal.title}</h3>
              <p className="small muted">{sc.reveal.body}</p>
              <Refs ids={sc.reveal.refs} />
            </div>
          )}
          {submitted && (
            <button className="btn primary lg block" onClick={() => onDone({ score: final!, gated: grade.gated, grade, sim, prep, review: review!.score })}>
              {continueLabel} →
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
