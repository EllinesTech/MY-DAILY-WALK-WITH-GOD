import { describe, it, expect } from 'vitest'
import { I18N } from '../data/i18n'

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
