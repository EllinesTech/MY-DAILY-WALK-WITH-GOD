import { useState, useEffect } from 'react'
import type { Lang } from '../data/i18n'
import { STORAGE_KEYS } from '../storage'

const LANGUAGES: Lang[] = ['en', 'sw']

function loadSavedLang(): Lang {
  const stored = localStorage.getItem(STORAGE_KEYS.lang)
  if (stored && (LANGUAGES as string[]).includes(stored)) return stored as Lang
  return 'en'
}

export function useLanguage(): [Lang, (l: Lang) => void] {
  const [lang, setLangState] = useState<Lang>(() => loadSavedLang())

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
