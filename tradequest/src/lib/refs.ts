// Every coach line and playbook rule cites the video moment it comes from.
// Rule IDs match the notes in the EP knowledge base (videos/<slug>/notes.md).

export type VideoKey = 'MC' | 'DD' | 'OE' | 'MT' | 'QR' | 'AM' | 'AP' | 'SR'

export const VIDEOS: Record<VideoKey, { id: string; title: string }> = {
  MC: { id: 'okLjHxgiDqE', title: 'TradeTM · Episodic Pivots Masterclass' },
  DD: { id: '_ru5Z-DJkCA', title: 'TradeTM · EP Unfiltered Deep Dive' },
  OE: { id: '1Li8jtUP6VI', title: 'TradeTM · The 30-Minute Trading Day' },
  MT: { id: 'Uh0nThqk0Uo', title: 'TradeTM · 3 Kinds of Momentum Stocks' },
  QR: { id: 'MF_zZo1fxTs', title: 'TradeTM · Qualcomm 1999 Bar-by-Bar Replay' },
  AM: { id: 'GGB8oweq64A', title: 'TradeTM · Adapting to Changing Markets' },
  AP: { id: 'CaZdeNq-n-4', title: 'Ankur Patel · How I Plan and Execute an Intraday Trade' },
  SR: { id: 'DUurWT_UHJU', title: 'TradeTM · How to Find the Top 2% Stocks' },
}

export interface Ref {
  video: VideoKey
  rule: string
  t: number
  text: string
}

const R = (video: VideoKey, rule: string, t: number, text: string): Ref => ({ video, rule, t, text })

export const REFS = {
  // Masterclass
  'MC P1-R42': R('MC', 'P1-R42', 1749, 'Use a ₹1,000 cr market-cap floor. It also removes most 5%-circuit stocks.'),
  'MC P2-R6': R('MC', 'P2-R6', 1884, 'Ideal results: operating profit grows a little faster than revenue, and EPS follows.'),
  'MC P2-R7': R('MC', 'P2-R7', 1884, 'Reject EPS lifted by a tax rebate, exceptional gain or other non-operating income.'),
  'MC P2-R33': R('MC', 'P2-R33', 2620, "For seasonal businesses, don't be fooled by one quarter's jump. Check the same quarter last year."),
  'MC P3-R2': R('MC', 'P3-R2', 3084, 'Avoid stocks already in a very strong uptrend.'),
  'MC P3-R3': R('MC', 'P3-R3', 3084, 'Avoid stocks in strong downtrends: too much overhead supply.'),
  'MC P3-R26': R('MC', 'P3-R26', 3942, 'Study the ~20 trading days before results. A quiet base with a mild change in behaviour is good.'),
  'MC P3-R32': R('MC', 'P3-R32', 4066, 'A steep move in the last ~4–7 days before results kills the gap.'),
  'MC P3-R43': R('MC', 'P3-R43', 4434, 'A follow-through EP can form a fresh base after the original move.'),
  'MC P4-R18': R('MC', 'P4-R18', 5344, 'When a hyped stock everyone is rooting for keeps failing, be scared. Stop re-buying it.'),
  'MC P4-R29': R('MC', 'P4-R29', 5849, 'After a strong first bar, wait for a small pause near the highs (minutes 2–4) before entering. Don’t chase.'),
  'MC P4-R33': R('MC', 'P4-R33', 5971, 'Pre-compute size ("flat mathematics"). There is no time to calculate at 9:16.'),
  'MC P4-R34': R('MC', 'P4-R34', 6215, 'Place the bid as soon as the setup bar is visible.'),
  'MC P4-R36': R('MC', 'P4-R36', 6033, 'At 0.5% risk, a 2% stop gives a 25% position; a 4% stop gives ~12.5%.'),
  'MC P4-R40': R('MC', 'P4-R40', 6215, 'Practise choosing the best 2–3 gaps on light days.'),
  'MC P4-R43': R('MC', 'P4-R43', 6401, 'Add only when a pullback near the highs revalidates demand.'),
  'MC P5-R4': R('MC', 'P5-R4', 7125, 'Whether EPs are working this season is major context. Bad seasons bring repeated "gap and trap".'),
  'MC P5-R9': R('MC', 'P5-R9', 7309, '60–65% of results arrive in the last ~10 days of the season.'),
  'MC P5-R20': R('MC', 'P5-R20', 7594, 'Choose your management style from the objective you set before entry.'),
  'MC P5-R25': R('MC', 'P5-R25', 7715, 'Classify every trade as a day trade or a carry before entry. Don’t decide mid-trade.'),
  'MC P5-R28': R('MC', 'P5-R28', 7775, '"Missed is missed." If you didn’t get the entry, ignore the stock for the day.'),
  'MC P5-R33': R('MC', 'P5-R33', 7895, '"Half-ass conviction" is where trading systems break.'),
  'MC P6-R1': R('MC', 'P6-R1', 9051, 'Don’t spend attention on a ~15–16% gap. Focus on the moderate gap you can trade.'),
  'MC P6-R2': R('MC', 'P6-R2', 9051, 'Red first bar on a gap-up: buy-stop above its high.'),
  'MC P6-R4': R('MC', 'P6-R4', 9175, 'If a tracked gap goes out of action for ~3 minutes, drop it.'),
  'MC P6-R8': R('MC', 'P6-R8', 9236, 'Avoid the "middle" stop: too wide for size, too tight to survive a real pullback.'),
  'MC P6-R17': R('MC', 'P6-R17', 9609, 'Don’t judge the process by the outcome. The same execution scratched one stock and caught another.'),
  'MC P6-R20': R('MC', 'P6-R20', 9670, 'Gap-day enthusiasm fades after ~11:00.'),
  'MC P6-R23': R('MC', 'P6-R23', 9834, 'Very tight stops shake you out of big winners, in exchange for a higher win rate.'),
  'MC P6-R27': R('MC', 'P6-R27', 9956, 'Don’t trade it like a day trade and then hold it like an investment.'),
  'MC P6-R28': R('MC', 'P6-R28', 9956, 'Every style has its poison: shaken out of winners, or stuck in dead trades.'),
  'MC P6-R41': R('MC', 'P6-R41', 10375, 'Avoid hindsight. Count where the setup failed, not just where it worked.'),
  'MC P6-R45': R('MC', 'P6-R45', 10832, 'Keep gaps between ~3% and ~10%. Circuit opens show on the list but aren’t taken.'),
  'MC P7-R7': R('MC', 'P7-R7', 11527, 'Margin limits you to ~3–4 bids a day. When you’re full, you’re full.'),
  'MC P7-R10': R('MC', 'P7-R10', 11590, 'Skip a stock already extended relative to its normal range: the stop would be too wide.'),
  'MC P7-R16': R('MC', 'P7-R16', 11776, 'Raise the stop only after a pullback has been reclaimed.'),
  'MC P7-R19': R('MC', 'P7-R19', 11964, '"The entry failed, not the stock." A fresh setup can be re-entered.'),
  'MC P7-R23': R('MC', 'P7-R23', 12024, 'Busy days: 100+ results shrink to 8–10 candidates, then 3–4.'),
  'MC P7-R29': R('MC', 'P7-R29', 12299, 'Initial stop 2% or tighter. "A tight stop is a function of a tight entry."'),
  // Deep dive
  'DD P1-R2': R('DD', 'P1-R2', 910, 'A catalyst only creates a bias. It doesn’t guarantee the move.'),
  'DD P1-R7': R('DD', 'P1-R7', 1250, 'EPs in popular, in-the-news stocks don’t work well, even with a perfect chart.'),
  'DD P2-R22': R('DD', 'P2-R22', 2490, 'Selling doesn’t lock you out. A strong stock reappears; re-enter on a fresh setup.'),
  'DD P2-R23': R('DD', 'P2-R23', 2575, 'Drop the ego about re-buying higher.'),
  'DD P2-R24': R('DD', 'P2-R24', 2575, 'Every choice makes you "an idiot" in some scenario. Choose how big.'),
  'DD P2-R26': R('DD', 'P2-R26', 2635, 'Journal process lessons, not outcome regret.'),
  'DD P2-R29': R('DD', 'P2-R29', 2763, 'Watching a stock you sold is "trading your ego".'),
  'DD P2-R32': R('DD', 'P2-R32', 2950, 'At 9:15 you can take only 2–3 of 5–6 gap-ups.'),
  'DD P2-R35': R('DD', 'P2-R35', 3135, 'At 9:08, sort by gap and shortlist gaps of 3% or more.'),
  'DD P2-R37': R('DD', 'P2-R37', 3197, 'Universe: ₹1,000 cr+ market cap, no 5%-band stocks, turnover ≥ ₹5 cr.'),
  'DD P3-R3': R('DD', 'P3-R3', 3666, 'Relative volume decides nothing at the open; every results stock trades heavy.'),
  'DD P3-R31': R('DD', 'P3-R31', 4700, '"Fast" means order-entry speed, not a faster chart.'),
  'DD P4-R8': R('DD', 'P4-R8', 5789, 'Open profit is risk: 12.5% up on a 1.5% stop is ~8.5R at risk.'),
  'DD P4-R16': R('DD', 'P4-R16', 5978, 'One practice: move the stop to cost once the trade is 1R up.'),
  'DD P4-R20': R('DD', 'P4-R20', 6167, 'Search the breakeven level between 1R and 3R — never outside.'),
  'DD P4-R23': R('DD', 'P4-R23', 6229, 'If a 1R trail works as well for ~90% of trades, use 1R.'),
  'DD P4-R31': R('DD', 'P4-R31', 6419, '~80% of earnings gap-ups fail (a speaker’s data, not a study).'),
  'DD P4-R32': R('DD', 'P4-R32', 6419, 'Tight stop + fast move to cost lifts the win rate to ~70–80%, at the cost of shake-outs.'),
  'DD P4-R34': R('DD', 'P4-R34', 6484, 'EP feedback arrives by ~9:45–10:00.'),
  'DD P4-R41': R('DD', 'P4-R41', 6669, 'Pre-place the order. Typing it at 9:16 takes 15–30 seconds.'),
  'DD P5-R6': R('DD', 'P5-R6', 6837, 'Don’t put the stop at the day’s low; it is often 4–6% away and destroys the maths.'),
  'DD P5-R9': R('DD', 'P5-R9', 6881, 'Anchor the stop at the breakout bar’s low.'),
  'DD P5-R10': R('DD', 'P5-R10', 6912, 'The best EPs are immediate winners: "winning horses never come back to the gate".'),
  'DD P5-R17': R('DD', 'P5-R17', 7107, 'Only an immediate breakdown should cost the full −1R.'),
  'DD P5-R18': R('DD', 'P5-R18', 7134, 'Per 100 trades: ~30–40 losers, 40–50 breakevens, 10–15 big winners (a speaker’s report).'),
  'DD P5-R20': R('DD', 'P5-R20', 7192, 'Take all 30–40 EP trades a year: 3–6 of them make the year.'),
  'DD P5-R21': R('DD', 'P5-R21', 7226, 'Don’t judge a trailing decision in hindsight.'),
  'DD P5-R28': R('DD', 'P5-R28', 7631, 'Trade the trade, not your P&L.'),
  'DD P5-R32': R('DD', 'P5-R32', 7858, 'Drawdown is a feature of momentum trading, not a bug.'),
  // Shorter study videos
  'OE R1': R('OE', 'R1', 262, 'Compare candidates at the same minute: strength, entry location, and how fast the entry can disappear.'),
  'OE R2': R('OE', 'R2', 639, 'Find an anchor close to renewed demand, with a nearby level that proves you wrong.'),
  'OE R3': R('OE', 'R3', 1073, 'Check how much price-band room is left before taking a strong chart.'),
  'OE R5': R('OE', 'R5', 2073, 'Thrust, pause, new thrust: only then does raising the stop make sense.'),
  'MT R2': R('MT', 'R2', 611, 'Match entry, stop and hold to how the stock actually moves.'),
  'MT R4': R('MT', 'R4', 398, 'Repeatedly taking small profits can give away the larger move.'),
  'QR R2': R('QR', 'R2', 610, 'Before the next bar, plan for gap-up, flat and gap-down opens.'),
  'QR WAIT': R('QR', 'Waiting', 2993, 'The stock nearly doubled while the group waited for a perfect entry.'),
  'AM R5': R('AM', 'R5', 684, 'Judge an expansion by persistence after the first push, and the room left when you enter.'),
  'AP ORB': R('AP', 'Opening range', 512, 'Patel discusses the first-bar breakout as an alternative he usually passes on.'),
  'AP VWAP': R('AP', 'VWAP pause', 555, 'Watch for a tight pause or pullback close to VWAP after the gap.'),
  'AP RECLAIM': R('AP', 'VWAP reclaim', 895, 'After a reclaim, a fresh tight range can give a new trigger.'),
  'AP STOP': R('AP', 'Initial stop', 1104, 'Patel describes an initial stop around 1–2% for his intraday trades.'),
  'SR BREADTH': R('SR', 'Sector participation', 592, 'Inspect the constituent charts. One or two heavyweights can drive a sector index.'),
} as const satisfies Record<string, Ref>

export type RefId = keyof typeof REFS

export function refUrl(id: RefId): string {
  const r = REFS[id]
  return `https://youtu.be/${VIDEOS[r.video].id}?t=${r.t}`
}

export function refStamp(t: number): string {
  const h = Math.floor(t / 3600)
  const m = Math.floor((t % 3600) / 60)
  const s = t % 60
  return h ? `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}` : `${m}:${String(s).padStart(2, '0')}`
}
