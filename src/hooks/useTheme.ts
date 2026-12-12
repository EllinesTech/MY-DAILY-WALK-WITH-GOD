import { useState, useEffect } from 'react'

import { STORAGE_KEYS } from '../storage'
const STORAGE_KEY = STORAGE_KEYS.theme

function getInitialDark(): boolean {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored !== null) {
    return stored === 'dark'
  }
  // No explicit choice yet — follow OS preference
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

function applyTheme(dark: boolean) {
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light')
}

export function useTheme(): [boolean, (dark: boolean) => void] {
  const [dark, setDarkState] = useState<boolean>(getInitialDark)

  useEffect(() => {
    applyTheme(dark)
  }, [dark])

  const setDark = (value: boolean) => {
    setDarkState(value)
    localStorage.setItem(STORAGE_KEY, value ? 'dark' : 'light')
    applyTheme(value)
  }

  return [dark, setDark]
}
