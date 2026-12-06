import type { Bar } from '../types'

export type SwingPracticeProgress = Record<string, { picks: (number | null)[]; passed: boolean }>

interface PracticeChoice {
  text: string
  critical?: boolean
}

export interface PracticeTurn {
  checkpoint: string
  prompt: string
  facts: readonly (readonly [label: string, value: string])[]
  bars?: Bar[]
  choices: readonly PracticeChoice[]
  answer: number
  coach: string
}

export interface PracticeMission {
  id: string
  title: string
  description: string
  turns: readonly PracticeTurn[]
}

const shelf: Bar[] = [
  { o: 105, h: 109, l: 104, c: 108, v: 80000 },
  { o: 108, h: 114, l: 107, c: 113, v: 96000 },
  { o: 113, h: 118, l: 112, c: 117, v: 101000 },
  { o: 117, h: 121.5, l: 116, c: 120, v: 114000 },
  { o: 120, h: 120.5, l: 116, c: 118, v: 78000 },
  { o: 118, h: 119.75, l: 117.75, c: 119, v: 58000 },
  { o: 119, h: 120, l: 117.5, c: 118.5, v: 55000 },
  { o: 118.5, h: 119.85, l: 118, c: 119.5, v: 49000 },
]

export const SWING_PRACTICE: readonly PracticeMission[] = [
  {
    id: 'survive',
    title: 'Survive first',
    description: 'Size an order and respond when execution goes wrong.',
    turns: [
      {
        checkpoint: 'After the close',
        prompt: 'How many shares can you plan to buy within the risk budget?',
        facts: [
          ['Trading equity', '₹80,000'],
          ['Risk ceiling', '0.25% of equity'],
          ['Buy limit / stop trigger', '₹132 / ₹126'],
          ['Costs and slippage allowance', '₹35 total'],
          ['Cash cap', '₹8,000'],
        ],
        choices: [{ text: '28 shares', critical: true }, { text: '27 shares' }, { text: '60 shares', critical: true }],
        answer: 1,
        coach: 'The risk ceiling is ₹200. Subtract ₹35, then divide ₹165 by ₹6 per share and round down to 27. That fits the cash cap. At 28 shares the estimated loss would be ₹203.',
      },
      {
        checkpoint: 'Order response',
        prompt: 'You’re about to leave for work. What do you do with this partial fill?',
        facts: [['Order', '30 shares'], ['Filled', '17 shares'], ['Still pending', '13 shares'], ['Protective sell', 'None yet']],
        choices: [
          { text: 'Protect 30 shares and leave the buy pending', critical: true },
          { text: 'Cancel all orders and check the holding after the close', critical: true },
          { text: 'Cancel the remaining 13 and verify a stop covering the 17 held' },
        ],
        answer: 2,
        coach: 'The protective quantity must match what you own. Verify that 13 buys were cancelled and that protection is active for the 17 shares you hold.',
      },
      {
        checkpoint: 'Stop alert',
        prompt: 'The stop alert arrives. What should you do now?',
        facts: [['Stop trigger / sell limit', '₹400 / ₹399'], ['Best bid', '₹389'], ['Filled', '0 shares'], ['Order status', 'Triggered, then resting']],
        choices: [
          { text: 'Confirm the open quantity and work the exit when executable' },
          { text: 'Record an exit at ₹400 and leave', critical: true },
          { text: 'Add a second full sell order without checking the first', critical: true },
        ],
        answer: 0,
        coach: 'A trigger sends an order. At ₹389 the resting ₹399 limit cannot execute. Reconcile the order first, then work the exit with the actual quantity and avoid a duplicate sell.',
      },
    ],
  },
  {
    id: 'shortlist',
    title: 'Build the evening shortlist',
    description: 'Decide when to trade and which names deserve attention.',
    turns: [
      {
        checkpoint: 'Market gate',
        prompt: 'The index bounced today. Is the beginner market gate open?',
        facts: [['Nifty 500 close', '23,850'], ['50-day SMA today', '23,700'], ['50-day SMA 10 sessions ago', '23,760']],
        choices: [{ text: 'Yes. The close finished above the SMA.' }, { text: 'Yes. A positive day is enough.' }, { text: 'No. The SMA is lower than it was 10 sessions ago.' }],
        answer: 2,
        coach: 'Both conditions must hold. The close is above the 50-day average, but the average is falling. Manage open holdings and build the watchlist without new longs.',
      },
      {
        checkpoint: 'Stock shortlist',
        prompt: 'These main-board Nifty 500 names are above rising 50-day averages. The market gate is open. Which chart gets your attention first?',
        facts: [
          ['Coral Pumps', '₹9 cr traded value · 6% below high · 60-session return +19%'],
          ['Cedar Foods', '₹4 cr traded value · 3% below high · 60-session return +24%'],
          ['Marble Cables', '₹12 cr traded value · 21% below high · 60-session return +4%'],
          ['Nifty 500', '60-session return +8%'],
        ],
        choices: [{ text: 'Coral Pumps' }, { text: 'Cedar Foods' }, { text: 'Marble Cables' }],
        answer: 0,
        coach: 'Coral clears the ₹5 crore liquidity floor, sits within 15% of its high, and outperformed the benchmark over the same 60 sessions. Next, inspect its structure and the rest of its sector.',
      },
      {
        checkpoint: 'Friday entry plan',
        prompt: 'The most promising stock is ready for entry on Friday, but its scheduled results are on Sunday. What do you do?',
        facts: [['Scheduled results', 'Sunday'], ['Other valid setups', 'None'], ['Market gate', 'Open']],
        choices: [{ text: 'Take a half position for the weekend' }, { text: 'Skip and wait for a fresh setup after results' }, { text: 'Enter because Sunday is a non-trading day' }],
        answer: 1,
        coach: 'The blackout covers the entry date through the second following trading session, including intervening non-trading days. A valid setup can still fail the event check.',
      },
    ],
  },
  {
    id: 'shelf',
    title: 'Find the tight shelf',
    description: 'Mark a pivot, look for renewed demand, and keep room to the next level.',
    turns: [
      {
        checkpoint: 'Before confirmation',
        prompt: 'Mark the pivot and the stop one tick below the low of the final three-bar shelf.',
        facts: [['Shelf highs', '₹119.75, ₹120.00, ₹119.85'], ['Shelf lows', '₹117.75, ₹117.50, ₹118.00'], ['Tick', '₹0.05']],
        bars: shelf,
        choices: [{ text: 'Pivot ₹120.00 · stop ₹117.45' }, { text: 'Pivot ₹121.50 · stop ₹117.45' }, { text: 'Pivot ₹120.00 · stop ₹118.00' }],
        answer: 0,
        coach: 'Use the marked shelf consistently. Its highest high is ₹120.00. Its lowest low is ₹117.50, so one ₹0.05 tick below is ₹117.45.',
      },
      {
        checkpoint: 'Completed signal bar',
        prompt: 'The stock closed near its session high through the pivot. Does it confirm?',
        facts: [['Pivot', '₹120.00'], ['Low / high / close', '₹119.20 / ₹121.50 / ₹121.30'], ['Volume vs prior 20-session average', '1.25×']],
        bars: [...shelf, { o: 119.6, h: 121.5, l: 119.2, c: 121.3, v: 87500 }],
        choices: [{ text: 'Yes. The close cleared the pivot.' }, { text: 'Yes. The candle closed in its top third.' }, { text: 'Wait. Volume failed to reach 1.5×.' }],
        answer: 2,
        coach: 'Require all three checks on the completed bar. It must close above the pivot, close in the top third of the range and trade at least 1.5× average volume.',
      },
      {
        checkpoint: 'Room to resistance',
        prompt: 'Which buy limit respects the signal close, the entry ceiling and the available upside?',
        facts: [['Pivot / signal close', '₹200 / ₹201'], ['Stop trigger', '₹195'], ['Overhead resistance', '₹217']],
        choices: [{ text: '₹203' }, { text: '₹202' }, { text: '₹200' }],
        answer: 1,
        coach: 'At ₹202 the stop is ₹7 away and resistance is ₹15 away. That leaves at least 2R of room and the limit is above the close and within 2% of the pivot. At ₹203, the ₹14 of room is less than 2 × ₹8.',
      },
    ],
  },
  {
    id: 'entry',
    title: 'Take it or leave it',
    description: 'Use the next-session check to stick to the written order plan.',
    turns: [
      {
        checkpoint: '09:25 check',
        prompt: 'You can attend the order window. What type of order fits this plan?',
        facts: [['Planned entry range', '₹247.05–₹250.00'], ['Open / last / best ask', '₹249.00 / ₹248.90 / ₹249.00'], ['Depth / spread', 'Acceptable'], ['Stop breached / new event', 'Neither']],
        choices: [
          { text: 'Use a market order to get the full position' },
          { text: 'Send a sized delivery buy capped at ₹250 and verify fills' },
          { text: 'Raise the limit to ₹253 to leave room' },
        ],
        answer: 1,
        coach: 'Open, last and ask are inside the entry range. A capped delivery order protects the maximum price. Confirm the actual fill and protection while you are available.',
      },
      {
        checkpoint: 'Price returns after a gap',
        prompt: 'Price is back inside your range at the check. Does the original plan still qualify?',
        facts: [['Planned entry range', '₹247.05–₹250.00'], ['Open', '₹253.00'], ['Last / best ask', '₹249.50 / ₹249.60']],
        choices: [{ text: 'Buy because it is inside the range now' }, { text: 'Wait for ₹250 and buy at that price' }, { text: 'Skip. The open was above the cap.' }],
        answer: 2,
        coach: 'The open is part of the plan. An above-cap open retires the signal for the day, even after price returns to the range.',
      },
      {
        checkpoint: 'Unfilled order',
        prompt: 'Your checked buy has no fill and the quote has moved away. What do you record?',
        facts: [['Buy limit', '₹250.00'], ['Best ask', '₹250.80'], ['Filled / pending', '0 / 25 shares'], ['Check window', 'Ending now']],
        choices: [
          { text: 'Cancel the pending buy and log a valid unfilled attempt' },
          { text: 'Leave the buy working as price pulls back later' },
          { text: 'Move the order up to the new ask' },
        ],
        answer: 0,
        coach: 'An unfilled order can be a correctly executed plan. Cancel the stale buy while you can verify it and log the attempt separately from a trade.',
      },
    ],
  },
  {
    id: 'exits',
    title: 'Manage by the daily close',
    description: 'Identify a failed breakout, a stall and a trade ready to trail.',
    turns: [
      {
        checkpoint: 'Close at the pivot',
        prompt: 'The hard stop held, but the daily close came back exactly to the breakout pivot. What does the plan call for?',
        facts: [['Entry / breakout pivot', '₹250 / ₹247'], ['Initial stop', '₹242'], ['Latest close', '₹247']],
        choices: [{ text: 'Hold because only a close below ₹247 counts' }, { text: 'Schedule a full exit in the next session and keep protection until then' }, { text: 'Move the stop lower to allow a recovery', critical: true }],
        answer: 1,
        coach: 'The trade has failed at or below the pivot. Plan a full exit for the next executable window, keeping protection until you reconcile the sell.',
      },
      {
        checkpoint: 'Day five close',
        prompt: 'How should you handle this trade, with entry day counted as session one?',
        facts: [['Entry / initial stop', '₹150 / ₹144'], ['Day five close', '₹152'], ['Trail', 'Never armed'], ['Pivot', '₹148']],
        choices: [{ text: 'Plan a full exit in the next session' }, { text: 'Hold because ₹152 is above the entry and pivot' }, { text: 'Buy more so the move contributes more to the account' }],
        answer: 0,
        coach: 'Original risk was ₹6 per share. The fifth-day progress threshold is ₹153, entry plus half of ₹6. It closed below the threshold with the trail still unarmed.',
      },
      {
        checkpoint: '+2R close',
        prompt: 'The trail is eligible to arm today. Where should tomorrow’s stop be?',
        facts: [['Entry / initial stop', '₹180 / ₹170'], ['Latest close', '₹200'], ['Last five daily lows', '₹173, ₹175, ₹177, ₹182, ₹189'], ['Tick', '₹0.05']],
        choices: [{ text: '₹180.00, straight to breakeven' }, { text: '₹188.95, one tick below today’s low' }, { text: '₹172.95, one tick below the lowest of the five lows' }],
        answer: 2,
        coach: 'The ₹200 close is exactly +2R and activates the trail. One tick below the lowest of the five completed lows is ₹172.95. That raises the ₹170 stop. Subsequent updates can only raise it or hold it level.',
      },
    ],
  },
  {
    id: 'portfolio',
    title: 'Run a practice portfolio',
    description: 'Follow a compressed stretch of simulated sessions from first entry to review.',
    turns: [
      {
        checkpoint: 'Monday · first opportunity',
        prompt: 'Assume ₹1 lakh of equity. The first setup has passed the evening screen and open check. Do you use the reserved slot?',
        facts: [['Planned risk', '₹230'], ['Allocation', '₹8,000'], ['Open or pending', '0'], ['Theme', 'Equipment']],
        choices: [{ text: 'Submit the planned order and check protection on the fill' }, { text: 'Pass because any trade can lose' }, { text: 'Double the order while both slots are empty', critical: true }],
        answer: 0,
        coach: 'The plan is inside the ₹250 trade ceiling and ₹10,000 stock cap. Practice taking a qualified setup at its planned size as well as passing on invalid setups.',
      },
      {
        checkpoint: 'Tuesday · second slot',
        prompt: 'Monday’s equipment fill is open. Which additional plan stays inside the portfolio rules?',
        facts: [['Existing position', 'Equipment · ₹230 risk'], ['Equity', '₹1,00,000'], ['Cash', 'Enough for any shown plan'], ['Other screens', 'All three plans pass']],
        choices: [
          { text: 'Equipment · ₹195 risk' },
          { text: 'Healthcare · ₹210 risk' },
          { text: 'Consumer · ₹280 risk', critical: true },
        ],
        answer: 1,
        coach: 'Healthcare uses the second slot in a different theme. ₹230 plus ₹210 is ₹440, within the ₹500 book cap, and the trade itself is below ₹250.',
      },
      {
        checkpoint: 'Tuesday · another alert',
        prompt: 'Equipment is held and healthcare is working but unfilled. A new eligible setup would add ₹50 of risk. What should you do?',
        facts: [['Held', 'Equipment · ₹230 risk'], ['Pending', 'Healthcare · ₹210 risk'], ['New candidate', 'Consumer · ₹50 risk']],
        choices: [
          { text: 'Take it because ₹490 fits the total risk budget', critical: true },
          { text: 'Take it because pending orders use no slot', critical: true },
          { text: 'Pass because both slots are already reserved' },
        ],
        answer: 2,
        coach: 'Reserve the risk and slot for every working buy. If both orders fill you would have three positions, even though the combined risk is under ₹500.',
      },
      {
        checkpoint: 'Wednesday · market weakens',
        prompt: 'The market gate turns off. One position is still open and its stop is intact. How do you approach the evening?',
        facts: [['Market gate', 'Off'], ['Position', 'Healthcare · stop intact'], ['Open-position exit signals', 'None'], ['New setups', 'One clean-looking shelf']],
        choices: [{ text: 'Keep managing the holding and stop taking new longs' }, { text: 'Close the holding immediately because the gate flipped' }, { text: 'Buy the new shelf because the stock looks stronger than the market' }],
        answer: 0,
        coach: 'The market gate controls new swings. The existing position still follows its stop, failed-pivot, time, trailing and event rules.',
      },
      {
        checkpoint: 'Later session · drawdown',
        prompt: 'Drawdown reaches the pause threshold while you have one open position. There is no losing streak. What does the plan call for?',
        facts: [['Trading equity high', '₹1,00,000'], ['Current marked equity', '₹97,950'], ['Deposits and withdrawals', 'None'], ['Consecutive losing exits', 'One']],
        choices: [
          { text: 'Keep adding until the third loss' },
          { text: 'Pause new trades, manage the holding, and rehearse before restarting' },
          { text: 'Reset the equity high now to make the drawdown zero' },
        ],
        answer: 1,
        coach: 'The 2.05% drawdown trips the 2% rule on its own. Three consecutive losing exits or a protection failure would also trigger a pause. Review, rehearse five fresh decisions, then resume at smaller size.',
      },
      {
        checkpoint: 'Weekend · journal',
        prompt: 'The rules were followed throughout the trade. How should this exit be logged?',
        facts: [['Actual entry / initial stop', '₹150 / ₹144'], ['Shares / exit', '25 / ₹147'], ['Trading costs', '₹20']],
        choices: [
          { text: '−₹75 net and −0.50R, with a strategy error' },
          { text: '−₹95 net and −1R, with the stop reset to the exit' },
          { text: '−₹95 net and about −0.63R, with the plan followed' },
        ],
        answer: 2,
        coach: 'The gross loss was ₹75. Costs make it ₹95. Original risk was 25 × ₹6 = ₹150, so the result is about −0.63R. Keep execution quality separate from the outcome.',
      },
    ],
  },
]

export function practiceResult(mission: PracticeMission, picks: readonly (number | null)[]) {
  let correct = 0
  let answered = 0
  let breaches = 0

  mission.turns.forEach((turn, i) => {
    const pick = picks[i]
    if (pick == null || !turn.choices[pick]) return
    answered += 1
    if (pick === turn.answer) correct += 1
    if (turn.choices[pick].critical) breaches += 1
  })

  const complete = answered === mission.turns.length
  const required = Math.ceil(0.8 * mission.turns.length)
  return { correct, answered, breaches, complete, required, passed: complete && correct >= required && breaches === 0 }
}
