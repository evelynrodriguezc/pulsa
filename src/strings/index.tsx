import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { en, type Strings } from './en'
import { es } from './es'
import { detectLocale, saveLocale, type Loc, type Locale } from './locale'

export type { Loc, Locale }

const tables: Record<Locale, Strings> = { en, es }

interface LocaleApi {
  locale: Locale
  t: Strings
  setLocale: (l: Locale) => void
  /** Picks the current language from lesson content. */
  tr: (text: Loc) => string
}

const Ctx = createContext<LocaleApi | null>(null)

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(detectLocale)
  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l)
    saveLocale(l)
  }, [])
  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])
  const value = useMemo(
    () => ({ locale, t: tables[locale], setLocale, tr: (text: Loc) => text[locale] }),
    [locale, setLocale],
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

// oxlint-disable-next-line react/only-export-components
export function useLocale(): LocaleApi {
  const v = useContext(Ctx)
  if (!v) throw new Error('useLocale must be used inside LocaleProvider')
  return v
}
