import { candlesFromPath } from '../data/path'
import { at, type Lesson } from './types'

const doubleTop = candlesFromPath(
  [
    [0, 80],
    [12, 100],
    [18, 91],
    [25, 100.3],
    [32, 90.5],
    [38, 84],
  ],
  { seed: 31 },
)

const doubleBottom = candlesFromPath(
  [
    [0, 120],
    [12, 100],
    [18, 109],
    [25, 99.7],
    [32, 109.5],
    [38, 116],
  ],
  { seed: 32 },
)

const headShoulders = candlesFromPath(
  [
    [0, 80],
    [8, 96],
    [12, 90],
    [19, 104],
    [24, 90.5],
    [30, 96.5],
    [35, 89.5],
    [40, 84],
  ],
  { seed: 33 },
)

const bullFlag = candlesFromPath(
  [
    [0, 50],
    [8, 66],
    [11, 63.5],
    [13, 65],
    [16, 62.5],
    [18, 64],
    [20, 62],
    [27, 72],
  ],
  { seed: 34, noise: 0.004 },
)

const ascTriangle = candlesFromPath(
  [
    [0, 88],
    [6, 100],
    [11, 91],
    [16, 100],
    [20, 94],
    [24, 100],
    [27, 97],
    [33, 106],
  ],
  { seed: 35, noise: 0.004 },
)

const quiz = candlesFromPath(
  [
    [0, 140],
    [10, 120],
    [16, 131],
    [23, 120.4],
    [29, 130.5],
  ],
  { seed: 36 },
)

export const patterns: Lesson = {
  id: 'patterns',
  title: 'Basic chart patterns',
  summary: 'Five classic shapes: double top and bottom, head and shoulders, flag, triangle.',
  steps: [
    {
      title: 'Double top',
      body: 'Price hits roughly the same high twice and fails both times. The low between the two peaks is the neckline. A close below it suggests the uptrend is over.',
      chart: {
        candles: doubleTop,
        lines: [{ price: 91, label: 'Neckline', color: 'down' }],
        markers: [
          { time: at(doubleTop, 12), position: 'aboveBar', text: 'Top 1', color: 'down' },
          { time: at(doubleTop, 25), position: 'aboveBar', text: 'Top 2', color: 'down' },
        ],
      },
    },
    {
      title: 'Double bottom',
      body: 'The mirror image: two lows at about the same level, then a break above the high between them. Sellers failed twice to push lower.',
      chart: {
        candles: doubleBottom,
        lines: [{ price: 109, label: 'Neckline', color: 'up' }],
        markers: [
          { time: at(doubleBottom, 12), position: 'belowBar', text: 'Bottom 1', color: 'up' },
          { time: at(doubleBottom, 25), position: 'belowBar', text: 'Bottom 2', color: 'up' },
        ],
      },
    },
    {
      title: 'Head and shoulders',
      body: 'Three peaks: a higher one (the head) between two lower ones (the shoulders). The lows between them form the neckline. Breaking it often ends an uptrend.',
      chart: {
        candles: headShoulders,
        lines: [{ price: 90, label: 'Neckline', color: 'down' }],
        markers: [
          { time: at(headShoulders, 8), position: 'aboveBar', text: 'Shoulder' },
          { time: at(headShoulders, 19), position: 'aboveBar', text: 'Head' },
          { time: at(headShoulders, 30), position: 'aboveBar', text: 'Shoulder' },
        ],
      },
    },
    {
      title: 'Bull flag',
      body: 'A sharp move up (the pole) followed by a short, shallow drift down (the flag). It is a pause, not a reversal. A break above the flag suggests the move continues.',
      chart: {
        candles: bullFlag,
        markers: [
          { time: at(bullFlag, 8), position: 'aboveBar', text: 'Pole top', color: 'up' },
          { time: at(bullFlag, 21), position: 'belowBar', text: 'Breakout', color: 'up' },
        ],
      },
    },
    {
      title: 'Ascending triangle',
      body: 'Flat resistance on top, rising lows underneath. Buyers keep stepping in higher, squeezing price against the ceiling. A close above resistance is the breakout.',
      chart: {
        candles: ascTriangle,
        lines: [{ price: 100, label: 'Flat resistance', color: 'down' }],
        markers: [
          { time: at(ascTriangle, 11), position: 'belowBar', text: 'Higher low', color: 'up' },
          { time: at(ascTriangle, 20), position: 'belowBar', text: 'Higher low', color: 'up' },
        ],
      },
    },
    {
      title: 'Patterns are probabilities',
      body: 'No pattern works every time. Wait for confirmation (a close through the neckline or resistance) and remember that a failed pattern is information too.',
      chart: { candles: doubleTop },
    },
  ],
  quiz: {
    question: 'Which pattern is forming here?',
    chart: { candles: quiz },
    options: ['Double bottom', 'Head and shoulders', 'Bull flag'],
    answer: 0,
    explanation:
      'Two lows near 120 with a bounce to about 131 in between. A close above 131 would confirm the double bottom.',
  },
}
