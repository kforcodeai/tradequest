import type { FactTag } from './types'
import type { RefId } from './refs'

/** The house playbook: the one answer key beginners are graded against. */
export const HOUSE = {
  account: 200_000,
  riskPct: 0.005,
  capPct: 0.25,
  slipPct: 0.001,
  maxStopPct: 0.02,
  maxEntryBuffer: 0.003,
  gapMin: 0.03,
  gapMax: 0.1,
  bigGap: 0.15,
  mcapMin: 1000,
  turnoverMin: 5,
  /** Illustrative round-trip cost as a fraction of traded value (per side = half). */
  costPct: 0.001,
  /** Bar index of 15:20, when day trades are squared off. */
  squareOffIdx: 365,
  lastIdx: 374,
  /** House looks for a setup only in the first 10 minutes… */
  setupWindow: 10,
  /** …and cancels an untriggered order after 9:30. */
  triggerWindow: 15,
  maxAttempts: 2,
  stopLimitGap: 0.002,
} as const

export const RISK_BUDGET = HOUSE.account * HOUSE.riskPct

export interface PlaybookRule {
  decision: string
  rule: string
  refs: RefId[]
  gameDefault?: string
}

export const PLAYBOOK: PlaybookRule[] = [
  {
    decision: 'Universe',
    rule: 'NSE cash stocks with market cap ≥ ₹1,000 cr and daily turnover ≥ ₹5 cr. No 2%/5%-band or surveillance names. Judge liquidity by turnover, not share count.',
    refs: ['MC P1-R42', 'DD P2-R37'],
  },
  {
    decision: 'Catalyst',
    rule: 'Results or an exchange filing. Operating profit grows with revenue. Reject EPS lifted by one-offs. For seasonal businesses, compare the same quarter last year.',
    refs: ['MC P2-R6', 'MC P2-R7', 'MC P2-R33'],
  },
  {
    decision: 'Gap',
    rule: 'Opens 3–10% above the previous close. Skip gaps of ~15% or more and anything opening at the circuit. Check how much price-band room is left.',
    refs: ['MC P6-R45', 'MC P6-R1', 'OE R3'],
  },
  {
    decision: 'Context',
    rule: 'Prefer a quiet base or a mild uptrend over the ~20 sessions before results. Reject a steep run-up or fall in the last 4–7 sessions, strong downtrends, and popular in-the-news names.',
    refs: ['MC P3-R26', 'MC P3-R32', 'MC P3-R3', 'DD P1-R7'],
  },
  {
    decision: 'Entry',
    rule: '1-minute chart. After a strong first bar, wait for a 1–3 bar pause near the high, then place a buy-stop just above the high. Red first bar: buy-stop above its high. If price runs past your maximum entry, the trade is missed.',
    refs: ['MC P4-R29', 'MC P4-R34', 'MC P6-R2', 'MC P5-R28'],
    gameDefault: 'Maximum entry = trigger + 0.3%.',
  },
  {
    decision: 'Stop',
    rule: 'Below the setup bar’s low, at most 2% from the maximum entry. If the logical stop is wider, skip the trade — never shrink a stop to fit. No “middle” stop.',
    refs: ['MC P7-R29', 'MC P6-R8', 'DD P5-R6'],
  },
  {
    decision: 'Size',
    rule: 'Risk 0.5% of the account per attempt. Shares = risk budget ÷ (max entry − stop + slippage allowance), rounded down. Cap the position at 25% of the account.',
    refs: ['MC P4-R33', 'MC P4-R36'],
    gameDefault: 'Account ₹2,00,000 → ₹1,000 risk per attempt. Slippage allowance 0.1% of price. 25% cap.',
  },
  {
    decision: 'Objective',
    rule: 'Decide before entry. Beginners trade intraday only. A carry must be declared before entry.',
    refs: ['MC P5-R20', 'MC P5-R25', 'MC P6-R27'],
  },
  {
    decision: 'Management',
    rule: 'Raise the stop only after thrust → pause (2+ bars) → new high, then trail under the pause. Exit by 15:20 unless a carry was declared.',
    refs: ['MC P7-R16', 'OE R5'],
  },
  {
    decision: 'Re-entry',
    rule: 'One more attempt per stock per day, only on a fresh setup. “The entry failed, not the stock.”',
    refs: ['MC P7-R19'],
    gameDefault: 'Two attempts per stock per day.',
  },
]

export const FACTS: Record<FactTag, { label: string; side: 'for' | 'against' }> = {
  gap_ok: { label: 'Gap in the 3–10% band', side: 'for' },
  op_growth: { label: 'Real operating growth', side: 'for' },
  turnaround: { label: 'Turnaround (loss → profit)', side: 'for' },
  quiet_base: { label: 'Quiet base before results', side: 'for' },
  mild_up: { label: 'Mild uptrend', side: 'for' },
  liquid: { label: 'Liquid: ₹1,000 cr+ and ₹5 cr+ turnover', side: 'for' },
  big_gap: { label: 'Gap above 10%', side: 'against' },
  small_gap: { label: 'Gap under 3%', side: 'against' },
  one_off: { label: 'EPS lifted by one-offs', side: 'against' },
  seasonal: { label: 'Seasonal jump', side: 'against' },
  squeeze: { label: 'Margins shrinking', side: 'against' },
  steep_runup: { label: 'Steep run-up last week', side: 'against' },
  downtrend: { label: 'Strong downtrend', side: 'against' },
  extended: { label: 'Already extended uptrend', side: 'against' },
  popular: { label: 'Popular, in the news', side: 'against' },
  low_band_room: { label: 'Little price-band room left', side: 'against' },
  illiquid: { label: 'Small or illiquid', side: 'against' },
  no_filing: { label: 'No filing found', side: 'against' },
}

export const FACT_ORDER: FactTag[] = [
  'gap_ok',
  'op_growth',
  'turnaround',
  'quiet_base',
  'mild_up',
  'liquid',
  'big_gap',
  'small_gap',
  'one_off',
  'seasonal',
  'squeeze',
  'steep_runup',
  'downtrend',
  'extended',
  'popular',
  'low_band_room',
  'illiquid',
  'no_filing',
]
