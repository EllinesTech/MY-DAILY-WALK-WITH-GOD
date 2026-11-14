import { useState } from 'react'
import type { Lang } from '../data/i18n'

export function useLanguage(): [Lang, (l: Lang) => void] {
  const [lang, setLangState] = useState<Lang>(
    () => (localStorage.getItem('daily-walk-lang') as Lang) ?? 'en'
  )

  const setLang = (l: Lang) => {
    setLangState(l)
    localStorage.setItem('daily-walk-lang', l)
  }

  return [lang, setLang]
}
