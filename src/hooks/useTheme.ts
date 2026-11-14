import { useState } from 'react'

export function useTheme(): [boolean, (dark: boolean) => void] {
  const [dark, setDarkState] = useState(true)

  const setDark = (value: boolean) => {
    setDarkState(value)
  }

  return [dark, setDark]
}
