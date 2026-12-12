import { useState, useEffect } from 'react'
import { STORAGE_KEYS } from '../storage'

type FontSize = 'small' | 'medium' | 'large'

const FONT_SIZES: FontSize[] = ['small', 'medium', 'large']

function loadSavedFontSize(): FontSize {
  const stored = localStorage.getItem(STORAGE_KEYS.fontSize)
  if (stored && (FONT_SIZES as string[]).includes(stored)) return stored as FontSize
  return 'medium'
}

function applyFontSize(size: FontSize) {
  document.documentElement.setAttribute('data-fontsize', size)
}

export function useFontSize(): [FontSize, (size: FontSize) => void] {
  const [fontSize, setFontSizeState] = useState<FontSize>(() => loadSavedFontSize())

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
