/** Device-local progress. All access is wrapped so private mode or blocked storage never breaks the app. */

export const STORAGE_KEY = 'pulsa.progress'
const VERSION = 1

export interface GuessStats {
  played: number
  correct: number
  streak: number
  bestStreak: number
}

export interface Progress {
  version: typeof VERSION
  completedLessons: string[]
  guess: GuessStats
  disclaimerAccepted: boolean
}

export function emptyProgress(): Progress {
  return {
    version: VERSION,
    completedLessons: [],
    guess: { played: 0, correct: 0, streak: 0, bestStreak: 0 },
    disclaimerAccepted: false,
  }
}

function isNonNegInt(n: unknown): n is number {
  return typeof n === 'number' && Number.isInteger(n) && n >= 0
}

/** Validates unknown JSON into Progress, falling back to defaults field by field. */
export function parseProgress(raw: unknown): Progress {
  const base = emptyProgress()
  if (!raw || typeof raw !== 'object') return base
  const r = raw as Record<string, unknown>
  if (r.version !== VERSION) return base
  const lessons = Array.isArray(r.completedLessons)
    ? [...new Set(r.completedLessons.filter((x): x is string => typeof x === 'string'))]
    : []
  const g = (r.guess && typeof r.guess === 'object' ? r.guess : {}) as Record<string, unknown>
  const guess: GuessStats = {
    played: isNonNegInt(g.played) ? g.played : 0,
    correct: isNonNegInt(g.correct) ? g.correct : 0,
    streak: isNonNegInt(g.streak) ? g.streak : 0,
    bestStreak: isNonNegInt(g.bestStreak) ? g.bestStreak : 0,
  }
  if (guess.correct > guess.played) guess.correct = guess.played
  return {
    version: VERSION,
    completedLessons: lessons,
    guess,
    disclaimerAccepted: r.disclaimerAccepted === true,
  }
}

export function loadProgress(): Progress {
  try {
    const text = localStorage.getItem(STORAGE_KEY)
    return text ? parseProgress(JSON.parse(text)) : emptyProgress()
  } catch {
    return emptyProgress()
  }
}

export function saveProgress(p: Progress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(p))
  } catch {
    // Storage unavailable (private mode, quota). Progress stays in memory for this session.
  }
}

export function recordGuess(p: Progress, correct: boolean): Progress {
  const streak = correct ? p.guess.streak + 1 : 0
  return {
    ...p,
    guess: {
      played: p.guess.played + 1,
      correct: p.guess.correct + (correct ? 1 : 0),
      streak,
      bestStreak: Math.max(p.guess.bestStreak, streak),
    },
  }
}

export function completeLesson(p: Progress, lessonId: string): Progress {
  if (p.completedLessons.includes(lessonId)) return p
  return { ...p, completedLessons: [...p.completedLessons, lessonId] }
}

export function resetGuessStats(p: Progress): Progress {
  return { ...p, guess: emptyProgress().guess }
}
