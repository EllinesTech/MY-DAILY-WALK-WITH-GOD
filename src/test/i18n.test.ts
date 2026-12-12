import { describe, it, expect } from 'vitest'
import { I18N } from '../data/i18n'

/**
 * Collect every leaf key in a (possibly nested) object as a dot-joined path.
 * Since I18N is flat (all values are strings), this is equivalent to Object.keys,
 * but the helper supports nested objects defensively.
 */
function leafKeys(obj: Record<string, unknown>, prefix = ''): string[] {
  const keys: string[] = []
  for (const [k, v] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${k}` : k
    if (v !== null && typeof v === 'object' && !Array.isArray(v)) {
      keys.push(...leafKeys(v as Record<string, unknown>, path))
    } else {
      keys.push(path)
    }
  }
  return keys
}

describe('i18n key parity', () => {
  const enKeys = leafKeys(I18N.en as unknown as Record<string, unknown>).sort()
  const swKeys = leafKeys(I18N.sw as unknown as Record<string, unknown>).sort()

  it('en and sw have the same set of keys', () => {
    const inEnNotSw = enKeys.filter(k => !swKeys.includes(k))
    const inSwNotEn = swKeys.filter(k => !enKeys.includes(k))
    if (inEnNotSw.length > 0 || inSwNotEn.length > 0) {
      const lines: string[] = []
      if (inEnNotSw.length) lines.push(`Keys in EN but not SW:\n  ${inEnNotSw.join('\n  ')}`)
      if (inSwNotEn.length) lines.push(`Keys in SW but not EN:\n  ${inSwNotEn.join('\n  ')}`)
      throw new Error(lines.join('\n\n'))
    }
    expect(enKeys).toEqual(swKeys)
  })

  it('no EN key has an empty string value', () => {
    const empty = enKeys.filter(k => {
      // Navigate to nested value using dot path
      const val = k.split('.').reduce<unknown>((o, seg) => (o as Record<string, unknown>)?.[seg], I18N.en)
      return val === ''
    })
    expect(empty, `EN keys with empty values: ${empty.join(', ')}`).toHaveLength(0)
  })

  it('no SW key has an empty string value', () => {
    const empty = swKeys.filter(k => {
      const val = k.split('.').reduce<unknown>((o, seg) => (o as Record<string, unknown>)?.[seg], I18N.sw)
      return val === ''
    })
    expect(empty, `SW keys with empty values: ${empty.join(', ')}`).toHaveLength(0)
  })
})
