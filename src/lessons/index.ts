import { candleAnatomy } from './candle-anatomy'
import { patterns } from './patterns'
import { supportResistance } from './support-resistance'
import { trends } from './trends'
import type { Lesson } from './types'

export const lessons: Lesson[] = [candleAnatomy, trends, supportResistance, patterns]

export function getLesson(id: string): Lesson | undefined {
  return lessons.find((l) => l.id === id)
}
