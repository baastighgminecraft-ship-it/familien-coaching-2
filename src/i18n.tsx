import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

import { content, type Content, type Locale } from './content'

const STORAGE_KEY = 'herzfaden:locale'

// German is the default. A stored choice from an earlier visit wins.
function storedLocale(): Locale {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY)
    return value === 'en' || value === 'de' ? value : 'de'
  } catch {
    return 'de'
  }
}

type I18n = {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: Content
}

const I18nContext = createContext<I18n | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(storedLocale)

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Storage can be blocked in private mode; switching still works.
    }
  }, [])

  useEffect(() => {
    const { title, description, ogLocale } = content[locale].meta
    document.documentElement.lang = locale
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description)
    document.querySelector('meta[property="og:locale"]')?.setAttribute('content', ogLocale)
  }, [locale])

  // Keep other open tabs in step with this one.
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return
      setLocaleState(event.newValue === 'en' ? 'en' : 'de')
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const value = useMemo<I18n>(() => ({ locale, setLocale, t: content[locale] }), [locale, setLocale])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n(): I18n {
  const value = useContext(I18nContext)
  if (!value) throw new Error('useI18n must be used inside LanguageProvider')
  return value
}

export function useContent(): Content {
  return useI18n().t
}
