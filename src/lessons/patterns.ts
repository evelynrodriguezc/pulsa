import { candlesFromPath } from '../data/path'
import { at, L, type Lesson } from './types'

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
  title: L('Basic chart patterns', 'Patrones básicos'),
  summary: L(
    'Five classic shapes: double top and bottom, head and shoulders, flag, triangle.',
    'Cinco formas clásicas: doble techo y doble suelo, hombro-cabeza-hombro, bandera y triángulo.',
  ),
  steps: [
    {
      title: L('Double top', 'Doble techo'),
      body: L(
        'Price hits roughly the same high twice and fails both times. The low between the two peaks is the neckline. A close below it suggests the uptrend is over.',
        'El precio toca dos veces más o menos el mismo máximo y fracasa las dos. El mínimo entre ambos picos es la línea de cuello. Un cierre por debajo sugiere que la tendencia alcista terminó.',
      ),
      chart: {
        candles: doubleTop,
        lines: [{ price: 91, label: L('Neckline', 'Línea de cuello'), color: 'down' }],
        markers: [
          {
            time: at(doubleTop, 12),
            position: 'aboveBar',
            text: L('Top 1', 'Techo 1'),
            color: 'down',
          },
          {
            time: at(doubleTop, 25),
            position: 'aboveBar',
            text: L('Top 2', 'Techo 2'),
            color: 'down',
          },
        ],
      },
    },
    {
      title: L('Double bottom', 'Doble suelo'),
      body: L(
        'The mirror image: two lows at about the same level, then a break above the high between them. Sellers failed twice to push lower.',
        'La imagen inversa: dos mínimos casi al mismo nivel y luego una ruptura por encima del máximo entre ellos. Los vendedores fracasaron dos veces en bajar más.',
      ),
      chart: {
        candles: doubleBottom,
        lines: [{ price: 109, label: L('Neckline', 'Línea de cuello'), color: 'up' }],
        markers: [
          {
            time: at(doubleBottom, 12),
            position: 'belowBar',
            text: L('Bottom 1', 'Suelo 1'),
            color: 'up',
          },
          {
            time: at(doubleBottom, 25),
            position: 'belowBar',
            text: L('Bottom 2', 'Suelo 2'),
            color: 'up',
          },
        ],
      },
    },
    {
      title: L('Head and shoulders', 'Hombro-cabeza-hombro'),
      body: L(
        'Three peaks: a higher one (the head) between two lower ones (the shoulders). The lows between them form the neckline. Breaking it often ends an uptrend.',
        'Tres picos: uno más alto (la cabeza) entre dos más bajos (los hombros). Los mínimos entre ellos forman la línea de cuello. Romperla suele terminar una tendencia alcista.',
      ),
      chart: {
        candles: headShoulders,
        lines: [{ price: 90, label: L('Neckline', 'Línea de cuello'), color: 'down' }],
        markers: [
          { time: at(headShoulders, 8), position: 'aboveBar', text: L('Shoulder', 'Hombro') },
          { time: at(headShoulders, 19), position: 'aboveBar', text: L('Head', 'Cabeza') },
          { time: at(headShoulders, 30), position: 'aboveBar', text: L('Shoulder', 'Hombro') },
        ],
      },
    },
    {
      title: L('Bull flag', 'Bandera alcista'),
      body: L(
        'A sharp move up (the pole) followed by a short, shallow drift down (the flag). It is a pause, not a reversal. A break above the flag suggests the move continues.',
        'Una subida fuerte (el mástil) seguida de una caída corta y suave (la bandera). Es una pausa, no un giro. Una ruptura por encima de la bandera sugiere que el movimiento continúa.',
      ),
      chart: {
        candles: bullFlag,
        markers: [
          {
            time: at(bullFlag, 8),
            position: 'aboveBar',
            text: L('Pole top', 'Fin del mástil'),
            color: 'up',
          },
          {
            time: at(bullFlag, 21),
            position: 'belowBar',
            text: L('Breakout', 'Ruptura'),
            color: 'up',
          },
        ],
      },
    },
    {
      title: L('Ascending triangle', 'Triángulo ascendente'),
      body: L(
        'Flat resistance on top, rising lows underneath. Buyers keep stepping in higher, squeezing price against the ceiling. A close above resistance is the breakout.',
        'Resistencia plana arriba y mínimos crecientes abajo. Los compradores entran cada vez más arriba y aprietan el precio contra el techo. Un cierre por encima de la resistencia es la ruptura.',
      ),
      chart: {
        candles: ascTriangle,
        lines: [{ price: 100, label: L('Flat resistance', 'Resistencia plana'), color: 'down' }],
        markers: [
          {
            time: at(ascTriangle, 11),
            position: 'belowBar',
            text: L('Higher low', 'Mín. más alto'),
            color: 'up',
          },
          {
            time: at(ascTriangle, 20),
            position: 'belowBar',
            text: L('Higher low', 'Mín. más alto'),
            color: 'up',
          },
        ],
      },
    },
    {
      title: L('Patterns are probabilities', 'Los patrones son probabilidades'),
      body: L(
        'No pattern works every time. Wait for confirmation (a close through the neckline or resistance) and remember that a failed pattern is information too.',
        'Ningún patrón funciona siempre. Espera confirmación (un cierre a través de la línea de cuello o la resistencia) y recuerda que un patrón fallido también es información.',
      ),
      chart: { candles: doubleTop },
    },
  ],
  quiz: {
    question: L('Which pattern is forming here?', '¿Qué patrón se está formando aquí?'),
    chart: { candles: quiz },
    options: [
      L('Double bottom', 'Doble suelo'),
      L('Head and shoulders', 'Hombro-cabeza-hombro'),
      L('Bull flag', 'Bandera alcista'),
    ],
    answer: 0,
    explanation: L(
      'Two lows near 120 with a bounce to about 131 in between. A close above 131 would confirm the double bottom.',
      'Dos mínimos cerca de 120 con un rebote hasta unos 131 en medio. Un cierre por encima de 131 confirmaría el doble suelo.',
    ),
  },
}
