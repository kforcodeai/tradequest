import type { RefId } from './refs'

export interface Bar {
  o: number
  h: number
  l: number
  c: number
  v: number
}

export type ContextKind = 'base' | 'mild_up' | 'steep_runup' | 'downtrend' | 'extended'
export type ResultsKind = 'genuine' | 'turnaround' | 'one_off' | 'seasonal' | 'squeeze' | 'none'

export type Archetype =
  | 'clean_winner'
  | 'red_first'
  | 'small_win'
  | 'scratch'
  | 'fail'
  | 'runaway_win'
  | 'runaway_trap'
  | 'big_gap'
  | 'dead'
  | 'fade'
  | 'shakeout'
  | 'band_lock'

export type FactTag =
  // supports
  | 'gap_ok'
  | 'op_growth'
  | 'turnaround'
  | 'quiet_base'
  | 'mild_up'
  | 'liquid'
  // risks
  | 'big_gap'
  | 'small_gap'
  | 'one_off'
  | 'seasonal'
  | 'squeeze'
  | 'steep_runup'
  | 'downtrend'
  | 'extended'
  | 'popular'
  | 'low_band_room'
  | 'illiquid'
  | 'no_filing'

export interface Stock {
  alias: string
  sector: string
  mcapCr: number
  turnoverCr: number
  /** Price band in %, or null for stocks with derivatives (no fixed band). */
  band: number | null
  prevClose: number
  popular: boolean
}

export interface QuarterTable {
  labels: string[]
  revenue: number[]
  opProfit: number[]
  otherIncome: number[]
  netProfit: number[]
  eps: number[]
}

export interface Reveal {
  title: string
  body: string
  refs: RefId[]
}

export interface DayScenario {
  id: string
  seed: number
  archetype: Archetype
  title: string
  intro?: string
  stock: Stock
  daily: Bar[]
  context: ContextKind
  catalyst: string
  results: QuarterTable | null
  resultsKind: ResultsKind
  intraday: Bar[]
  /** Next session's open, used only if a position is carried overnight. */
  nextOpen: number
  facts: FactTag[]
  stockValid: boolean
  stockIssues: string[]
  guided?: boolean
  allowCarry?: boolean
  reveal?: Reveal
}
