import { describe, expect, test } from 'vitest'
import { syntheticCandles } from './synthetic'

describe('syntheticCandles', () => {
  test('is deterministic for a seed', () => {
    expect(syntheticCandles({ seed: 1, count: 50 })).toEqual(
      syntheticCandles({ seed: 1, count: 50 }),
    )
  })

  test('produces valid OHLC with increasing time', () => {
    const c = syntheticCandles({ seed: 3, count: 200 })
    expect(c).toHaveLength(200)
    for (let i = 0; i < c.length; i++) {
      expect(c[i].high).toBeGreaterThanOrEqual(Math.max(c[i].open, c[i].close))
      expect(c[i].low).toBeLessThanOrEqual(Math.min(c[i].open, c[i].close))
      if (i > 0) expect(c[i].time).toBeGreaterThan(c[i - 1].time)
    }
  })
})
