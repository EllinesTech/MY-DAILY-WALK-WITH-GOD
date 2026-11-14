import { useState, useEffect } from 'react'

type FontSize = 'small' | 'medium' | 'large'

function applyFontSize(size: FontSize) {
  document.documentElement.setAttribute('data-fontsize', size)
}

export function useFontSize(): [FontSize, (size: FontSize) => void] {
  const [fontSize, setFontSizeState] = useState<FontSize>(
    () => (localStorage.getItem('daily-walk-fontsize') as FontSize) ?? 'medium'
  )

  useEffect(() => {
    applyFontSize(fontSize)
  }, [fontSize])

  const setFontSize = (size: FontSize) => {
    setFontSizeState(size)
    localStorage.setItem('daily-walk-fontsize', size)
    applyFontSize(size)
  }

  return [fontSize, setFontSize]
}
