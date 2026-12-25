import { candlesFromPath } from '../data/path'
import { at, type Lesson } from './types'

const range = candlesFromPath(
  [
    [0, 104],
    [6, 96],
    [12, 109],
    [18, 95.5],
    [25, 110],
    [31, 96],
    [38, 108],
  ],
  { seed: 21 },
)

const flip = candlesFromPath(
  [
    [0, 92],
    [6, 99.5],
    [10, 94],
    [16, 100],
    [20, 95],
    [26, 108],
    [31, 100.5],
    [38, 114],
  ],
  { seed: 22 },
)

const quiz = candlesFromPath(
  [
    [0, 60],
    [6, 70],
    [11, 63],
    [17, 70.2],
    [22, 64],
    [28, 69.8],
    [31, 67],
  ],
  { seed: 23 },
)

export const supportResistance: Lesson = {
  id: 'support-resistance',
  title: 'Support and resistance',
  summary: 'Find price levels where the market keeps turning.',
  steps: [
    {
      title: 'Support: where buyers show up',
      body: 'Support is a price zone where falling price has stopped and turned up more than once. Traders remember these levels, so buyers often step in there again.',
      chart: {
        candles: range,
        lines: [{ price: 96, label: 'Support', color: 'up' }],
        markers: [
          { time: at(range, 6), position: 'belowBar', color: 'up' },
          { time: at(range, 18), position: 'belowBar', color: 'up' },
          { time: at(range, 31), position: 'belowBar', color: 'up' },
        ],
      },
    },
    {
      title: 'Resistance: where sellers show up',
      body: 'Resistance is the opposite: a zone where rising price has stalled and turned down. The more times a level is tested, the more attention it gets.',
      chart: {
        candles: range,
        lines: [
          { price: 96, label: 'Support', color: 'up' },
          { price: 109.5, label: 'Resistance', color: 'down' },
        ],
      },
    },
    {
      title: 'Zones, not exact lines',
      body: 'Price rarely turns at the exact same cent. Think of these levels as zones. Wicks poking slightly through a level are normal and do not mean it broke.',
      chart: {
        candles: range,
        lines: [
          { price: 97, label: '', color: 'up' },
          { price: 95, label: 'Support zone', color: 'up' },
        ],
      },
    },
    {
      title: 'Broken resistance can become support',
      body: 'When price closes clearly above resistance, that old ceiling often acts as a floor on the next pullback. This is called a role reversal or flip.',
      chart: {
        candles: flip,
        lines: [{ price: 100, label: 'Resistance -> support' }],
        markers: [{ time: at(flip, 31), position: 'belowBar', text: 'Retest', color: 'up' }],
      },
    },
  ],
  quiz: {
    question: 'Price is near 70 again. Based on the chart, what is 70?',
    chart: { candles: quiz },
    options: ['Support', 'Resistance', 'Not a meaningful level'],
    answer: 1,
    explanation:
      'Price has turned down near 70 three times. That makes it resistance until price closes clearly above it.',
  },
}
