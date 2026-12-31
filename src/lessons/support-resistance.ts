import { candlesFromPath } from '../data/path'
import { at, L, type Lesson } from './types'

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
  title: L('Support and resistance', 'Soporte y resistencia'),
  summary: L(
    'Find price levels where the market keeps turning.',
    'Encuentra niveles de precio donde el mercado gira una y otra vez.',
  ),
  steps: [
    {
      title: L('Support: where buyers show up', 'Soporte: donde aparecen los compradores'),
      body: L(
        'Support is a price zone where falling price has stopped and turned up more than once. Traders remember these levels, so buyers often step in there again.',
        'El soporte es una zona de precio donde una caída se ha detenido y girado al alza más de una vez. Los traders recuerdan estos niveles, así que los compradores suelen volver a entrar ahí.',
      ),
      chart: {
        candles: range,
        lines: [{ price: 96, label: L('Support', 'Soporte'), color: 'up' }],
        markers: [
          { time: at(range, 6), position: 'belowBar', color: 'up' },
          { time: at(range, 18), position: 'belowBar', color: 'up' },
          { time: at(range, 31), position: 'belowBar', color: 'up' },
        ],
      },
    },
    {
      title: L('Resistance: where sellers show up', 'Resistencia: donde aparecen los vendedores'),
      body: L(
        'Resistance is the opposite: a zone where rising price has stalled and turned down. The more times a level is tested, the more attention it gets.',
        'La resistencia es lo contrario: una zona donde una subida se ha frenado y girado a la baja. Cuantas más veces se pone a prueba un nivel, más atención recibe.',
      ),
      chart: {
        candles: range,
        lines: [
          { price: 96, label: L('Support', 'Soporte'), color: 'up' },
          { price: 109.5, label: L('Resistance', 'Resistencia'), color: 'down' },
        ],
      },
    },
    {
      title: L('Zones, not exact lines', 'Zonas, no líneas exactas'),
      body: L(
        'Price rarely turns at the exact same cent. Think of these levels as zones. Wicks poking slightly through a level are normal and do not mean it broke.',
        'El precio casi nunca gira en el mismo céntimo exacto. Piensa en estos niveles como zonas. Que una mecha atraviese un poco el nivel es normal y no significa que se haya roto.',
      ),
      chart: {
        candles: range,
        lines: [
          { price: 97, color: 'up' },
          { price: 95, label: L('Support zone', 'Zona de soporte'), color: 'up' },
        ],
      },
    },
    {
      title: L(
        'Broken resistance can become support',
        'Una resistencia rota puede volverse soporte',
      ),
      body: L(
        'When price closes clearly above resistance, that old ceiling often acts as a floor on the next pullback. This is called a role reversal or flip.',
        'Cuando el precio cierra claramente por encima de una resistencia, ese antiguo techo suele actuar como suelo en el siguiente retroceso. Se llama cambio de rol.',
      ),
      chart: {
        candles: flip,
        lines: [{ price: 100, label: L('Resistance -> support', 'Resistencia -> soporte') }],
        markers: [
          { time: at(flip, 31), position: 'belowBar', text: L('Retest', 'Retesteo'), color: 'up' },
        ],
      },
    },
  ],
  quiz: {
    question: L(
      'Price is near 70 again. Based on the chart, what is 70?',
      'El precio está otra vez cerca de 70. Según el gráfico, ¿qué es 70?',
    ),
    chart: { candles: quiz },
    options: [
      L('Support', 'Soporte'),
      L('Resistance', 'Resistencia'),
      L('Not a meaningful level', 'No es un nivel relevante'),
    ],
    answer: 1,
    explanation: L(
      'Price has turned down near 70 three times. That makes it resistance until price closes clearly above it.',
      'El precio ha girado a la baja cerca de 70 tres veces. Eso lo convierte en resistencia hasta que el precio cierre claramente por encima.',
    ),
  },
}
