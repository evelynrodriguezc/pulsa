import { describe, expect, test } from 'vitest'
import type { Candle } from '../data/types'
import { mulberry32, syntheticCandles } from '../data/synthetic'
import { isCorrect, pickRound, roundAt } from './rounds'

function line(closes: number[]): Candle[] {
  return closes.map((c, i) => ({ time: i * 60, open: c, high: c, low: c, close: c }))
}

describe('roundAt', () => {
  test('splits visible and hidden around the cut', () => {
    const candles = line([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])
    const r = roundAt(candles, 4, { contextLength: 3, horizon: 2 })
    expect(r.visible.map((c) => c.close)).toEqual([3, 4, 5])
    expect(r.hidden.map((c) => c.close)).toEqual([6, 7])
    expect(r.outcome).toBe('up')
    expect(r.change).toBeCloseTo(0.4)
  })

  test('detects down moves', () => {
    const r = roundAt(line([10, 9, 8, 7, 6]), 1, { contextLength: 2, horizon: 3 })
    expect(r.outcome).toBe('down')
    expect(isCorrect(r, 'down')).toBe(true)
    expect(isCorrect(r, 'up')).toBe(false)
  })

  test('rejects cuts without enough context or horizon', () => {
    const candles = line([1, 2, 3, 4, 5])
    expect(() => roundAt(candles, 0, { contextLength: 2, horizon: 1 })).toThrow(RangeError)
    expect(() => roundAt(candles, 4, { contextLength: 2, horizon: 1 })).toThrow(RangeError)
  })
})

describe('pickRound', () => {
  test('returns rounds with the requested sizes and a big enough move', () => {
    const candles = syntheticCandles({ seed: 9, count: 400 })
    const rand = mulberry32(1)
    for (let i = 0; i < 20; i++) {
      const r = pickRound(candles, rand, { contextLength: 40, horizon: 8, minMove: 0.02 })
      expect(r).not.toBeNull()
      expect(r!.visible).toHaveLength(40)
      expect(r!.hidden).toHaveLength(8)
      expect(Math.abs(r!.change)).toBeGreaterThanOrEqual(0.02)
      expect(r!.hidden[0].time).toBeGreaterThan(r!.visible[39].time)
    }
  })

  test('returns null for a flat series', () => {
    expect(
      pickRound(line(Array(100).fill(5)), Math.random, { contextLength: 10, horizon: 5 }),
    ).toBeNull()
  })

  test('returns null when series is too short', () => {
    expect(pickRound(line([1, 2, 3]), Math.random, { contextLength: 10, horizon: 5 })).toBeNull()
  })
})
