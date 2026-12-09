import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export type Lang = 'en' | 'de'

interface LanguageContextValue {
  lang: Lang
  setLang: (lang: Lang) => void
  toggleLang: () => void
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

function getInitialLang(): Lang {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search)
    const paramLang = params.get('lang')
    if (paramLang === 'de' || paramLang === 'en') {
      return paramLang
    }
  }
  return 'en'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(getInitialLang)

  const setLang = (next: Lang) => {
    setLangState(next)
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href)
      if (next === 'en') {
        url.searchParams.delete('lang')
      } else {
        url.searchParams.set('lang', next)
      }
      window.history.replaceState({}, '', url.toString())
    }
  }

  const toggleLang = () => setLang(lang === 'en' ? 'de' : 'en')

  useEffect(() => {
    document.documentElement.lang = lang
    document.title =
      lang === 'en'
        ? 'CURRENCY: WATT — Why Abundance Isn’t a Fairy Tale, It’s Physics'
        : 'WÄHRUNG: WATT — Warum Überfluss kein Märchen ist, sondern Physik'
  }, [lang])

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLang() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLang must be used inside LanguageProvider')
  return ctx
}
