import { candlesFromPath } from '../data/path'
import { at, L, type Lesson } from './types'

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
  title: L('Trends', 'Tendencias'),
  summary: L(
    'Spot uptrends, downtrends and ranges using highs and lows.',
    'Identifica tendencias alcistas, bajistas y rangos usando máximos y mínimos.',
  ),
  steps: [
    {
      title: L(
        'Uptrend: higher highs, higher lows',
        'Tendencia alcista: máximos y mínimos más altos',
      ),
      body: L(
        'Price rarely moves in a straight line. In an uptrend each push up reaches a higher high, and each pullback stops at a higher low than the one before.',
        'El precio casi nunca se mueve en línea recta. En una tendencia alcista cada impulso llega a un máximo más alto, y cada retroceso se detiene en un mínimo más alto que el anterior.',
      ),
      chart: {
        candles: up,
        markers: [
          { time: at(up, 8), position: 'aboveBar', text: L('High', 'Máximo'), color: 'up' },
          { time: at(up, 13), position: 'belowBar', text: L('Low', 'Mínimo'), color: 'up' },
          {
            time: at(up, 22),
            position: 'aboveBar',
            text: L('Higher high', 'Máx. más alto'),
            color: 'up',
          },
          {
            time: at(up, 27),
            position: 'belowBar',
            text: L('Higher low', 'Mín. más alto'),
            color: 'up',
          },
          {
            time: at(up, 36),
            position: 'aboveBar',
            text: L('Higher high', 'Máx. más alto'),
            color: 'up',
          },
        ],
      },
    },
    {
      title: L(
        'Downtrend: lower highs, lower lows',
        'Tendencia bajista: máximos y mínimos más bajos',
      ),
      body: L(
        'The mirror image. Each drop makes a lower low, and each bounce fails at a lower high. As long as that sequence holds, the trend is down.',
        'Es la imagen inversa. Cada caída marca un mínimo más bajo y cada rebote fracasa en un máximo más bajo. Mientras esa secuencia se mantenga, la tendencia es bajista.',
      ),
      chart: {
        candles: down,
        markers: [
          { time: at(down, 8), position: 'belowBar', text: L('Low', 'Mínimo'), color: 'down' },
          {
            time: at(down, 13),
            position: 'aboveBar',
            text: L('Lower high', 'Máx. más bajo'),
            color: 'down',
          },
          {
            time: at(down, 22),
            position: 'belowBar',
            text: L('Lower low', 'Mín. más bajo'),
            color: 'down',
          },
          {
            time: at(down, 27),
            position: 'aboveBar',
            text: L('Lower high', 'Máx. más bajo'),
            color: 'down',
          },
          {
            time: at(down, 36),
            position: 'belowBar',
            text: L('Lower low', 'Mín. más bajo'),
            color: 'down',
          },
        ],
      },
    },
    {
      title: L('Range: no clear direction', 'Rango: sin dirección clara'),
      body: L(
        'When highs and lows stay at roughly the same levels, the market is ranging (moving sideways). Trend-following ideas work poorly here.',
        'Cuando máximos y mínimos se quedan en niveles parecidos, el mercado está en rango (lateral). Las ideas de seguir la tendencia funcionan mal aquí.',
      ),
      chart: {
        candles: side,
        lines: [
          { price: 110, label: L('Range high', 'Techo del rango') },
          { price: 100, label: L('Range low', 'Suelo del rango') },
        ],
      },
    },
    {
      title: L(
        'A trend ends when the sequence breaks',
        'Una tendencia termina cuando se rompe la secuencia',
      ),
      body: L(
        'In an uptrend, the first warning is a pullback that falls below the last higher low. It does not guarantee a reversal, but the uptrend structure is broken.',
        'En una tendencia alcista, el primer aviso es un retroceso que cae por debajo del último mínimo más alto. No garantiza un giro, pero la estructura alcista se rompe.',
      ),
      chart: {
        candles: up,
        lines: [
          { price: 115, label: L('Last higher low', 'Último mínimo más alto'), color: 'down' },
        ],
      },
    },
  ],
  quiz: {
    question: L('What kind of market is this?', '¿Qué tipo de mercado es este?'),
    chart: { candles: quiz },
    options: [
      L('Uptrend', 'Tendencia alcista'),
      L('Downtrend', 'Tendencia bajista'),
      L('Range', 'Rango'),
    ],
    answer: 1,
    explanation: L(
      'Each bounce peaks lower than the previous one and each drop goes deeper: lower highs and lower lows.',
      'Cada rebote llega más abajo que el anterior y cada caída va más profundo: máximos y mínimos más bajos.',
    ),
  },
}
