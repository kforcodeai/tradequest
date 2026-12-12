import type { Lesson } from './lessonTypes'

export const WORKFLOW_LESSONS: Lesson[] = [
  {
    id: 'market-context',
    title: 'Read the market and sector',
    description: 'Check who is driving the move before ranking stocks and taking fresh risk.',
    principle: 'Read market participation and see whether recent breakouts can hold. Within a strong sector, compare the liquid names at the same decision point and choose a stock with an entry you can still execute.',
    questions: [
      {
        prompt: 'The broad index closes higher, but most stocks in your watchlist fall. Three recent qualifying breakouts have already slipped back into their bases. What should you do with fresh swing risk?',
        choices: [
          'Keep taking full-size trades because the index closed green.',
          'Switch to the stocks that fell the most and look for a bounce.',
          'Pause new trades and check whether more leaders can hold their breakouts.',
        ],
        correct: 2,
        explanation: 'A higher index can hide weak participation. Failing setups are direct feedback on your method. Manage existing positions by their own plans while you reassess new entries.',
        refs: ['MC P5-R4', 'AM R5'],
      },
      {
        prompt: 'A sector index has jumped 3%. One heavyweight is up 8% and several other members are flat. What would give you stronger evidence that the sector move is broad?',
        choices: [
          'Several liquid members also advance and hold their gains when the initial buying slows.',
          'The heavyweight makes another high on the biggest volume in the group.',
          'The sector index finishes as the biggest percentage gainer on the board.',
        ],
        correct: 0,
        explanation: 'Inspect the constituents. A strong heavyweight can lift the index by itself. Multiple liquid members holding gains make the broader move more convincing.',
        refs: ['SR BREADTH'],
      },
      {
        prompt: 'You plan a daily swing. Nova jumped on one thinly traded bar and has spent weeks idle between spikes. Ember has advanced steadily, and several peers are holding their gains. Both now show a tight patch. Which deserves the first chart review?',
        choices: [
          'Nova, because the biggest single up bar gives the clearest swing signal.',
          'Ember. Check for a fresh daily trigger and a stop that suits its steady trend.',
          'Both, using the same tight stop distance because the patches look similar.',
        ],
        correct: 1,
        explanation: 'A persistent leader with peer support is a better starting candidate for this swing. The spiky stock’s headline move says little about repeatable entries or exit liquidity. Evaluate the trigger and stop on the chosen timeframe.',
        refs: ['MT R2', 'SR BREADTH'],
      },
    ],
    practice: { label: 'Practise the swing routine', route: '/swing/practice' },
  },
  {
    id: 'position-risk',
    title: 'Size the trade and the portfolio',
    description: 'Plan from the entry cap and the actual failure level. Count pending orders before taking more risk.',
    principle: 'Choose the setup’s failure level first. Size from the highest price you would pay, reserve costs and slippage, and account for every pending order that could fill.',
    questions: [
      {
        prompt: 'You have ₹250 of available risk and reserve ₹35 for costs and slippage. The trigger is ₹197, the maximum fill is ₹198 and the stop is ₹193. Cash and allocation limits allow the order. How many shares fit?',
        choices: ['50 shares', '43 shares', '53 shares'],
        correct: 1,
        explanation: 'Use the worst allowed entry. Subtract the ₹35 reserve, divide ₹215 by the ₹5 entry-to-stop distance, and round down. The trigger price can be lower than the fill.',
        refs: ['MC P4-R33', 'MC P4-R36'],
      },
      {
        prompt: 'You own 40 shares from ₹200 with a planned stop at ₹196. The next session gaps down and all 40 shares exit at ₹187. What is the gross loss before charges?',
        choices: [
          '₹160, based on the original stop.',
          '₹360, the difference between the stop and the exit.',
          '₹520, based on the actual exit.',
        ],
        correct: 2,
        explanation: 'The loss is (₹200 − ₹187) × 40 = ₹520. The original ₹160 was planned price risk. An overnight gap can push the realized loss well past that amount.',
      },
      {
        prompt: 'Your practice portfolio caps total planned stop risk at ₹500. Existing positions use ₹310 and a pending buy would use ₹150 if filled. A new plan needs ₹125. How much room is available while the pending buy remains active?',
        choices: ['₹40', '₹190', '₹125'],
        correct: 0,
        explanation: 'Reserve risk as though pending orders fill. ₹500 less ₹310 and ₹150 leaves ₹40. The proposed ₹125 plan is outside the remaining allowance.',
        refs: ['MC P7-R7'],
      },
    ],
    practice: { label: 'Practise sizing in the Dojo', route: '/level/L0' },
  },
  {
    id: 'exits-review',
    title: 'Protect, exit and review',
    description: 'Reconcile fills, follow the planned trail and look for repeatable evidence before scaling.',
    principle: 'Follow your planned exit and verify what actually filled. Judge the process after costs across a full decision log before increasing size.',
    questions: [
      {
        prompt: 'Eighteen of your 40 buy shares fill, and the remaining 22 are cancelled. Your protective stop-limit for 18 later triggers. The sell order has zero fills. What do you do first?',
        choices: [
          'Verify the 18 shares and working sell, then manage the unfinished exit before opening another trade.',
          'Record the trade as closed at the stop trigger and resume scanning.',
          'Send a fresh sell for 18 shares with the original sell still active.',
        ],
        correct: 0,
        explanation: 'Triggering releases the limit order. A sale requires a fill. Reconcile your position and the working sell first so you can resolve the exit without overlapping orders.',
      },
      {
        prompt: 'Your intraday plan raises the stop after a fresh thrust, a higher pause and a break above that pause. Price has pushed up and formed the pause. It is still inside the pause and your initial stop is intact. What do you do?',
        choices: [
          'Move to breakeven because the position is in profit.',
          'Raise the stop to the pause low as soon as the pause forms.',
          'Keep the existing stop and wait for the break above the pause.',
        ],
        correct: 2,
        explanation: 'The planned trail needs renewed demand above the pause. Hold the existing protection until that confirmation or another planned exit occurs.',
        refs: ['OE R5', 'MC P7-R16'],
        chart: {
          timeframe: 'intraday',
          bars: [
            { o: 101.20, h: 101.85, l: 100.80, c: 101.75, v: 4_200 },
            { o: 101.75, h: 102.05, l: 101.35, c: 101.90, v: 3_500 },
            { o: 101.90, h: 103.65, l: 101.85, c: 103.40, v: 7_700 },
            { o: 103.40, h: 105.20, l: 103.30, c: 104.90, v: 8_100 },
            { o: 104.90, h: 105.55, l: 104.60, c: 105.20, v: 4_200 },
            { o: 105.20, h: 105.40, l: 104.68, c: 104.93, v: 3_200 },
            { o: 104.93, h: 105.45, l: 104.70, c: 105.15, v: 2_800 },
          ],
          lines: [
            { price: 105.55, label: 'Pause high', kind: 'pivot' },
            { price: 100.75, label: 'Existing stop', kind: 'stop' },
          ],
        },
      },
      {
        prompt: 'Your practice log is positive before costs. One winner supplies nearly all the gains, and several skipped signals are missing. What should you do before testing a larger size?',
        choices: [
          'Increase size now and use the winning trade as the prototype.',
          'Complete the log, include realistic costs and check results with and without the biggest winner.',
          'Remove the losing trades that followed the plan and recalculate the win rate.',
        ],
        correct: 1,
        explanation: 'Record what you knew at each decision. Compare results after costs, review drawdown and rule adherence, and collect more evidence across different conditions before scaling.',
        refs: ['MC P6-R41', 'DD P2-R26'],
      },
    ],
    practice: { label: 'Practise protective orders', route: '/swing' },
  },
]
