import type { Save } from './store'

export type LevelKind = 'dojo' | 'results' | 'board' | 'context' | 'mission' | 'season' | 'soon'

export interface LevelDef {
  id: string
  num: number
  title: string
  kind: LevelKind
  does: string
  learns: string
  pass: string
  requires?: string
}

export const LEVELS: LevelDef[] = [
  {
    id: 'L0', num: 0, title: 'Survive first', kind: 'dojo',
    does: 'Size 20 positions with no chart. Face a gap through a stop and a stop-limit that never fills.',
    learns: 'Risk is set before entry. Size is an output. The planned loss is not the worst case.',
    pass: '16 of 20 correct',
  },
  {
    id: 'L1', num: 1, title: 'Read the results', kind: 'results', requires: 'L0',
    does: 'Read ten quarterly results tables and name what is really going on.',
    learns: 'Real operating growth versus one-off EPS, seasonal jumps, turnarounds and margin squeezes.',
    pass: '7 of 10 correct',
  },
  {
    id: 'L2', num: 2, title: 'Screen the morning', kind: 'board', requires: 'L1',
    does: 'Cut three 9:08 gap boards down to the names worth a tile.',
    learns: 'Universe, gap band, price-band room, turnover, run-ups and the traps that look like opportunities.',
    pass: '60% average',
  },
  {
    id: 'L3', num: 3, title: 'Read the daily chart', kind: 'context', requires: 'L2',
    does: 'Grade the context of eight stocks the night before their gap.',
    learns: 'Neglect and quiet bases versus run-ups, downtrends and extended trends.',
    pass: '6 of 8 correct',
  },
  {
    id: 'L4', num: 4, title: 'Pull the trigger', kind: 'mission', requires: 'L3',
    does: 'Play Day-0 opens on 1-minute bars: four drills, then the Opening Bell boss.',
    learns: 'Anchor, red first bar, maximum entry, missed is missed, and why a planned loss beats a lucky chase.',
    pass: 'Average process score 70+',
  },
  {
    id: 'L5', num: 5, title: 'Manage and exit', kind: 'mission', requires: 'L4',
    does: 'Tune five trailing styles on 30 trades, then manage three trades where the exit decides everything.',
    learns: 'Trail only after a reclaim. Tight trails cut winners. Open profit is risk.',
    pass: 'Average process score 70+',
  },
  {
    id: 'L6', num: 6, title: 'Second chances', kind: 'soon', requires: 'L5',
    does: 'Re-entries, follow-through bases, failure resets and the nine-path plan for the next open.',
    learns: 'A second attempt needs fresh evidence. The entry failed, not the stock.',
    pass: 'Coming next',
  },
  {
    id: 'L7', num: 7, title: 'The desk', kind: 'soon', requires: 'L6',
    does: 'Six to eight tiles at once, three positions at most, an open trade demanding attention.',
    learns: 'Rank by how fast the entry can disappear. Margin forces choices.',
    pass: 'Coming next',
  },
  {
    id: 'L8', num: 8, title: 'The season', kind: 'season', requires: 'L5',
    does: 'Trade a compressed results season, 12 or 30 days, with the traps switched on.',
    learns: 'A few winners pay for many scratches. Consistency beats picking.',
    pass: 'Finish a season',
  },
]

export function isUnlocked(save: Save, l: LevelDef): boolean {
  if (save.unlockAll) return l.kind !== 'soon'
  if (l.kind === 'soon') return false
  if (!l.requires) return true
  return !!save.levels[l.requires]?.done
}

export function nextLevel(save: Save): LevelDef {
  return LEVELS.find((l) => isUnlocked(save, l) && !save.levels[l.id]?.done && l.kind !== 'soon') ?? LEVELS[LEVELS.length - 1]
}

export function freePlayUnlocked(save: Save): boolean {
  return save.unlockAll || !!save.levels['L4']?.done
}
