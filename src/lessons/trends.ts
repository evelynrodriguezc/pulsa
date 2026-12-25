import { candlesFromPath } from '../data/path'
import { at, type Lesson } from './types'

const up = candlesFromPath(
  [
    [0, 100],
    [8, 112],
    [13, 106],
    [22, 122],
    [27, 115],
    [36, 132],
    [40, 128],
  ],
  { seed: 11 },
)

const down = candlesFromPath(
  [
    [0, 140],
    [8, 126],
    [13, 132],
    [22, 116],
    [27, 123],
    [36, 104],
    [40, 108],
  ],
  { seed: 12 },
)

const side = candlesFromPath(
  [
    [0, 100],
    [7, 110],
    [14, 100],
    [21, 110],
    [28, 100],
    [35, 109],
    [40, 103],
  ],
  { seed: 13 },
)

const quiz = candlesFromPath(
  [
    [0, 80],
    [7, 74],
    [11, 78],
    [19, 69],
    [23, 73],
    [31, 63],
    [34, 66],
  ],
  { seed: 14 },
)

export const trends: Lesson = {
  id: 'trends',
  title: 'Trends',
  summary: 'Spot uptrends, downtrends and ranges using highs and lows.',
  steps: [
    {
      title: 'Uptrend: higher highs, higher lows',
      body: 'Price rarely moves in a straight line. In an uptrend each push up reaches a higher high, and each pullback stops at a higher low than the one before.',
      chart: {
        candles: up,
        markers: [
          { time: at(up, 8), position: 'aboveBar', text: 'High', color: 'up' },
          { time: at(up, 13), position: 'belowBar', text: 'Low', color: 'up' },
          { time: at(up, 22), position: 'aboveBar', text: 'Higher high', color: 'up' },
          { time: at(up, 27), position: 'belowBar', text: 'Higher low', color: 'up' },
          { time: at(up, 36), position: 'aboveBar', text: 'Higher high', color: 'up' },
        ],
      },
    },
    {
      title: 'Downtrend: lower highs, lower lows',
      body: 'The mirror image. Each drop makes a lower low, and each bounce fails at a lower high. As long as that sequence holds, the trend is down.',
      chart: {
        candles: down,
        markers: [
          { time: at(down, 8), position: 'belowBar', text: 'Low', color: 'down' },
          { time: at(down, 13), position: 'aboveBar', text: 'Lower high', color: 'down' },
          { time: at(down, 22), position: 'belowBar', text: 'Lower low', color: 'down' },
          { time: at(down, 27), position: 'aboveBar', text: 'Lower high', color: 'down' },
          { time: at(down, 36), position: 'belowBar', text: 'Lower low', color: 'down' },
        ],
      },
    },
    {
      title: 'Range: no clear direction',
      body: 'When highs and lows stay at roughly the same levels, the market is ranging (moving sideways). Trend-following ideas work poorly here.',
      chart: {
        candles: side,
        lines: [
          { price: 110, label: 'Range high' },
          { price: 100, label: 'Range low' },
        ],
      },
    },
    {
      title: 'A trend ends when the sequence breaks',
      body: 'In an uptrend, the first warning is a pullback that falls below the last higher low. It does not guarantee a reversal, but the uptrend structure is broken.',
      chart: {
        candles: up,
        lines: [{ price: 115, label: 'Last higher low', color: 'down' }],
      },
    },
  ],
  quiz: {
    question: 'What kind of market is this?',
    chart: { candles: quiz },
    options: ['Uptrend', 'Downtrend', 'Range'],
    answer: 1,
    explanation:
      'Each bounce peaks lower than the previous one and each drop goes deeper: lower highs and lower lows.',
  },
}
