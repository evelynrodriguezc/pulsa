import { expect, test } from 'vitest'
import { candlesFromPath } from './path'

test('hits waypoints exactly and keeps OHLC valid', () => {
  const c = candlesFromPath([
    [0, 100],
    [10, 120],
    [20, 90],
  ])
  expect(c).toHaveLength(21)
  expect(c[10].close).toBe(120)
  expect(c[20].close).toBe(90)
  for (const k of c) {
    expect(k.high).toBeGreaterThanOrEqual(Math.max(k.open, k.close))
    expect(k.low).toBeLessThanOrEqual(Math.min(k.open, k.close))
  }
})
