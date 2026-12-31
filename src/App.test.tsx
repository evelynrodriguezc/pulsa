import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, test } from 'vitest'
import App from './App'
import { candleAnatomy } from './lessons/candle-anatomy'
import { emptyProgress, loadProgress, saveProgress } from './storage/progress'

function acceptDisclaimer() {
  saveProgress({ ...emptyProgress(), disclaimerAccepted: true })
}

beforeEach(() => {
  window.location.hash = ''
})

describe('App', () => {
  test('shows disclaimer on first run and remembers acceptance', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'I understand', hidden: true }))
    expect(
      screen.queryByRole('button', { name: 'I understand', hidden: true }),
    ).not.toBeInTheDocument()
    expect(loadProgress().disclaimerAccepted).toBe(true)
  })

  test('home lists lessons and the disclaimer footer', () => {
    acceptDisclaimer()
    render(<App />)
    expect(
      screen.getByRole('heading', { level: 1, name: 'Learn to read charts' }),
    ).toBeInTheDocument()
    expect(screen.getByText('Candle anatomy')).toBeInTheDocument()
    expect(screen.getByText('0 of 4 lessons done')).toBeInTheDocument()
    expect(screen.getByText('Educational tool. Not financial advice.')).toBeInTheDocument()
  })

  test('completing a lesson marks it done', async () => {
    acceptDisclaimer()
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByText('Candle anatomy'))

    for (let i = 0; i < candleAnatomy.steps.length - 1; i++) {
      await user.click(screen.getByRole('button', { name: 'Next' }))
    }
    await user.click(screen.getByRole('button', { name: 'Quiz' }))

    const { quiz } = candleAnatomy
    const wrong = quiz.options.map((_, i) => i).filter((i) => i !== quiz.answer)
    await user.click(screen.getByRole('button', { name: quiz.options[wrong[0]].en }))
    expect(screen.getByText('Not quite')).toBeInTheDocument()
    // First miss must not give away the answer.
    expect(screen.getByRole('button', { name: quiz.options[quiz.answer].en })).not.toHaveAttribute(
      'data-state',
    )
    expect(screen.queryByRole('button', { name: 'Finish lesson' })).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: quiz.options[quiz.answer].en }))
    expect(screen.getByText(quiz.explanation.en)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Finish lesson' }))

    expect(screen.getByText('1 of 4 lessons done')).toBeInTheDocument()
    expect(loadProgress().completedLessons).toEqual(['candle-anatomy'])
  })

  test('two misses reveal the answer', async () => {
    acceptDisclaimer()
    const user = userEvent.setup()
    window.location.hash = '#/lesson/candle-anatomy'
    render(<App />)
    for (let i = 0; i < candleAnatomy.steps.length - 1; i++) {
      await user.click(screen.getByRole('button', { name: 'Next' }))
    }
    await user.click(screen.getByRole('button', { name: 'Quiz' }))
    const { quiz } = candleAnatomy
    const wrong = quiz.options.map((_, i) => i).filter((i) => i !== quiz.answer)
    await user.click(screen.getByRole('button', { name: quiz.options[wrong[0]].en }))
    await user.click(screen.getByRole('button', { name: quiz.options[wrong[1]].en }))
    expect(screen.getByRole('button', { name: quiz.options[quiz.answer].en })).toHaveAttribute(
      'data-state',
      'right',
    )
    expect(screen.getByText(quiz.explanation.en)).toBeInTheDocument()
  })

  test('unknown lesson shows a message', () => {
    acceptDisclaimer()
    window.location.hash = '#/lesson/nope'
    render(<App />)
    expect(screen.getByText('Lesson not found.')).toBeInTheDocument()
  })
})

describe('What next game', () => {
  test('a guess reveals the outcome and records stats', async () => {
    acceptDisclaimer()
    window.matchMedia = ((q: string) => ({
      matches: q.includes('reduced-motion'),
      addEventListener: () => {},
      removeEventListener: () => {},
    })) as unknown as typeof window.matchMedia
    const user = userEvent.setup()
    window.location.hash = '#/guess'
    render(<App />)

    await user.click(await screen.findByRole('button', { name: /Up/ }))
    const status = await screen.findByRole('status')
    expect(within(status).getByText(/Correct!|Wrong/)).toBeInTheDocument()
    expect(within(status).getByText(/You said Up\. Price (rose|fell)/)).toBeInTheDocument()
    expect(loadProgress().guess.played).toBe(1)

    await user.click(screen.getByRole('button', { name: 'Next chart' }))
    expect(screen.getByRole('button', { name: /Down/ })).toBeInTheDocument()
  })
})

describe('Language', () => {
  test('switches to Spanish and remembers it', async () => {
    acceptDisclaimer()
    const user = userEvent.setup()
    const { unmount } = render(<App />)
    await user.click(screen.getByRole('button', { name: 'Cambiar a español' }))
    expect(
      screen.getByRole('heading', { level: 1, name: 'Aprende a leer gráficos' }),
    ).toBeInTheDocument()
    expect(screen.getByText('Anatomía de una vela')).toBeInTheDocument()
    expect(document.documentElement.lang).toBe('es')
    unmount()
    render(<App />)
    expect(screen.getByRole('button', { name: 'Switch to English' })).toBeInTheDocument()
  })
})
