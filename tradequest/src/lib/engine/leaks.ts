import type { FactTag } from '../types'
import type { RefId } from '../refs'

export type LeakId =
  | 'no_stop'
  | 'oversize'
  | 'lowered_stop'
  | 'avg_down'
  | 'hope_carry'
  | 'chase'
  | 'wide_stop'
  | 'noise_stop'
  | 'undersize'
  | 'impulse_exit'
  | 'cut_early'
  | 'early_trail'
  | 'unplanned_add'
  | 'carry_undeclared'
  | 'missed_valid'
  | 'traded_invalid'
  | 'revenge'
  | 'skip_after_losses'

export interface LeakDef {
  label: string
  gate?: boolean
  why: string
  refs: RefId[]
}

export const LEAKS: Record<LeakId, LeakDef> = {
  no_stop: {
    label: 'Entered without a stop',
    gate: true,
    why: 'Without a stop there is no planned loss, so there is no size, no R and no plan. On a desk this ends the trade’s score, profit or not.',
    refs: ['MC P7-R29'],
  },
  oversize: {
    label: 'Sized above the risk budget or cap',
    gate: true,
    why: 'Size is the output of the stop and the budget, not a feeling. Oversizing turns a normal stop-out into account damage.',
    refs: ['MC P4-R36', 'MC P4-R33'],
  },
  lowered_stop: {
    label: 'Moved the stop further away',
    gate: true,
    why: 'The stop marks where the idea is wrong. Moving it away when price comes near is moving the goalposts, and it makes the loss bigger than planned.',
    refs: ['MC P7-R29', 'DD P5-R17'],
  },
  avg_down: {
    label: 'Averaged down a losing position',
    gate: true,
    why: 'Buying more of a loser adds risk to a failing idea. The playbook only ever adds when a pullback near the highs revalidates demand.',
    refs: ['MC P4-R43'],
  },
  hope_carry: {
    label: 'Carried a losing day trade overnight',
    gate: true,
    why: 'Turning a failed day trade into an overnight hold is hope, not a plan. Decide day trade or carry before entry.',
    refs: ['MC P5-R25', 'MC P6-R27'],
  },
  chase: {
    label: 'Chased: entry not anchored to a pause',
    why: 'Buying a thrust in motion puts the stop far from where demand started. Wait for a pause near the high and buy the break. If it never comes, it was missed.',
    refs: ['MC P4-R29', 'MC P5-R28', 'OE R2'],
  },
  wide_stop: {
    label: 'Stop wider than 2%',
    why: 'A tight stop is a function of a tight entry. If the logical stop is wider than 2%, the playbook skips the trade instead of stretching.',
    refs: ['MC P7-R29', 'DD P5-R6'],
  },
  noise_stop: {
    label: 'Stop inside the setup’s range',
    why: 'A stop above the setup bar’s low sits in ordinary noise. Put it just below the low that would prove the idea wrong.',
    refs: ['DD P5-R9', 'MC P6-R8'],
  },
  undersize: {
    label: 'Undersized a planned trade',
    why: 'If the trade deserves taking, it deserves full planned size. Shrinking size on good setups means the rare winners can’t pay for the losers.',
    refs: ['MC P4-R36', 'DD P5-R20'],
  },
  impulse_exit: {
    label: 'Booked profit before the trail said so',
    why: 'Grabbing open profit early cuts off the trades that pay for everything. Ask whether you are trading the trade or your P&L.',
    refs: ['DD P5-R28', 'DD P5-R10', 'MT R4'],
  },
  cut_early: {
    label: 'Exited before the stop without a reason',
    why: 'The stop already caps the loss. Exiting on nerves turns potential winners into scratches; let the plan do its job.',
    refs: ['DD P5-R17'],
  },
  early_trail: {
    label: 'Raised the stop before a reclaim',
    why: 'Trailing on every wiggle shakes you out of the winners. Raise the stop only after a pullback is reclaimed by a new high.',
    refs: ['MC P7-R16', 'MC P7-R19', 'MC P6-R23'],
  },
  unplanned_add: {
    label: 'Added outside the beginner playbook',
    why: 'Pyramids are a Pro-track skill with their own rules. An unplanned add raises risk mid-trade.',
    refs: ['MC P4-R43'],
  },
  carry_undeclared: {
    label: 'Carried without declaring it before entry',
    why: 'Carries have their own risk: the next open can gap through your stop. Declare the objective before entry.',
    refs: ['MC P5-R25'],
  },
  missed_valid: {
    label: 'Missed a valid setup',
    why: 'Most attempts lose or scratch, and a few winners make the year. You can’t know which one it is, so take every valid setup at full size.',
    refs: ['DD P5-R20', 'DD P5-R18'],
  },
  traded_invalid: {
    label: 'Traded a stock that fails the screen',
    why: 'The screen exists because these names fail far more often. A good intraday pattern doesn’t fix a bad stock.',
    refs: ['MC P6-R45', 'MC P3-R32'],
  },
  revenge: {
    label: 'Revenge trade after losses',
    why: 'Trading to win back losses lowers your standards exactly when they matter. Trade the trade, not your P&L.',
    refs: ['DD P5-R28'],
  },
  skip_after_losses: {
    label: 'Skipped a valid setup after losses',
    why: 'Losing streaks are normal for this strategy. Skipping after losses is how traders miss the winner that pays for the streak.',
    refs: ['DD P5-R20', 'DD P5-R32'],
  },
}

export const FACT_REFS: Partial<Record<FactTag, RefId[]>> = {
  big_gap: ['MC P6-R1', 'MC P6-R45'],
  small_gap: ['DD P2-R35'],
  one_off: ['MC P2-R7'],
  seasonal: ['MC P2-R33'],
  squeeze: ['MC P2-R6'],
  no_filing: ['DD P1-R2'],
  steep_runup: ['MC P3-R32'],
  downtrend: ['MC P3-R3'],
  extended: ['MC P3-R2'],
  illiquid: ['MC P1-R42', 'DD P2-R37'],
  popular: ['DD P1-R7', 'MC P4-R18'],
  low_band_room: ['OE R3'],
}
