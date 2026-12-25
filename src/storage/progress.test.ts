import { describe, expect, test, vi } from 'vitest'
import {
  completeLesson,
  emptyProgress,
  loadProgress,
  parseProgress,
  recordGuess,
  saveProgress,
  STORAGE_KEY,
} from './progress'

describe('progress', () => {
  test('round-trips through localStorage', () => {
    const p = completeLesson(recordGuess(emptyProgress(), true), 'trends')
    saveProgress(p)
    expect(loadProgress()).toEqual(p)
  })

  test('returns defaults for missing or corrupt data', () => {
    expect(loadProgress()).toEqual(emptyProgress())
    localStorage.setItem(STORAGE_KEY, '{not json')
    expect(loadProgress()).toEqual(emptyProgress())
  })

  test('returns defaults on unknown version', () => {
    expect(parseProgress({ version: 99, completedLessons: ['x'] })).toEqual(emptyProgress())
  })

  test('sanitizes bad fields', () => {
    const p = parseProgress({
      version: 1,
      completedLessons: ['a', 'a', 3, 'b'],
      guess: { played: 2, correct: 5, streak: -1, bestStreak: 1.5 },
      disclaimerAccepted: 'yes',
    })
    expect(p.completedLessons).toEqual(['a', 'b'])
    expect(p.guess).toEqual({ played: 2, correct: 2, streak: 0, bestStreak: 0 })
    expect(p.disclaimerAccepted).toBe(false)
  })

  test('survives storage that throws', () => {
    const get = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('blocked')
    })
    const set = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('blocked')
    })
    expect(loadProgress()).toEqual(emptyProgress())
    expect(() => saveProgress(emptyProgress())).not.toThrow()
    get.mockRestore()
    set.mockRestore()
  })

  test('tracks streaks', () => {
    let p = emptyProgress()
    p = recordGuess(p, true)
    p = recordGuess(p, true)
    p = recordGuess(p, false)
    p = recordGuess(p, true)
    expect(p.guess).toEqual({ played: 4, correct: 3, streak: 1, bestStreak: 2 })
  })

  test('completeLesson is idempotent', () => {
    const p = completeLesson(emptyProgress(), 'x')
    expect(completeLesson(p, 'x')).toBe(p)
  })
})
