export type Locale = 'en' | 'es'

export const LOCALE_KEY = 'pulsa.locale'

/** Text available in every supported language. */
export type Loc = Record<Locale, string>

export function detectLocale(): Locale {
  try {
    const saved = localStorage.getItem(LOCALE_KEY)
    if (saved === 'en' || saved === 'es') return saved
  } catch {
    // Storage blocked: fall through to browser language.
  }
  const langs =
    typeof navigator !== 'undefined' ? (navigator.languages ?? [navigator.language]) : []
  return langs.some((l) => l?.toLowerCase().startsWith('es')) ? 'es' : 'en'
}

export function saveLocale(locale: Locale): void {
  try {
    localStorage.setItem(LOCALE_KEY, locale)
  } catch {
    // Choice lasts for this session only.
  }
}
