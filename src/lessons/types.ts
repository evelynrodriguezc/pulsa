import type { ChartLine, ChartMarker } from '../components/Chart'
import type { Candle } from '../data/types'
import type { Loc } from '../strings/locale'

export type LessonMarker = Omit<ChartMarker, 'text'> & { text?: Loc }
export type LessonLine = Omit<ChartLine, 'label'> & { label?: Loc }

export interface LessonChart {
  candles: Candle[]
  markers?: LessonMarker[]
  lines?: LessonLine[]
}

export interface LessonStep {
  title: Loc
  body: Loc
  chart: LessonChart
}

export interface Quiz {
  question: Loc
  chart: LessonChart
  options: Loc[]
  answer: number
  explanation: Loc
}

export interface Lesson {
  id: string
  title: Loc
  summary: Loc
  steps: LessonStep[]
  quiz: Quiz
}

/** Bilingual text helper: L('English', 'Español'). */
export function L(en: string, es: string): Loc {
  return { en, es }
}

/** Time of the i-th candle, for placing markers. */
export function at(candles: Candle[], i: number): number {
  return candles[i].time
}
