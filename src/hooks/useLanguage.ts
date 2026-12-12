import { useState, useEffect } from 'react'
import type { Lang } from '../data/i18n'
import { STORAGE_KEYS } from '../storage'

export function useLanguage(): [Lang, (l: Lang) => void] {
  const [lang, setLangState] = useState<Lang>(
    () => (localStorage.getItem(STORAGE_KEYS.lang) as Lang) ?? 'en'
  )

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = (l: Lang) => {
    setLangState(l)
    localStorage.setItem(STORAGE_KEYS.lang, l)
    document.documentElement.lang = l
  }

  return [lang, setLang]
}
