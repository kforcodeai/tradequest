import { Rng } from '../rng'
import type { Bar, ContextKind, QuarterTable, ResultsKind } from '../types'
import type { RefId } from '../refs'
import { genResults } from '../gen/results'
import { genDaily } from '../gen/daily'
import { roundTick } from '../format'

// ── Level 1: results reader

export interface ResultsItem {
  id: string
  alias: string
  table: QuarterTable
  answer: ResultsKind
}

export const RESULTS_CHOICES: ResultsKind[] = ['genuine', 'turnaround', 'one_off', 'seasonal', 'squeeze']

export const RESULTS_REFS: Record<ResultsKind, RefId[]> = {
  genuine: ['MC P2-R6'],
  turnaround: ['MC P2-R6'],
  one_off: ['MC P2-R7'],
  seasonal: ['MC P2-R33'],
  squeeze: ['MC P2-R6'],
  none: [],
}

const CO = ['Varnex', 'Tellorin', 'Quvra', 'Mivoran', 'Zentaro', 'Ostrel', 'Pranvik', 'Ludhex', 'Sornak', 'Brivani', 'Kaltrex', 'Nuvexa']

export function resultsSet(seed: number): ResultsItem[] {
  const r = new Rng(seed)
  const kinds = r.shuffle([...RESULTS_CHOICES, ...RESULTS_CHOICES])
  const names = r.shuffle(CO)
  return kinds.map((k, i) => ({ id: `res-${i}`, alias: `${names[i]} Ltd`, table: genResults(seed * 31 + i, k), answer: k }))
}

// ── Level 2: the 9:08 board

export type Flaw =
  | 'small_mcap'
  | 'illiquid'
  | 'band5'
  | 'big_gap'
  | 'small_gap'
  | 'steep_runup'
  | 'no_filing'
  | 'corp_action'
  | 'low_band_room'
  | 'popular'
  | 'circuit_open'
  | 'one_off'

export interface BoardRow {
  id: string
  alias: string
  sector: string
  gap: number
  mcapCr: number
  turnoverCr: number
  band: number | null
  chg5d: number
  catalyst: string
  flaw: Flaw | null
}

export const FLAW_TEXT: Record<Flaw, { why: string; refs: RefId[] }> = {
  small_mcap: { why: 'Market cap under ₹1,000 cr. Too small for the universe.', refs: ['MC P1-R42'] },
  illiquid: { why: 'Turnover under ₹5 cr a day. You may not get out when you need to.', refs: ['DD P2-R37'] },
  band5: { why: 'A 5% price band. These names are excluded from the universe.', refs: ['MC P1-R42', 'DD P2-R37'] },
  big_gap: { why: 'Gap well above 10%. Don’t spend attention on oversized gaps.', refs: ['MC P6-R1', 'MC P6-R45'] },
  small_gap: { why: 'Gap under 3%. Not an EP gap on a normal morning.', refs: ['DD P2-R35'] },
  steep_runup: { why: 'Ran up steeply in the last week. The run-up kills the gap.', refs: ['MC P3-R32'] },
  no_filing: { why: 'No filing behind the move. No catalyst, no EP.', refs: ['DD P1-R2'] },
  corp_action: { why: 'The “gap” is a corporate-action adjustment, not news. Check before you trust a gap.', refs: ['DD P2-R35'] },
  low_band_room: { why: 'A 10% band with most of it already used. Little room left to make money.', refs: ['OE R3'] },
  popular: { why: 'Popular and in the news. These EPs don’t work well even with good numbers.', refs: ['DD P1-R7'] },
  circuit_open: { why: 'Opening at the upper circuit. It shows on the list but can’t be taken.', refs: ['MC P6-R45'] },
  one_off: { why: 'The profit jump comes from a one-off gain, not the business.', refs: ['MC P2-R7'] },
}

const SECT = ['Cables', 'Chemicals', 'Auto parts', 'Power equip.', 'Defence', 'IT services', 'Foods', 'Logistics', 'Pharma', 'Cap goods', 'Textiles', 'Rail', 'Agrochem', 'Hotels']
const NM = [
  'Varnex', 'Tellorin', 'Quvra', 'Mivoran', 'Zentaro', 'Ostrel', 'Pranvik', 'Ludhex', 'Sornak', 'Brivani',
  'Kaltrex', 'Nuvexa', 'Draviq', 'Hemvar', 'Yashtra', 'Corvane', 'Ilmora', 'Fendrix', 'Ravelin', 'Tuskora',
  'Amvari', 'Jexmor', 'Peldra', 'Sutrex', 'Vorlan', 'Ekvana', 'Zolmar', 'Grevik', 'Hanovi', 'Myrexa',
]

function goodCatalyst(r: Rng): string {
  const rev = r.int(18, 34)
  const op = rev + r.int(5, 14)
  const eps = op + r.int(6, 20)
  return r.chance(0.75)
    ? `Q2: revenue +${rev}%, op. profit +${op}%, EPS +${eps}% YoY`
    : `Q2: swings to profit; revenue +${r.int(28, 45)}% YoY`
}

function row(r: Rng, i: number, flaw: Flaw | null, name: string): BoardRow {
  const base: BoardRow = {
    id: `row-${i}`,
    alias: name,
    sector: r.pick(SECT),
    gap: r.range(0.032, 0.09),
    mcapCr: Math.round(r.range(1500, 48000) / 10) * 10,
    turnoverCr: Math.round(r.range(8, 180)),
    band: r.chance(0.5) ? null : 20,
    chg5d: r.range(-0.03, 0.05),
    catalyst: goodCatalyst(r),
    flaw,
  }
  switch (flaw) {
    case 'small_mcap':
      base.mcapCr = Math.round(r.range(320, 880) / 10) * 10
      break
    case 'illiquid':
      base.turnoverCr = Math.round(r.range(1, 4) * 10) / 10
      break
    case 'band5':
      base.band = 5
      base.gap = r.range(0.032, 0.049)
      break
    case 'big_gap':
      base.gap = r.range(0.13, 0.19)
      break
    case 'small_gap':
      base.gap = r.range(0.012, 0.027)
      break
    case 'steep_runup':
      base.chg5d = r.range(0.15, 0.28)
      break
    case 'no_filing':
      base.catalyst = 'No announcement on the exchange'
      break
    case 'corp_action':
      base.catalyst = 'Ex-date today: 1:1 bonus. Gap is vs. unadjusted close'
      base.gap = r.range(0.04, 0.08)
      break
    case 'low_band_room':
      base.band = 10
      base.gap = r.range(0.066, 0.078)
      break
    case 'popular':
      base.catalyst = `${base.catalyst}. Trending on social media for weeks`
      break
    case 'circuit_open':
      base.band = 20
      base.gap = 0.2
      break
    case 'one_off':
      base.catalyst = `Q2: net profit +${r.int(90, 180)}% on a one-time land sale; revenue +${r.int(2, 7)}%`
      break
  }
  return base
}

export interface Board {
  id: string
  title: string
  note: string
  timed: boolean
  rows: BoardRow[]
}

export function boards(seed: number): Board[] {
  const r = new Rng(seed)
  const names = r.shuffle(NM)
  let n = 0
  const mk = (title: string, note: string, timed: boolean, valid: number, flaws: Flaw[]): Board => {
    const rr = r.fork(title)
    const rows: BoardRow[] = []
    for (let i = 0; i < valid; i++) rows.push(row(rr, n, null, names[n++ % names.length]))
    for (const f of flaws) rows.push(row(rr, n, f, names[n++ % names.length]))
    rows.sort((a, b) => b.gap - a.gap)
    return { id: title, title, note, timed, rows }
  }
  return [
    mk('A light morning', 'Five results overnight. Sorted by gap, largest first.', false, 3, ['big_gap', 'small_mcap', 'small_gap', 'no_filing', 'steep_runup']),
    mk('A normal morning', 'A busier day. Watch for the traps that look like opportunities.', false, 4, ['band5', 'illiquid', 'corp_action', 'low_band_room', 'popular', 'one_off', 'circuit_open', 'steep_runup']),
    mk('Results rush', 'Peak season: most results land in the last ten days. Seven minutes on the clock.', true, 5, ['big_gap', 'small_mcap', 'illiquid', 'steep_runup', 'popular', 'one_off', 'low_band_room', 'band5', 'no_filing', 'small_gap', 'corp_action']),
  ]
}

export function boardScore(b: Board, picked: Set<string>): { tp: number; fp: number; fn: number; score: number } {
  const valid = b.rows.filter((r) => !r.flaw)
  const tp = valid.filter((r) => picked.has(r.id)).length
  const fp = b.rows.filter((r) => r.flaw && picked.has(r.id)).length
  const fn = valid.length - tp
  return { tp, fp, fn, score: Math.max(0, (tp - fp) / valid.length) }
}

// ── Level 3: read the daily chart

export interface ContextItem {
  id: string
  daily: Bar[]
  open: number
  answer: ContextKind
}

export const CONTEXT_LABEL: Record<ContextKind, string> = {
  base: 'Quiet base: prime',
  mild_up: 'Mild uptrend: fine',
  steep_runup: 'Steep run-up last week: avoid',
  downtrend: 'Strong downtrend: avoid',
  extended: 'Extended strong uptrend: avoid',
}

export const CONTEXT_EXPLAIN: Record<ContextKind, { text: string; refs: RefId[] }> = {
  base: { text: 'Months of going nowhere after a decline: nobody is watching. Neglect is what lets a surprise reprice the stock.', refs: ['MC P3-R26'] },
  mild_up: { text: 'A steady, unexcited climb with no burst in the last week. A gap can extend it.', refs: ['MC P3-R26'] },
  steep_runup: { text: 'Flat for months, then a sharp burst in the last few sessions before results. The run-up spends the surprise before it arrives.', refs: ['MC P3-R32'] },
  downtrend: { text: 'Lower highs all the way down. Every rally meets trapped holders selling: too much overhead supply.', refs: ['MC P3-R3'] },
  extended: { text: 'Already a strong, well-known uptrend. An EP generally doesn’t come from here, and the stop would be wide.', refs: ['MC P3-R2'] },
}

export function contextSet(seed: number): ContextItem[] {
  const r = new Rng(seed)
  const kinds: ContextKind[] = r.shuffle(['base', 'mild_up', 'steep_runup', 'downtrend', 'extended', 'base', 'steep_runup', 'downtrend'])
  return kinds.map((k, i) => {
    const prev = roundTick(r.range(150, 2000))
    const daily = genDaily(seed * 17 + i * 3, k, prev)
    return { id: `ctx-${i}`, daily, open: roundTick(prev * (1 + r.range(0.035, 0.07))), answer: k }
  })
}
