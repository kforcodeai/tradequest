import type { Bar } from '../types'
import type { Lesson } from './lessonTypes'

// Fictional one-minute bars. The VWAP overlay uses each completed bar's typical price and volume.
const openingBars: Bar[] = [
  { o: 104.10, h: 105.10, l: 103.90, c: 104.90, v: 105_000 },
  { o: 104.90, h: 106.00, l: 104.75, c: 105.70, v: 120_000 },
  { o: 105.70, h: 105.78, l: 105.13, c: 105.18, v: 72_000 },
  { o: 105.18, h: 105.30, l: 104.85, c: 105.02, v: 39_000 },
  { o: 105.02, h: 105.27, l: 105.00, c: 105.10, v: 36_000 },
  { o: 105.10, h: 105.44, l: 105.08, c: 105.34, v: 43_000 },
]
const openingVwap = openingBars.map((_, index) => {
  const completed = openingBars.slice(0, index + 1)
  const totalValue = completed.reduce((sum, bar) => sum + (bar.h + bar.l + bar.c) / 3 * bar.v, 0)
  const totalVolume = completed.reduce((sum, bar) => sum + bar.v, 0)
  return totalValue / totalVolume
})

export const EP_LESSONS: Lesson[] = [
  {
    id: 'opening-ep',
    title: 'Opening Episodic Pivots',
    description: 'Find a real change behind a gap, rank the candidates, and check whether there is room to take the trade.',
    principle: 'An episodic pivot starts when new information changes what traders expect from a stock. At the open, look for a clear price reaction, a nearby failure level and room for the trade to move.',
    questions: [
      {
        prompt: 'Two liquid stocks gap up after results. A is up 9% after a steep daily run-up. Its EPS jumped because of a one-off tax credit. B is up 4% out of a quiet base after revenue and operating profit both accelerated. Which belongs first on the watchlist?',
        choices: [
          'A, because the biggest gap should get first priority.',
          'B. Check if it holds demand and gives a usable trigger and stop.',
          'B. Buy at the first print before anyone else notices the results.',
        ],
        correct: 1,
        explanation: 'B pairs an operating change with a fresh reaction from a quiet base. It earns attention. The opening bars still need to show demand, a defined trigger and a meaningful failure level.',
        refs: ['MC P2-R7', 'MC P3-R26', 'MC P3-R32', 'DD P1-R2'],
      },
      {
        prompt: 'You can monitor one order this minute. A has the highest volume and has already run past its maximum buy. B is breaking a tight pause inside its buy range. C remains eligible, with price still below its setup high. Where does your attention go first?',
        choices: [
          'B. Its trigger is active and the price and risk still fit the plan.',
          'A. The highest volume makes an exception worthwhile.',
          'C. It is below its trigger, so put in the buy now to secure a fill.',
        ],
        correct: 0,
        explanation: 'Rank the charts at the same moment by demand, entry location and urgency. B is actionable now. Keep C on watch for its trigger and let A form a fresh setup.',
        refs: ['OE R1', 'OE R2', 'MC P5-R28'],
      },
      {
        prompt: 'A strong chart has a fixed upper band at ₹550. Your planned maximum buy is ₹548 and the valid stop is ₹536. The exercise requires room of at least twice the initial price risk. What is the decision?',
        choices: [
          'Take it because the stock already proved its strength by nearing the band.',
          'Take half the shares. That meets the room requirement.',
          'Pass at this price. There is ₹2 of room against ₹12 of risk per share.',
        ],
        correct: 2,
        explanation: 'Room from the intended fill is ₹550 − ₹548 = ₹2. Price risk is ₹548 − ₹536 = ₹12 before fees and slippage. Smaller size lowers the rupee loss budget and leaves that price relationship unchanged.',
        refs: ['OE R3'],
      },
    ],
    practice: { label: 'Read the opening EP playbook', route: '/playbook/opening' },
  },
  {
    id: 'intraday-vwap',
    title: 'Intraday VWAP reclaim',
    description: 'Wait for a tight pause near the session’s volume-weighted average price (VWAP), then plan the break and its risk.',
    principle: 'VWAP tracks the session’s average price weighted by volume. In this drill, price must return above VWAP after a tight pause and then clear the pause high before entry can trigger.',
    questions: [
      {
        prompt: 'This one-minute earnings-gap chart shows an early push and a three-bar pause through session VWAP. The last completed bar is back above VWAP. The pause runs from ₹104.85 to ₹105.44 and the tick is ₹0.01. The spread and overhead room pass the drill’s checks. Which plan fits?',
        choices: [
          'Buy immediately because the last close regained VWAP.',
          'Wait for ₹106.01, then put the stop below the low of the first minute.',
          'Arm a break at ₹105.45 and plan the stop at ₹104.84.',
        ],
        correct: 2,
        explanation: 'The reclaim qualifies the location. A break one tick above the pause high is the entry trigger for this version of the drill. The stop goes one tick below the pause low, where the attempt would fail.',
        refs: ['AP VWAP', 'AP RECLAIM', 'OE R2'],
        chart: { timeframe: 'intraday', bars: openingBars, vwap: openingVwap },
      },
      {
        prompt: 'Another gapper reclaims VWAP. The plan would buy at up to ₹250 and needs a ₹242 stop below the pause. This drill allows a price stop of at most 2% from the maximum buy. What do you do?',
        choices: [
          'Pass on this pause. A new structure can qualify if it offers a closer, valid stop.',
          'Use half size with the ₹242 stop, since a smaller loss meets the 2% price-distance rule.',
          'Raise the stop to ₹245 inside the pause to make this entry fit.',
        ],
        correct: 0,
        explanation: 'The price stop is ₹8 ÷ ₹250 = 3.2%. The 2% rule belongs to this practice setup. Smaller size reduces account risk, and a stop inside the pause can cut the trade before its structure breaks.',
        refs: ['AP STOP', 'MC P7-R29'],
      },
      {
        prompt: 'A different intraday trade meets the price-stop rule. Maximum buy is ₹248, stop ₹245, and the ₹250 account-risk allowance includes ₹25 reserved for costs and slippage. Usable cash limits you to ₹10,000 after buy charges. What is the maximum whole-share order?',
        choices: ['75 shares, from the risk allowance alone.', '40 shares, from the tighter cash limit.', '41 shares, by rounding the cash-based number up.'],
        correct: 1,
        explanation: 'Risk allows (₹250 − ₹25) ÷ ₹3 = 75 shares. Cash allows 40 whole shares at ₹248. Use the smaller size. A loss can still exceed the plan if the exit slips.',
        refs: ['MC P4-R33', 'MC P4-R36'],
      },
      {
        prompt: 'You planned a VWAP entry with a 10:00 cutoff. A stock broke its opening range and ran all morning without a pause near VWAP. At 10:05 it finally offers the pause you wanted. What fits your plan?',
        choices: [
          'Take the new VWAP setup because you finally have a stop.',
          'Buy the opening-range breakout on the next similar stock to catch up.',
          'Pass for this session and record the earlier run as a valid pass.',
        ],
        correct: 2,
        explanation: 'The opening-range break never qualified for the VWAP setup and the late pause came after this drill’s cutoff. Missing a move is one cost of waiting for a tighter entry.',
        refs: ['AP ORB', 'MC P5-R28'],
      },
    ],
    practice: { label: 'Compare the opening EP playbook', route: '/playbook/opening' },
  },
  {
    id: 'delayed-ep',
    title: 'Delayed EP and re-entry',
    description: 'Use a fresh daily setup after a catalyst, including when the opening attempt failed or ran away.',
    principle: 'A catalyst-driven stock can give another entry after its first move. For a daily breakout, use the new shelf to define the entry trigger and stop, then confirm on the timeframe you plan to trade.',
    questions: [
      {
        prompt: 'A stock jumped on strong results, then its opening entry stopped out. The next four sessions form a tight shelf in the upper half of the initial advance. What puts it back on the ready list for a daily breakout?',
        choices: [
          'Enter at the price where the opening trade stopped out.',
          'Mark the new shelf and wait for fresh demand to clear its pivot within the new risk and price limits.',
          'Wait until a different earnings announcement gives you a new catalyst.',
        ],
        correct: 1,
        explanation: 'The event explains the original attention. The new shelf provides a daily pivot and a new failure level. The original loss is part of the record, and this entry needs its own plan.',
        refs: ['MC P3-R43', 'MC P7-R19'],
      },
      {
        prompt: 'Your daily plan requires a close above the shelf. A stock trades above ₹300 resistance during the session and closes back at ₹298 on heavy volume. What qualifies under the plan?',
        choices: [
          'Wait. The stock traded through the pivot but closed back under it.',
          'Buy at the close because volume confirmed the move.',
          'Use the opening EP entry rule and assume the intraday break qualified the daily trade.',
        ],
        correct: 0,
        explanation: 'The required daily confirmation is missing. Keep the opening and daily setups separate. A later close through a valid shelf can qualify if there is still room and its stop fits.',
        refs: ['MC P3-R43', 'MT R2'],
      },
      {
        prompt: 'You want to re-enter the same earnings idea. The first attempt lost ₹380 and the event plan allows ₹500 of total risk across attempts. A fresh setup needs ₹150 of planned risk at your usual size. How much can you risk now?',
        choices: [
          'Use ₹150. A fresh setup resets the loss limit for the event.',
          'Use ₹150 and make the stop a little tighter after the trade has filled.',
          'Use at most ₹120 of remaining risk if the resulting order still makes sense, or pass.',
        ],
        correct: 2,
        explanation: 'The same event has ₹500 − ₹380 = ₹120 of risk left in this plan. The new setup supplies a fresh trigger and stop. The earlier loss still counts against the event budget.',
        refs: ['MC P7-R19', 'DD P2-R22'],
      },
    ],
    practice: { label: 'Practise the daily breakout', route: '/swing/practice' },
  },
]
