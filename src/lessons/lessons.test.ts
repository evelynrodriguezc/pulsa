import { describe, expect, test } from 'vitest'
import { lessons } from '.'

describe('lessons content', () => {
  test('ids are unique', () => {
    const ids = lessons.map((l) => l.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  test.each(lessons.map((l) => [l.id, l] as const))('%s is well formed', (_id, lesson) => {
    expect(lesson.steps.length).toBeGreaterThan(0)
    expect(lesson.quiz.answer).toBeGreaterThanOrEqual(0)
    expect(lesson.quiz.answer).toBeLessThan(lesson.quiz.options.length)
    for (const chart of [...lesson.steps.map((s) => s.chart), lesson.quiz.chart]) {
      expect(chart.candles.length).toBeGreaterThan(0)
      const times = new Set(chart.candles.map((c) => c.time))
      for (const m of chart.markers ?? []) expect(times.has(m.time)).toBe(true)
    }
  })
})
