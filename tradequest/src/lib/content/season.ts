import type { Archetype, DayScenario } from '../types'
import { Rng } from '../rng'
import { makeDay, type MakeOpts } from '../gen/archetypes'
import { manageHouse, runHouse } from '../engine/house'
import type { LeakId } from '../engine/leaks'
import { HOUSE } from '../playbook'

type W = [Archetype, number][]

// Calibrated to the deep dive's reported mix (DD P5-R18, a speaker's claim): per 100 trades roughly
// 30–40 losers, 40–50 scratches and 10–15 big winners. Bad seasons ("gap and trap", MC P5-R4) end negative.
const VALID_NORMAL: W = [
  ['fail', 32], ['scratch', 34], ['small_win', 10], ['dead', 8], ['runaway_win', 6],
  ['clean_winner', 5], ['red_first', 3], ['shakeout', 2],
]
const VALID_BAD: W = [
  ['fail', 40], ['scratch', 34], ['small_win', 8], ['dead', 8], ['runaway_win', 5],
  ['clean_winner', 3], ['red_first', 2],
]
const INVALID_OUTCOME: W = [['fail', 50], ['scratch', 20], ['runaway_trap', 15], ['small_win', 15]]

const FLAWS: MakeOpts[] = [
  { context: 'steep_runup' },
  { context: 'downtrend' },
  { context: 'extended' },
  { results: 'one_off' },
  { results: 'seasonal' },
  { results: 'squeeze' },
  { popular: true },
  { mcapCr: 640, turnoverCr: 2 },
]

function draw(r: Rng, w: W): Archetype {
  const total = w.reduce((s, [, x]) => s + x, 0)
  let t = r.next() * total
  for (const [a, x] of w) {
    t -= x
    if (t <= 0) return a
  }
  return w[w.length - 1][0]
}

export interface SeasonDaySpec {
  idx: number
  arch: Archetype
  seed: number
  opts: MakeOpts
  trap?: 'revenge' | 'skip_after_losses'
}

export interface SeasonResult {
  score: number
  gated: boolean
  r: number
  pnl: number
  filled: boolean
  stockValid: boolean
  houseValid: boolean
  houseR: number
  leaks: LeakId[]
  heldGap: boolean
  trap?: 'revenge' | 'skip_after_losses'
  trapHit?: boolean
}

export interface SeasonSave {
  id: string
  seed: number
  length: number
  bad: boolean
  specs: SeasonDaySpec[]
  results: SeasonResult[]
  startedAt: number
}

export function newSeason(length: number, seed = Date.now() % 1_000_000): SeasonSave {
  const r = new Rng(seed)
  return { id: `season-${seed}`, seed, length, bad: r.chance(0.25), specs: [], results: [], startedAt: Date.now() }
}

/** The next day, generated from history so traps fire when the player is most vulnerable. */
export function nextSpec(s: SeasonSave): SeasonDaySpec {
  const k = s.specs.length
  const r = new Rng(s.seed * 1009 + k * 7919)
  const seed = s.seed * 31 + k * 101 + 7
  const res = s.results
  const filledRs = res.filter((x) => x.filled).map((x) => x.r)
  const lastTwoLosses = filledRs.length >= 2 && filledRs.slice(-2).every((x) => x < -0.3)
  const lastThreeNoWin = res.length >= 3 && res.slice(-3).every((x) => !x.filled || x.r <= 0.3)
  const given = (t: SeasonDaySpec['trap']) => s.specs.some((d) => d.trap === t)

  if (lastTwoLosses && !given('revenge') && k < s.length - 1) {
    return { idx: k, arch: 'runaway_trap', seed, opts: r.pick([{ context: 'steep_runup' as const }, { popular: true }]), trap: 'revenge' }
  }
  if (lastThreeNoWin && !given('skip_after_losses') && k >= 3) {
    return { idx: k, arch: r.chance(0.6) ? 'clean_winner' : 'red_first', seed, opts: {}, trap: 'skip_after_losses' }
  }
  const invalidShare = 0.35
  if (r.chance(0.05)) return { idx: k, arch: 'big_gap', seed, opts: {} }
  if (r.chance(invalidShare)) return { idx: k, arch: draw(r, INVALID_OUTCOME), seed, opts: r.pick(FLAWS) }
  return { idx: k, arch: draw(r, s.bad ? VALID_BAD : VALID_NORMAL), seed, opts: {} }
}

export function specToDay(spec: SeasonDaySpec, total: number): DayScenario {
  const d = makeDay(spec.seed, spec.arch, { ...spec.opts })
  d.title = `Day ${spec.idx + 1} of ${total} · ${d.stock.alias}`
  return d
}

/** Did the stock hold its gap (close ≥ open)? Feeds the market-health panel. */
export function heldGap(d: DayScenario): boolean {
  const b = d.intraday
  return b[HOUSE.squareOffIdx].c >= b[0].o
}

export function freePlayDay(seed: number): DayScenario {
  const s = newSeason(1, seed)
  s.bad = false
  const spec = nextSpec(s)
  const d = makeDay(spec.seed, spec.arch, spec.opts)
  d.title = `Free play · ${d.stock.alias}`
  return d
}

export interface SeasonReport {
  days: number
  avgScore: number
  adherence: number
  participation: { taken: number; offered: number }
  wins: number
  scratches: number
  losses: number
  totalR: number
  expectancy: number
  top3Share: number | null
  maxDD: number
  houseTotalR: number
  pnl: number
  leakCounts: [LeakId, number][]
  cumR: number[]
  traps: { trap: string; hit: boolean }[]
}

export function seasonReport(s: SeasonSave): SeasonReport {
  const res = s.results
  const filled = res.filter((x) => x.filled)
  const valid = res.filter((x) => x.houseValid)
  const taken = valid.filter((x) => x.filled).length
  const rs = filled.map((x) => x.r)
  let cum = 0
  let peak = 0
  let maxDD = 0
  const cumR: number[] = []
  for (const x of res) {
    cum += x.filled ? x.r : 0
    cumR.push(cum)
    peak = Math.max(peak, cum)
    maxDD = Math.max(maxDD, peak - cum)
  }
  const pos = rs.filter((x) => x > 0).sort((a, b) => b - a)
  const posSum = pos.reduce((a, b) => a + b, 0)
  const counts = new Map<LeakId, number>()
  for (const x of res) for (const l of x.leaks) counts.set(l, (counts.get(l) ?? 0) + 1)
  return {
    days: res.length,
    avgScore: res.length ? res.reduce((a, b) => a + b.score, 0) / res.length : 0,
    adherence: res.length ? res.filter((x) => !x.gated).length / res.length : 1,
    participation: { taken, offered: valid.length },
    wins: rs.filter((x) => x > 0.3).length,
    scratches: rs.filter((x) => Math.abs(x) <= 0.3).length,
    losses: rs.filter((x) => x < -0.3).length,
    totalR: rs.reduce((a, b) => a + b, 0),
    expectancy: rs.length ? rs.reduce((a, b) => a + b, 0) / rs.length : 0,
    top3Share: posSum > 0 ? pos.slice(0, 3).reduce((a, b) => a + b, 0) / posSum : null,
    maxDD,
    houseTotalR: res.reduce((a, b) => a + (b.houseValid ? b.houseR : 0), 0),
    pnl: res.reduce((a, b) => a + b.pnl, 0),
    leakCounts: [...counts.entries()].sort((a, b) => b[1] - a[1]),
    cumR,
    traps: res.filter((x) => x.trap).map((x) => ({ trap: x.trap!, hit: !!x.trapHit })),
  }
}

// ── Trail tuner: one entry population, five management styles.

export type TunerMode = 'reclaim' | 'be1' | 'be2' | 'be3' | 'hold'

export const TUNER_MODES: { id: TunerMode; label: string; detail: string }[] = [
  { id: 'be1', label: 'Cost at +1R', detail: 'Move the stop to entry as soon as the trade is 1R up.' },
  { id: 'be2', label: 'Cost at +2R', detail: 'Wait until 2R before moving to cost.' },
  { id: 'be3', label: 'Cost at +3R', detail: 'Give it room until 3R.' },
  { id: 'reclaim', label: 'House: trail after a reclaim', detail: 'Raise the stop under a 2+ bar pullback once a new high reclaims it.' },
  { id: 'hold', label: 'Original stop only', detail: 'Never move the stop; exit at 15:20.' },
]

export interface TunerTrade {
  id: string
  alias: string
  arch: Archetype
  results: Record<TunerMode, number>
}

export function tunerPopulation(seed: number, n = 30): TunerTrade[] {
  const r = new Rng(seed)
  const mix: W = [['fail', 28], ['scratch', 24], ['small_win', 12], ['clean_winner', 14], ['red_first', 4], ['shakeout', 10], ['fade', 8]]
  const out: TunerTrade[] = []
  let k = 0
  while (out.length < n && k < n * 4) {
    const arch = draw(r, mix)
    const d = makeDay(seed * 13 + k * 17, arch)
    k++
    const h = runHouse(d)
    if (h.status !== 'filled') continue
    const e = h.entry!
    const s0 = h.stopInit!
    const risk = e - s0
    const costR = (e * 2 * HOUSE.costPct) / 2 / risk
    const rOf = (mode: Parameters<typeof manageHouse>[4]) => {
      const m = manageHouse(d.intraday, h.entryIdx!, e, s0, mode)
      return (m.exit - e) / risk - costR
    }
    out.push({
      id: d.id,
      alias: d.stock.alias,
      arch,
      results: { reclaim: rOf('reclaim'), be1: rOf({ beAtR: 1 }), be2: rOf({ beAtR: 2 }), be3: rOf({ beAtR: 3 }), hold: rOf('none') },
    })
  }
  return out
}

export function tunerStats(trades: TunerTrade[], mode: TunerMode) {
  const rs = trades.map((t) => t.results[mode])
  const wins = rs.filter((x) => x > 0.3).length
  const scratches = rs.filter((x) => Math.abs(x) <= 0.3).length
  const losses = rs.filter((x) => x < -0.3).length
  const total = rs.reduce((a, b) => a + b, 0)
  const best = Math.max(...rs)
  const pos = rs.filter((x) => x > 0).sort((a, b) => b - a)
  const posSum = pos.reduce((a, b) => a + b, 0)
  return {
    rs,
    wins,
    scratches,
    losses,
    winRate: (wins + rs.filter((x) => x > 0 && x <= 0.3).length) / rs.length,
    total,
    best,
    top3: posSum > 0 ? pos.slice(0, 3).reduce((a, b) => a + b, 0) / posSum : 0,
  }
}
