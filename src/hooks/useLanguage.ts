import { useState, useEffect } from 'react'
import type { Lang } from '../data/i18n'

export function useLanguage(): [Lang, (l: Lang) => void] {
  const [lang, setLangState] = useState<Lang>(
    () => (localStorage.getItem('daily-walk-lang') as Lang) ?? 'en'
  )

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = (l: Lang) => {
    setLangState(l)
    localStorage.setItem('daily-walk-lang', l)
    document.documentElement.lang = l
  }

  return [lang, setLang]
}
