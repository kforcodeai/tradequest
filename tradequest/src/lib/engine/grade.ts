import type { DayScenario, FactTag } from '../types'
import type { RefId } from '../refs'
import { TICK, rMult, pct } from '../format'
import { FACTS } from '../playbook'
import { Rng } from '../rng'
import { FACT_REFS, LEAKS, type LeakId } from './leaks'
import { runHouse, runOpenBuyer, trailAt, type GhostTrade } from './house'
import { sizeFor } from './sizing'
import type { ArmSnapshot, OrderInput, SimState } from './sim'

export type AreaKey = 'selection' | 'risk' | 'execution' | 'management' | 'review'

export interface Line {
  text: string
  good: boolean
  refs?: RefId[]
}

export interface Area {
  key: AreaKey
  label: string
  score: number
  max: number
  lines: Line[]
}

export interface CoachPoint {
  title: string
  text: string
  refs: RefId[]
  school: 'framework' | 'execution'
}

export interface Grade {
  gates: LeakId[]
  leaks: LeakId[]
  areas: Area[]
  preReview: number
  gated: boolean
  coach: CoachPoint
  traded: boolean
  filled: boolean
  missedValid: boolean
  pnl: number
  r: number
  house: GhostTrade
  openBuyer: GhostTrade
}

export type PrepCall = 'watch' | 'pass'

function jaccard(a: Set<string>, b: Set<string>): number {
  const inter = [...a].filter((x) => b.has(x)).length
  const uni = new Set([...a, ...b]).size
  return uni === 0 ? 1 : inter / uni
}

export function gradeDay(sc: DayScenario, sim: SimState, prep: PrepCall, chips: FactTag[]): Grade {
  const bars = sc.intraday
  const house = runHouse(sc)
  const openBuyer = runOpenBuyer(sc)
  const ev = sim.events
  const fills = ev.filter((e) => e.type === 'fill')
  const filled = fills.length > 0
  const traded = ev.some((e) => e.type === 'arm')
  const houseValid = sc.stockValid && house.status === 'filled'
  const gates = new Set<LeakId>()
  const leaks = new Set<LeakId>()

  // The order that produced each fill: the last arm/modify before it.
  const orderBefore = (idx: number): { order: OrderInput; snap: ArmSnapshot } | null => {
    let found: { order: OrderInput; snap: ArmSnapshot } | null = null
    for (const e of ev) {
      if ((e.type === 'arm' || e.type === 'modify') && e.idx < idx) found = { order: e.order, snap: e.snap }
    }
    return found
  }
  const lastArmed = (() => {
    let f: { order: OrderInput; snap: ArmSnapshot } | null = null
    for (const e of ev) if (e.type === 'arm' || e.type === 'modify') f = { order: e.order, snap: e.snap }
    return f
  })()

  const firstFill = fills[0]
  const graded = firstFill ? orderBefore(firstFill.idx) : lastArmed

  for (const f of fills) {
    const ob = orderBefore(f.idx)
    if (!ob) continue
    if (ob.order.stop === null) gates.add('no_stop')
    else {
      const qMax = sizeFor(ob.order.maxEntry, ob.order.stop).q
      if (ob.order.qty > qMax * 1.02 + 1) gates.add('oversize')
      else if (ob.order.qty < qMax * 0.8) leaks.add('undersize')
      if ((ob.snap.stopPct ?? 0) > 0.0201) leaks.add('wide_stop')
      if (!Number.isNaN(ob.snap.setupLow) && ob.order.stop > ob.snap.setupLow + TICK / 2) leaks.add('noise_stop')
    }
    if (!ob.snap.anchored) leaks.add('chase')
  }

  for (const e of ev) {
    if (e.type === 'stop_change') {
      if (e.to === null || (e.from !== null && e.to < e.from)) gates.add('lowered_stop')
      else if (e.from !== null && e.to > e.from && e.to >= e.entry - TICK && e.from !== null) {
        const allowed = trailAt(bars, e.fillIdx, e.entry, e.from, e.idx)
        const initial = sim.trades.find((t) => t.entryIdx === e.fillIdx)?.initialStop ?? e.from
        const allowedFromStart = trailAt(bars, e.fillIdx, e.entry, initial, e.idx)
        if (e.to > Math.max(allowed, allowedFromStart) + TICK / 2) leaks.add('early_trail')
      }
    }
    if (e.type === 'exit_request') {
      if (e.unrealized > 0 && e.idx < 345) leaks.add('impulse_exit')
      else if (e.unrealized <= 0) leaks.add('cut_early')
    }
    if (e.type === 'add') {
      if (e.price < e.avgBefore) gates.add('avg_down')
      else leaks.add('unplanned_add')
    }
    if (e.type === 'carry' && e.on && e.objective === 'day') {
      const carried = sim.trades.some((t) => t.reason === 'carry' || t.reason === 'gap')
      if (carried) {
        if (e.unrealized < 0) gates.add('hope_carry')
        else leaks.add('carry_undeclared')
      }
    }
  }

  const missedValid = houseValid && !filled
  if (missedValid) leaks.add('missed_valid')
  const tradedInvalid = !sc.stockValid && filled
  if (tradedInvalid) leaks.add('traded_invalid')

  // ── Selection (25)
  const sel: Line[] = []
  let prepPts = 0
  if (sc.stockValid && prep === 'watch') {
    prepPts = 10
    sel.push({ text: 'Put a qualified stock on watch.', good: true })
  } else if (!sc.stockValid && prep === 'pass') {
    prepPts = 10
    sel.push({ text: `Passed at 9:08: ${sc.stockIssues.join('; ')}.`, good: true, refs: issueRefs(sc) })
  } else if (!sc.stockValid && prep === 'watch') {
    prepPts = 5
    sel.push({ text: `Watched a stock that fails the screen (${sc.stockIssues.join('; ')}). Watching is fine; trading it is not.`, good: false, refs: issueRefs(sc) })
  } else {
    sel.push({ text: 'Passed on a stock that met every screen rule.', good: false, refs: ['DD P5-R20'] })
  }
  const chipSet = new Set<string>(chips)
  const factSet = new Set<string>(sc.facts)
  const jac = jaccard(chipSet, factSet)
  const chipPts = Math.round(jac * 10)
  const missedFacts = sc.facts.filter((f) => !chipSet.has(f)).map((f) => FACTS[f].label)
  const wrongChips = chips.filter((c) => !factSet.has(c)).map((c) => FACTS[c].label)
  sel.push({
    text:
      jac === 1
        ? 'Read the evidence exactly right.'
        : `Evidence read ${Math.round(jac * 100)}% right.${missedFacts.length ? ` Missed: ${missedFacts.join(', ')}.` : ''}${wrongChips.length ? ` Not true here: ${wrongChips.join(', ')}.` : ''}`,
    good: jac >= 0.8,
  })
  const qualPts = tradedInvalid ? 0 : 5
  if (tradedInvalid) sel.push({ text: 'Traded a stock that fails the screen.', good: false, refs: LEAKS.traded_invalid.refs })

  // ── Execution (20)
  const exe: Line[] = []
  const firstSnap = firstFill ? orderBefore(firstFill.idx)?.snap : undefined
  const anchored = firstSnap?.anchored ?? false
  let exePts = 0
  if (houseValid) {
    if (filled) {
      exePts = anchored ? 20 : 8
      exe.push(
        anchored
          ? { text: 'Entry anchored to a pause near the high (or a red first bar).', good: true, refs: ['MC P4-R29'] }
          : { text: 'Entry not anchored to a pause: you bought a move in motion.', good: false, refs: LEAKS.chase.refs },
      )
    } else if (traded) {
      exePts = 12
      exe.push({ text: 'You prepared an order but it never filled. The house order did.', good: false, refs: ['MC P4-R34'] })
    } else {
      exe.push({ text: 'A valid setup formed and you didn’t take it.', good: false, refs: LEAKS.missed_valid.refs })
    }
  } else if (sc.stockValid) {
    if (!filled) {
      exePts = 20
      exe.push({ text: house.status === 'no_setup' ? 'No anchor formed and you didn’t force one.' : `${house.reason} You stayed out.`, good: true, refs: ['MC P5-R28'] })
    } else if (anchored) {
      exePts = 14
      exe.push({ text: 'You found your own anchored setup where the house had none. Acceptable.', good: true })
    } else {
      exePts = 4
      exe.push({ text: 'No valid anchor existed and you bought anyway.', good: false, refs: LEAKS.chase.refs })
    }
  } else {
    exePts = filled ? 4 : 20
    exe.push(filled ? { text: 'Traded a name that fails the screen.', good: false, refs: issueRefs(sc) } : { text: 'Stayed out of a stock that fails the screen.', good: true })
  }

  // ── Risk (30)
  const rsk: Line[] = []
  let rskPts = 0
  if (graded) {
    const o = graded.order
    if (o.stop === null) {
      rsk.push({ text: 'No stop on the order.', good: false, refs: LEAKS.no_stop.refs })
    } else {
      const sp = graded.snap.stopPct ?? 1
      const stopPts = sp <= 0.0201 ? 10 : sp <= 0.025 ? 5 : 0
      rsk.push({ text: `Stop ${pct(sp, 2)} from the maximum entry${sp <= 0.0201 ? ' — inside the 2% limit.' : ' — wider than the 2% limit.'}`, good: sp <= 0.0201, refs: ['MC P7-R29'] })
      const noise = !Number.isNaN(graded.snap.setupLow) && o.stop > graded.snap.setupLow + TICK / 2
      const anchorPts = noise ? 0 : 5
      rsk.push(noise ? { text: 'Stop sits inside the setup’s range, where ordinary noise reaches.', good: false, refs: LEAKS.noise_stop.refs } : { text: 'Stop below the low that proves the idea wrong.', good: true })
      const qMax = sizeFor(o.maxEntry, o.stop).q
      let sizePts = 15
      if (o.qty > qMax * 1.02 + 1) {
        sizePts = 0
        rsk.push({ text: `${o.qty} shares is above the ${qMax} that fit the risk budget and the 25% cap.`, good: false, refs: LEAKS.oversize.refs })
      } else if (o.qty < qMax * 0.5) {
        sizePts = 5
        rsk.push({ text: `${o.qty} shares is well under the ${qMax} the plan allows.`, good: false, refs: LEAKS.undersize.refs })
      } else if (o.qty < qMax * 0.8) {
        sizePts = 9
        rsk.push({ text: `${o.qty} shares is under the ${qMax} the plan allows.`, good: false, refs: LEAKS.undersize.refs })
      } else {
        rsk.push({ text: `${o.qty} shares fits the budget (max ${qMax}).`, good: true, refs: ['MC P4-R36'] })
      }
      rskPts = stopPts + anchorPts + sizePts
    }
  } else if (missedValid) {
    rsk.push({ text: 'Not tested: you didn’t take the trade.', good: false })
  } else {
    rskPts = 30
    rsk.push({ text: 'No risk taken where none was due.', good: true })
  }

  // ── Management (15)
  const mgt: Line[] = []
  let mgtPts = 15
  if (filled) {
    const ded: [LeakId, number, string][] = [
      ['impulse_exit', 8, 'Exited a winner by hand before the trail rule said so.'],
      ['cut_early', 4, 'Exited before your stop on nerves.'],
      ['early_trail', 5, 'Raised the stop before a pullback was reclaimed.'],
      ['unplanned_add', 3, 'Added to the position outside the plan.'],
      ['carry_undeclared', 5, 'Carried overnight without declaring it before entry.'],
    ]
    for (const [id, pts, text] of ded) {
      if (leaks.has(id)) {
        mgtPts -= pts
        mgt.push({ text, good: false, refs: LEAKS[id].refs })
      }
    }
    for (const g of ['lowered_stop', 'avg_down', 'hope_carry'] as LeakId[]) {
      if (gates.has(g)) mgt.push({ text: LEAKS[g].label + '.', good: false, refs: LEAKS[g].refs })
    }
    if (!mgt.length) mgt.push({ text: 'Managed by the plan: stop respected, no impulse moves.', good: true, refs: ['MC P7-R16'] })
    mgtPts = Math.max(0, mgtPts)
  } else if (missedValid) {
    mgtPts = 0
    mgt.push({ text: 'Not tested: nothing to manage.', good: false })
  } else {
    mgt.push({ text: 'Nothing to manage.', good: true })
  }

  const areas: Area[] = [
    { key: 'selection', label: 'Selection', score: prepPts + chipPts + qualPts, max: 25, lines: sel },
    { key: 'risk', label: 'Risk', score: rskPts, max: 30, lines: rsk },
    { key: 'execution', label: 'Execution', score: exePts, max: 20, lines: exe },
    { key: 'management', label: 'Management & exit', score: mgtPts, max: 15, lines: mgt },
  ]
  const preReview = areas.reduce((s, a) => s + a.score, 0)
  const pnl = sim.trades.reduce((s, t) => s + t.pnl, 0)
  const r = sim.trades.reduce((s, t) => s + t.r, 0)
  const gList = [...gates]
  const lList = [...leaks]
  return {
    gates: gList,
    leaks: lList,
    areas,
    preReview,
    gated: gList.length > 0,
    coach: pickCoach(sc, gList, lList, filled, r, house),
    traded,
    filled,
    missedValid,
    pnl,
    r,
    house,
    openBuyer,
  }
}

function issueRefs(sc: DayScenario): RefId[] {
  const out: RefId[] = []
  for (const f of sc.facts) for (const r of FACT_REFS[f] ?? []) if (!out.includes(r)) out.push(r)
  return out.slice(0, 3)
}

const ORDER: LeakId[] = [
  'no_stop',
  'oversize',
  'lowered_stop',
  'avg_down',
  'hope_carry',
  'traded_invalid',
  'missed_valid',
  'chase',
  'wide_stop',
  'impulse_exit',
  'early_trail',
  'undersize',
  'noise_stop',
  'carry_undeclared',
  'cut_early',
  'unplanned_add',
]

function pickCoach(sc: DayScenario, gates: LeakId[], leaks: LeakId[], filled: boolean, r: number, house: GhostTrade): CoachPoint {
  const all = [...gates, ...leaks]
  const top = ORDER.find((id) => all.includes(id))
  if (top) {
    const d = LEAKS[top]
    const school: CoachPoint['school'] = ['missed_valid', 'traded_invalid', 'undersize', 'oversize'].includes(top) ? 'framework' : 'execution'
    let extra = ''
    if (top === 'traded_invalid') extra = ` Here: ${sc.stockIssues.join('; ')}.`
    if (top === 'missed_valid' && house.r !== undefined) extra = ` The house trade made ${rMult(house.r)} today, but the lesson holds even on days it loses.`
    return { title: d.gate ? `Rule breach: ${d.label}` : d.label, text: d.why + extra, refs: d.refs, school }
  }
  if (!sc.stockValid) {
    return {
      title: 'Right pass',
      text: `It failed the screen because ${sc.stockIssues.join('; ')}. Passing is a position too.`,
      refs: issueRefs(sc),
      school: 'framework',
    }
  }
  if (!filled) {
    return {
      title: 'No anchor, no trade',
      text: `${house.reason} Missed is missed: tomorrow brings another gap.`,
      refs: ['MC P5-R28', 'MC P6-R4'],
      school: 'execution',
    }
  }
  if (r < -0.3) {
    return {
      title: 'A good trade that lost',
      text: 'Everything here was by the book, and it still lost. That is the job: most attempts lose or scratch, and the few winners pay for them. Same plan, same size, next time.',
      refs: ['MC P6-R17', 'DD P5-R18'],
      school: 'framework',
    }
  }
  if (r < 0.5) {
    return {
      title: 'A scratch, done right',
      text: 'The trail protected you when the push faded. Scratches are where this strategy’s edge hides: small losses, small wins, waiting for the big one.',
      refs: ['DD P5-R18', 'MC P6-R17'],
      school: 'execution',
    }
  }
  return {
    title: 'By the book',
    text: 'An anchor close to demand, a stop that could breathe, and a trail that only moved after a reclaim. Note how little you had to do once the plan was set.',
    refs: ['MC P4-R29', 'MC P7-R16'],
    school: 'execution',
  }
}

// ── Review (10): answered after seeing the outcome.

export interface ReviewQuiz {
  options: { id: LeakId | 'none'; label: string }[]
  correctMistakes: (LeakId | 'none')[]
  againCorrect: 'yes' | 'no'
}

export function buildReview(g: Grade, seed: number): ReviewQuiz {
  const detected: (LeakId | 'none')[] = g.gates.length || g.leaks.length ? [...g.gates, ...g.leaks] : ['none']
  const rng = new Rng(seed + 99)
  const pool = (Object.keys(LEAKS) as LeakId[]).filter(
    (k) => !detected.includes(k) && !['revenge', 'skip_after_losses'].includes(k),
  )
  const distract = rng.shuffle(pool).slice(0, detected[0] === 'none' ? 3 : Math.max(2, 4 - detected.length))
  const ids = rng.shuffle([...detected.filter((d) => d !== 'none'), ...distract]) as (LeakId | 'none')[]
  ids.push('none')
  return {
    options: ids.map((id) => ({ id, label: id === 'none' ? 'No rule broken' : LEAKS[id].label })),
    correctMistakes: detected,
    againCorrect: !g.gated && g.preReview >= 63 ? 'yes' : 'no',
  }
}

export function scoreReview(q: ReviewQuiz, mistake: LeakId | 'none' | null, again: 'yes' | 'no' | null): { score: number; lines: Line[] } {
  const lines: Line[] = []
  let score = 0
  if (mistake !== null) {
    if (q.correctMistakes.includes(mistake)) {
      score += 6
      lines.push({ text: 'Named the main mistake honestly.', good: true, refs: ['DD P2-R26'] })
    } else {
      lines.push({
        text: `The engine saw: ${q.correctMistakes.map((m) => (m === 'none' ? 'no rule broken' : LEAKS[m].label)).join(', ')}.`,
        good: false,
        refs: ['DD P2-R26'],
      })
    }
  }
  if (again !== null) {
    if (again === q.againCorrect) {
      score += 4
      lines.push({ text: 'Judged the decision by its process, not its outcome.', good: true, refs: ['MC P6-R17'] })
    } else {
      lines.push({
        text:
          q.againCorrect === 'yes'
            ? 'This decision was sound. Judge it by what you knew then, not by how it turned out.'
            : 'This decision broke the plan. A good outcome doesn’t make it repeatable.',
        good: false,
        refs: ['MC P6-R17', 'DD P5-R21'],
      })
    }
  }
  return { score, lines }
}

export function finalScore(g: Grade, review: number): number {
  return g.gated ? 0 : g.preReview + review
}
