import { useState, useEffect } from 'react'

function getInitialDark(): boolean {
  const stored = localStorage.getItem('daily-walk-theme')
  if (stored === 'light') return false
  if (stored === 'dark') return true
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  }
  return true
}

function applyTheme(dark: boolean) {
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light')
}

export function useTheme(): [boolean, (dark: boolean) => void] {
  const [dark, setDarkState] = useState<boolean>(() => getInitialDark())

  useEffect(() => {
    applyTheme(dark)
  }, [dark])

  const setDark = (value: boolean) => {
    setDarkState(value)
    localStorage.setItem('daily-walk-theme', value ? 'dark' : 'light')
    applyTheme(value)
  }

  return [dark, setDark]
}
