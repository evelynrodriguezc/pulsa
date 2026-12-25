import { describe, expect, test } from 'vitest'
import { combineByDate, dailyToWeekly, parseEcbCsv, splitCsvLine, weekStart } from './ecb'

const csv = [
  'KEY,FREQ,TIME_PERIOD,OBS_VALUE,TITLE_COMPL',
  'EXR.D.USD,D,2026-12-02,1.0856,"ECB rate, 2.15 pm"',
  'EXR.D.USD,D,2026-12-01,1.0907,"ECB rate, 2.15 pm"',
  'EXR.D.USD,D,2026-12-03,,"missing"',
  '',
].join('\n')

describe('ECB parsing', () => {
  test('splits quoted fields', () => {
    expect(splitCsvLine('a,"b, c","d ""e"""')).toEqual(['a', 'b, c', 'd "e"'])
  })

  test('parses, sorts and skips empty values', () => {
    expect(parseEcbCsv(csv)).toEqual([
      { date: '2026-12-01', value: 1.0907 },
      { date: '2026-12-02', value: 1.0856 },
    ])
  })

  test('rejects unexpected headers', () => {
    expect(() => parseEcbCsv('A,B\n1,2')).toThrow()
  })
})

describe('weekly aggregation', () => {
  test('weekStart returns the Monday', () => {
    const monday = Date.UTC(2026, 11, 21) / 1000
    expect(weekStart('2026-12-21')).toBe(monday)
    expect(weekStart('2026-12-25')).toBe(monday)
    expect(weekStart('2026-12-27')).toBe(monday) // Sunday belongs to the same ISO week
    expect(weekStart('2026-12-28')).toBe(monday + 7 * 86_400)
  })

  test('builds OHLC per week', () => {
    const candles = dailyToWeekly(
      [
        { date: '2026-12-21', value: 1.1 },
        { date: '2026-12-22', value: 1.15 },
        { date: '2026-12-23', value: 1.05 },
        { date: '2026-12-24', value: 1.12 },
        { date: '2026-12-28', value: 1.2 },
      ],
      4,
    )
    expect(candles).toEqual([
      { time: weekStart('2026-12-21'), open: 1.1, high: 1.15, low: 1.05, close: 1.12 },
      { time: weekStart('2026-12-28'), open: 1.2, high: 1.2, low: 1.2, close: 1.2 },
    ])
  })

  test('combineByDate crosses rates on shared dates', () => {
    const eurJpy = [
      { date: '2026-12-01', value: 160 },
      { date: '2026-12-02', value: 162 },
    ]
    const eurUsd = [{ date: '2026-12-02', value: 1.08 }]
    const usdJpy = combineByDate(eurJpy, eurUsd, (jpy, usd) => jpy / usd)
    expect(usdJpy).toHaveLength(1)
    expect(usdJpy[0].value).toBeCloseTo(150)
  })
})
