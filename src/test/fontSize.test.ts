import { beforeEach, describe, it, expect } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useFontSize } from '../hooks/useFontSize'
import { STORAGE_KEYS } from '../storage'

beforeEach(() => {
  localStorage.clear()
  document.documentElement.removeAttribute('data-fontsize')
})

describe('useFontSize', () => {
  it('initialises to medium when localStorage has no value', () => {
    const { result } = renderHook(() => useFontSize())
    expect(result.current[0]).toBe('medium')
  })

  it('initialises to the stored value when it is on the allow-list', () => {
    localStorage.setItem(STORAGE_KEYS.fontSize, 'large')
    const { result } = renderHook(() => useFontSize())
    expect(result.current[0]).toBe('large')
  })

  it('falls back to medium when the stored value is corrupt', () => {
    localStorage.setItem(STORAGE_KEYS.fontSize, 'gigantic')
    const { result } = renderHook(() => useFontSize())
    expect(result.current[0]).toBe('medium')
    expect(document.documentElement.getAttribute('data-fontsize')).toBe('medium')
  })

  it('persists and applies the chosen size', () => {
    const { result } = renderHook(() => useFontSize())
    act(() => {
      result.current[1]('small')
    })
    expect(localStorage.getItem(STORAGE_KEYS.fontSize)).toBe('small')
    expect(document.documentElement.getAttribute('data-fontsize')).toBe('small')
  })
})
