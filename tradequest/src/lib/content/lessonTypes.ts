import type { RefId } from '../refs'
import type { Bar } from '../types'

export interface LessonChart {
  timeframe: 'daily' | 'intraday'
  bars: Bar[]
  lines?: { price: number; label: string; kind: 'pivot' | 'stop' }[]
  vwap?: number[]
}

export interface LessonQuestion {
  prompt: string
  choices: string[]
  correct: number
  explanation: string
  refs?: RefId[]
  chart?: LessonChart
}

export interface Lesson {
  id: string
  title: string
  description: string
  principle: string
  questions: LessonQuestion[]
  practice?: { label: string; route: string }
}
