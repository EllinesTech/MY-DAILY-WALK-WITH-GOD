import { useState, useEffect } from 'react'
import { STORAGE_KEYS } from '../storage'

type FontSize = 'small' | 'medium' | 'large'

function applyFontSize(size: FontSize) {
  document.documentElement.setAttribute('data-fontsize', size)
}

export function useFontSize(): [FontSize, (size: FontSize) => void] {
  const [fontSize, setFontSizeState] = useState<FontSize>(
    () => (localStorage.getItem(STORAGE_KEYS.fontSize) as FontSize) ?? 'medium'
  )

  useEffect(() => {
    applyFontSize(fontSize)
  }, [fontSize])

  const setFontSize = (size: FontSize) => {
    setFontSizeState(size)
    localStorage.setItem(STORAGE_KEYS.fontSize, size)
    applyFontSize(size)
  }

  return [fontSize, setFontSize]
}
