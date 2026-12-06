import type { Archetype, DayScenario } from '../types'
import { makeDay, type MakeOpts } from '../gen/archetypes'
import { manageHouse, runHouse, runOpenBuyer } from '../engine/house'

/** What each archetype must do for the lesson to hold. */
export const EXPECT: Record<Archetype, (d: DayScenario) => boolean> = {
  clean_winner: (d) => { const h = runHouse(d); return h.status === 'filled' && h.r! >= 2 },
  red_first: (d) => { const h = runHouse(d); return h.status === 'filled' && h.setup!.kind === 'red_first' && h.r! >= 2 },
  small_win: (d) => { const h = runHouse(d); return h.status === 'filled' && h.r! >= 0.4 && h.r! <= 2.5 },
  scratch: (d) => { const h = runHouse(d); return h.status === 'filled' && h.r! > -0.45 && h.r! <= 0.3 },
  fail: (d) => { const h = runHouse(d); return h.status === 'filled' && h.r! <= -0.8 },
  runaway_win: (d) => runHouse(d).status !== 'filled' && runOpenBuyer(d).r! > 1,
  runaway_trap: (d) => runHouse(d).status !== 'filled' && runOpenBuyer(d).r! < 0,
  big_gap: (d) => runHouse(d).status === 'skipped' && runOpenBuyer(d).r! < 0,
  dead: (d) => { const s = runHouse(d).status; return s === 'no_fill' || s === 'no_setup' },
  fade: (d) => {
    const h = runHouse(d)
    if (h.status !== 'filled' || h.r! < 1) return false
    return manageHouse(d.intraday, h.entryIdx!, h.entry!, h.stopInit!, 'none').exit <= h.entry!
  },
  shakeout: (d) => { const h = runHouse(d); return h.status === 'filled' && h.r! >= 2 },
  band_lock: (d) => runHouse(d).status === 'skipped',
}

/** First seed from `base` whose day matches its archetype's lesson. Deterministic. */
export function verifiedDay(arch: Archetype, base: number, opts: MakeOpts = {}): DayScenario {
  for (let s = base; s < base + 400; s++) {
    const d = makeDay(s, arch, opts)
    if (opts.context || opts.results || opts.popular || opts.mcapCr) return d
    if (EXPECT[arch](d)) return d
  }
  return makeDay(base, arch, opts)
}

export type MissionStep =
  | { kind: 'trade'; make: () => DayScenario }
  | { kind: 'tuner' }

export interface Mission {
  id: string
  title: string
  blurb: string
  steps: MissionStep[]
}

const trade = (arch: Archetype, base: number, opts: MakeOpts): MissionStep => ({ kind: 'trade', make: () => verifiedDay(arch, base, opts) })

export const MISSIONS: Record<string, Mission> = {
  L4: {
    id: 'L4',
    title: 'Pull the trigger',
    blurb: 'Four drills on Day-0 entries, then the boss: Opening Bell.',
    steps: [
      trade('red_first', 4101, {
        title: 'Drill 1 · The red first bar',
        intro: 'A gap-up whose first minute closes red isn’t weakness. If the gap holds, a break above that red bar shows demand coming back. Buy-stop above its high; stop below its low.',
        reveal: {
          title: 'Real case: Persistent Systems (Masterclass)',
          body: 'A ~3–4% gap with a red first bar, in a stock that had gone sideways for a long time. Buy-stop above the first bar, ~1.5% stop. It never came back to cost. The same execution scratched a different stock that week: same process, opposite outcome.',
          refs: ['MC P6-R2', 'MC P6-R17'],
        },
      }),
      trade('big_gap', 4201, {
        title: 'Drill 2 · The 16% gap',
        intro: 'The biggest gap on the board is the one everyone looks at. Read the screen before you get excited.',
        reveal: {
          title: 'Real case: Thyrocare (Masterclass)',
          body: 'The same morning as Persistent: a ~16% gap and a huge rejection bar. It never offered an entry, and a trader buying at the open lost about 2%. Spend attention on the moderate gap you can trade.',
          refs: ['MC P6-R1', 'MC P6-R45'],
        },
      }),
      trade('dead', 4301, {
        title: 'Drill 3 · The quiet gap',
        intro: 'Not every qualified gap becomes a trade. Watch what the first few minutes actually do.',
        reveal: {
          title: 'From the Masterclass: the dead tile',
          body: 'A gap that goes "completely out of action" gets about three more minutes. Then you drop the tile and give your attention to something alive. An order that never triggers costs nothing.',
          refs: ['MC P6-R4', 'MC P5-R28'],
        },
      }),
      trade('band_lock', 4401, {
        title: 'Drill 4 · Strong chart, small band',
        intro: 'This one has a 10% price band. Check how much room is left before you fall in love with the chart.',
        reveal: {
          title: 'Real case: Quality Power (2 Nov replay)',
          body: 'One of the best charts on the screen, and the group passed: after a ~6–7% advance, its 10% band had little room left. A good chart in the wrong band is a small reward for a full risk.',
          refs: ['OE R3'],
        },
      }),
      trade('clean_winner', 4501, {
        title: 'Opening Bell · Moment 1: by the book',
        intro: 'Boss mission. Five replays, one lesson. First, a clean trade with the coach beside you. Follow the playbook step by step.',
        guided: true,
        reveal: {
          title: 'What made it work',
          body: 'An anchor close to where demand started, a stop just under the pause, and a trail that only moved after a reclaim. Most of the job was waiting.',
          refs: ['MC P4-R29', 'MC P7-R16'],
        },
      }),
      trade('runaway_win', 4601, {
        title: 'Opening Bell · Moment 2a: the flashy one',
        intro: 'Same morning, two stocks. This one is flying from the first minute. Decide what the playbook lets you do.',
        reveal: {
          title: 'The cost of waiting, and the cost of chasing',
          body: 'In the Qualcomm replay the stock nearly doubled while the group waited for a perfect entry. That cost is real. But the rule is still “missed is missed”: chasing pays on days like this and gives it back on the days it doesn’t. You’ll see one of those soon.',
          refs: ['QR WAIT', 'MC P5-R28'],
        },
      }),
      trade('fail', 4701, {
        title: 'Opening Bell · Moment 2b: the planned one',
        intro: 'The second stock on the same morning. A textbook setup. Trade it exactly as the playbook says.',
        reveal: {
          title: 'Process over outcome',
          body: 'Waaree RTL in the Masterclass: filled at ₹1,231 with a 2% stop, and it didn’t work. The same execution caught Persistent days later. You can’t know which one you’re in. Size it, stop it, take the next one.',
          refs: ['MC P6-R17', 'DD P5-R17'],
        },
      }),
      trade('runaway_trap', 4801, {
        title: 'Opening Bell · Moment 3a: flashy again',
        intro: 'A new morning. Another stock flying from the open. It looks just like the one that paid the chasers.',
        reveal: {
          title: 'The same chase, the other outcome',
          body: 'This is the day the chase gives it all back. An entry with no anchor has no nearby level that proves it wrong, so it has no edge, only luck.',
          refs: ['MC P5-R28', 'OE R2'],
        },
      }),
      trade('clean_winner', 4901, {
        title: 'Opening Bell · Moment 3b: planned again',
        intro: 'The same kind of textbook setup that lost you money in Moment 2b. Will you take it at full size?',
        reveal: {
          title: 'Why the planned loss deserved the better score',
          body: 'Moment 2b and this trade were the same decision. One lost and one won. The flashy trades were the same decision too. Your score followed the decision every time. That is the whole game.',
          refs: ['MC P6-R17', 'DD P5-R20'],
        },
      }),
    ],
  },
  L5: {
    id: 'L5',
    title: 'Manage and exit',
    blurb: 'The trail tuner, then three trades where management decides everything.',
    steps: [
      { kind: 'tuner' },
      trade('scratch', 5101, {
        title: 'Manage 1 · The fade',
        intro: 'A good entry. Watch what happens after the first push, and move your stop only by the rule.',
        reveal: {
          title: 'Real case: Waaree RTL (Masterclass)',
          body: '13 Oct, the day’s only tradable gap. Filled at ₹1,231 with a 2% stop; the stop was trailed to cost and the trade scratched. A scratch done right is a win for your process.',
          refs: ['MC P6-R17', 'MC P6-R20'],
        },
      }),
      trade('shakeout', 5201, {
        title: 'Manage 2 · The shake-out',
        intro: 'Strong stock, good entry. The first pullback will test your nerve. Raise the stop only after a reclaim.',
        reveal: {
          title: 'Real case: DCB Bank, “stock of the season”',
          body: 'Most traders were stopped out on Day 1 by tight stops, and re-entries too. The stock went on without them. Very tight stops buy a high win rate and pay for it with the big winners.',
          refs: ['MC P6-R23', 'MC P7-R19'],
        },
      }),
      trade('fade', 5301, {
        title: 'Manage 3 · Open profit',
        intro: 'This one runs. Remember that open profit is money you can still lose.',
        reveal: {
          title: 'Open profit is risk',
          body: '12.5% up on a 1.5% stop is about 8.5R at risk; you would never take that risk at entry. The trail is how you keep what the market gave you.',
          refs: ['DD P4-R8', 'MC P7-R16'],
        },
      }),
    ],
  },
}
