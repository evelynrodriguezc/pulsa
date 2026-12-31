import type { Candle } from '../data/types'
import { at, L, type Lesson } from './types'

const day = 86_400
const t0 = Date.UTC(2021, 0, 4) / 1000

function c(i: number, open: number, high: number, low: number, close: number): Candle {
  return { time: t0 + i * day, open, high, low, close }
}

const bullBear = [
  c(0, 100, 101, 99, 100.5),
  c(1, 100.5, 101.5, 99.5, 101),
  c(2, 101, 106.5, 100.5, 106), // big bullish
  c(3, 106, 106.5, 105, 105.5),
  c(4, 105.5, 106, 100, 100.5), // big bearish
  c(5, 100.5, 101.5, 100, 101),
]

const wicks = [
  c(0, 104, 104.5, 103, 103.5),
  c(1, 103.5, 104, 102, 102.5),
  c(2, 102.5, 103, 97, 102.8), // hammer: long lower wick
  c(3, 102.8, 104, 102.5, 103.8),
  c(4, 103.8, 108, 103.5, 104), // long upper wick
  c(5, 104, 104.5, 103, 103.2),
]

const doji = [
  c(0, 100, 102, 99.5, 101.5),
  c(1, 101.5, 103.5, 101, 103),
  c(2, 103, 104.5, 101.5, 103.05), // doji
  c(3, 103.05, 103.5, 101, 101.5),
  c(4, 101.5, 102, 100, 100.5),
]

const quizCandles = [
  c(0, 110, 111, 108, 108.5),
  c(1, 108.5, 109, 106, 106.5),
  c(2, 106.5, 107, 100, 106.2),
  c(3, 106.2, 108, 106, 107.5),
]

export const candleAnatomy: Lesson = {
  id: 'candle-anatomy',
  title: L('Candle anatomy', 'Anatomía de una vela'),
  summary: L(
    'Read one candle: open, high, low, close, body and wicks.',
    'Lee una vela: apertura, máximo, mínimo, cierre, cuerpo y mechas.',
  ),
  steps: [
    {
      title: L('Each candle is one period', 'Cada vela es un periodo'),
      body: L(
        'A candle summarizes price over one period (here, one day). It shows four prices: where it opened, the highest and lowest it reached, and where it closed.',
        'Una vela resume el precio durante un periodo (aquí, un día). Muestra cuatro precios: dónde abrió, el máximo y el mínimo que alcanzó, y dónde cerró.',
      ),
      chart: { candles: bullBear },
    },
    {
      title: L('Green means close above open', 'Verde: cerró por encima de la apertura'),
      body: L(
        'The thick part is the body: the distance between open and close. A green (bullish) candle closed higher than it opened. A red (bearish) candle closed lower. A big body means one side was clearly in control that period.',
        'La parte gruesa es el cuerpo: la distancia entre apertura y cierre. Una vela verde (alcista) cerró más arriba de donde abrió. Una vela roja (bajista) cerró más abajo. Un cuerpo grande indica que un lado tuvo claramente el control ese periodo.',
      ),
      chart: {
        candles: bullBear,
        markers: [
          {
            time: at(bullBear, 2),
            position: 'belowBar',
            text: L('Bullish', 'Alcista'),
            color: 'up',
          },
          {
            time: at(bullBear, 4),
            position: 'aboveBar',
            text: L('Bearish', 'Bajista'),
            color: 'down',
          },
        ],
      },
    },
    {
      title: L('Wicks show rejected prices', 'Las mechas muestran precios rechazados'),
      body: L(
        'The thin lines are wicks (or shadows). They mark prices that were reached but not held. A long lower wick means sellers pushed price down and buyers pushed it back up. A long upper wick means the opposite.',
        'Las líneas finas son las mechas (o sombras). Marcan precios que se alcanzaron pero no se mantuvieron. Una mecha inferior larga significa que los vendedores bajaron el precio y los compradores lo devolvieron arriba. Una mecha superior larga significa lo contrario.',
      ),
      chart: {
        candles: wicks,
        markers: [
          {
            time: at(wicks, 2),
            position: 'belowBar',
            text: L('Buyers rejected the low', 'Compradores rechazaron el mínimo'),
            color: 'up',
          },
          {
            time: at(wicks, 4),
            position: 'aboveBar',
            text: L('Sellers rejected the high', 'Vendedores rechazaron el máximo'),
            color: 'down',
          },
        ],
      },
    },
    {
      title: L('Tiny body: indecision', 'Cuerpo diminuto: indecisión'),
      body: L(
        'When open and close are almost equal the body is a thin line. This is a doji. Neither side won the period. After a strong move, it can be an early sign the move is losing steam, but alone it is not a signal.',
        'Cuando apertura y cierre son casi iguales, el cuerpo es una línea fina. Es un doji. Ningún lado ganó el periodo. Tras un movimiento fuerte puede ser una primera señal de que pierde fuerza, pero por sí solo no es una señal.',
      ),
      chart: {
        candles: doji,
        markers: [
          { time: at(doji, 2), position: 'aboveBar', text: L('Doji', 'Doji'), shape: 'circle' },
        ],
      },
    },
  ],
  quiz: {
    question: L(
      'Look at the third candle. What does its long lower wick tell you?',
      'Mira la tercera vela. ¿Qué te dice su mecha inferior larga?',
    ),
    chart: {
      candles: quizCandles,
      markers: [
        { time: at(quizCandles, 2), position: 'belowBar', text: L('?', '?'), shape: 'circle' },
      ],
    },
    options: [
      L(
        'Sellers pushed price down, but buyers brought it back up before the close',
        'Los vendedores bajaron el precio, pero los compradores lo subieron antes del cierre',
      ),
      L(
        'Price closed at the lowest point of the day',
        'El precio cerró en el punto más bajo del día',
      ),
      L('The candle opened at its low', 'La vela abrió en su mínimo'),
    ],
    answer: 0,
    explanation: L(
      'The wick goes far below the body, so price traded much lower during the day but closed near the top. Buyers rejected the low prices.',
      'La mecha baja mucho por debajo del cuerpo: el precio cotizó mucho más abajo durante el día pero cerró cerca de arriba. Los compradores rechazaron los precios bajos.',
    ),
  },
}
