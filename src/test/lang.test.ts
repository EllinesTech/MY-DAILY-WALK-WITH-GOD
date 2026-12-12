import { describe, it, expect, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { I18N } from '../data/i18n'
import { useLanguage } from '../hooks/useLanguage'
import { STORAGE_KEYS } from '../storage'

describe('I18N', () => {
  it('has English translations', () => {
    expect(I18N.en).toBeDefined()
    expect(typeof I18N.en).toBe('object')
  })
  it('has Kiswahili translations', () => {
    expect(I18N.sw).toBeDefined()
    expect(typeof I18N.sw).toBe('object')
  })
  it('en and sw have matching keys', () => {
    const enKeys = Object.keys(I18N.en).sort()
    const swKeys = Object.keys(I18N.sw).sort()
    expect(enKeys).toEqual(swKeys)
  })
})

describe('useLanguage — document.documentElement.lang', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.lang = 'en'
  })

  it('sets document.documentElement.lang to "sw" when setLang("sw") is called', () => {
    const { result } = renderHook(() => useLanguage())
    act(() => {
      result.current[1]('sw')
    })
    expect(document.documentElement.lang).toBe('sw')
  })

  it('sets document.documentElement.lang to "en" when setLang("en") is called', () => {
    const { result } = renderHook(() => useLanguage())
    act(() => {
      result.current[1]('en')
    })
    expect(document.documentElement.lang).toBe('en')
  })

  it('falls back to "en" (a known translation table) when the stored lang value is corrupt', () => {
    localStorage.setItem(STORAGE_KEYS.lang, 'xx')
    const { result } = renderHook(() => useLanguage())
    expect(result.current[0]).toBe('en')
    expect(I18N[result.current[0]]).toBeDefined()
  })

  it('keeps a valid stored language instead of falling back', () => {
    localStorage.setItem(STORAGE_KEYS.lang, 'sw')
    const { result } = renderHook(() => useLanguage())
    expect(result.current[0]).toBe('sw')
    expect(I18N[result.current[0]]).toBeDefined()
  })
})
