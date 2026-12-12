import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { sections, SECTION_IDS } from '../content'
import type { SectionId } from '../types'

const appSource = readFileSync(resolve(process.cwd(), 'src/App.tsx'), 'utf8')

/** Every `case '<id>':` literal used by App.tsx's renderView switch. */
function renderViewCases(): string[] {
  const matches = appSource.matchAll(/case '([a-z]+)':/g)
  return [...matches].map(m => m[1])
}

describe('route coverage — every section renders a view', () => {
  it('nav sections are unique and match SECTION_IDS', () => {
    const ids = sections.map(s => s.id)
    expect(new Set(ids).size).toBe(ids.length)
    expect(SECTION_IDS).toEqual(ids)
  })

  it('every navigable section has a case in App renderView', () => {
    const cases = renderViewCases()
    const missing = SECTION_IDS.filter(id => !cases.includes(id))
    expect(
      missing,
      `sections without a renderView case: ${missing.join(', ')}`
    ).toHaveLength(0)
  })

  it('renderView has no orphan cases outside the SectionId nav list', () => {
    const known = new Set<string>(SECTION_IDS)
    const orphans = renderViewCases().filter(id => !known.has(id))
    expect(
      orphans,
      `renderView cases that are not real sections: ${orphans.join(', ')}`
    ).toHaveLength(0)
  })

  it('renderView switch is exhaustive — no default render path remains', () => {
    // The switch ends with a compile-time `never` exhaustiveness guard instead
    // of a reachable `default: return null`, so an unrendered section cannot
    // ship: tsc fails and this source-shape assertion fails with it.
    expect(appSource).not.toMatch(/default:\s*\n?\s*return null/)
    expect(appSource).toMatch(/const _exhaustive: never = active/)
  })

  it('sidebar nav renders every section through the typed icon map', () => {
    // iconMap is Record<SectionId, …> in App.tsx — every union member must be
    // present there too, so nav entries can never lack an icon.
    const iconBlock = appSource.slice(
      appSource.indexOf('const iconMap'),
      appSource.indexOf('function App()')
    )
    for (const id of SECTION_IDS as SectionId[]) {
      expect(iconBlock, `iconMap missing entry for '${id}'`).toMatch(
        new RegExp(`^\\s*${id}:`, 'm')
      )
    }
  })
})
