import type { ChartLine, ChartMarker } from '../components/Chart'
import type { Candle } from '../data/types'

export interface LessonChart {
  candles: Candle[]
  markers?: ChartMarker[]
  lines?: ChartLine[]
}

export interface LessonStep {
  title: string
  body: string
  chart: LessonChart
}

export interface Quiz {
  question: string
  chart: LessonChart
  options: string[]
  answer: number
  explanation: string
}

export interface Lesson {
  id: string
  title: string
  summary: string
  steps: LessonStep[]
  quiz: Quiz
}

/** Time of the i-th candle, for placing markers. */
export function at(candles: Candle[], i: number): number {
  return candles[i].time
}
