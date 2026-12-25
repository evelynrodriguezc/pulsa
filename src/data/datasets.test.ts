import { describe, expect, test } from 'vitest'
import { pickRound } from '../game/rounds'
import { mulberry32 } from './synthetic'
import { datasets } from '.'

describe.each(datasets.map((d) => [d.id, d] as const))('dataset %s', (_id, ds) => {
  test('has valid, ordered OHLC candles', () => {
    expect(ds.candles.length).toBeGreaterThan(500)
    ds.candles.forEach((c, i) => {
      expect(c.high).toBeGreaterThanOrEqual(Math.max(c.open, c.close))
      expect(c.low).toBeLessThanOrEqual(Math.min(c.open, c.close))
      expect(c.low).toBeGreaterThan(0)
      if (i > 0) expect(c.time).toBeGreaterThan(ds.candles[i - 1].time)
    })
  })

  test('records source and license', () => {
    expect(ds.source).toMatch(/European Central Bank/)
    expect(ds.license).not.toBe('')
  })

  test('yields game rounds', () => {
    expect(pickRound(ds.candles, mulberry32(5), { contextLength: 60, horizon: 10 })).not.toBeNull()
  })
})
