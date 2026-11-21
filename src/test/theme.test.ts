import { beforeEach, describe, it, expect, vi } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useTheme } from '../hooks/useTheme'

beforeEach(() => {
  localStorage.clear()
  document.documentElement.removeAttribute('data-theme')
})

describe('useTheme', () => {
  it('initialises to matchMedia result when localStorage has no value', () => {
    // Mock matchMedia to return dark = true
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn((query: string) => ({
        matches: query === '(prefers-color-scheme: dark)',
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    })

    const { result } = renderHook(() => useTheme())
    expect(result.current[0]).toBe(true)
  })

  it('persists to localStorage when setDark is called', () => {
    const { result } = renderHook(() => useTheme())
    act(() => {
      result.current[1](false)
    })
    expect(localStorage.getItem('daily-walk-theme')).toBe('light')
  })

  it('initialises to false when localStorage is pre-set to "light"', () => {
    localStorage.setItem('daily-walk-theme', 'light')
    const { result } = renderHook(() => useTheme())
    expect(result.current[0]).toBe(false)
  })
})
