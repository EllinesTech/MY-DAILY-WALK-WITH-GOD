import { describe, it, expect } from 'vitest'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'

/**
 * Scans app source (src/features/** and src/data/**, .ts/.tsx only) for
 * user-facing placeholder copy.
 *
 * Notes on scope:
 * - JSON bible data is excluded on purpose: Scripture legitimately contains
 *   the words "coming soon" (e.g. Revelation 22:20 "Surely I am coming soon").
 *   Translation text is validated by the bible/devotion coverage tests instead.
 * - 'TODO:' markers are allowed only on comment lines; a TODO living in a
 *   string literal or runtime value is treated as unfinished user-facing work.
 */

const ROOTS = ['src/features', 'src/data'] as const

const PLACEHOLDER_PHRASES = ['coming soon', 'lorem ipsum'] as const

function listSourceFiles(dir: string): string[] {
  const out: string[] = []
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry)
    if (statSync(full).isDirectory()) {
      out.push(...listSourceFiles(full))
    } else if (/\.(ts|tsx)$/.test(entry)) {
      out.push(full)
    }
  }
  return out
}

function isCommentLine(line: string): boolean {
  const trimmed = line.trim()
  return trimmed.startsWith('//') || trimmed.startsWith('*') || trimmed.startsWith('/*')
}

function collectFiles(): string[] {
  const files: string[] = []
  for (const root of ROOTS) {
    files.push(...listSourceFiles(resolve(process.cwd(), root)))
  }
  return files
}

describe('placeholder scan — no unfinished user-facing copy', () => {
  const files = collectFiles()

  it('scans a non-trivial number of source files', () => {
    expect(files.length).toBeGreaterThan(20)
  })

  it('contains no "coming soon" or "lorem ipsum" copy in feature or data source', () => {
    const offenders: string[] = []
    for (const file of files) {
      const lines = readFileSync(file, 'utf8').split('\n')
      lines.forEach((line, i) => {
        const lower = line.toLowerCase()
        if (PLACEHOLDER_PHRASES.some(p => lower.includes(p))) {
          offenders.push(`${file}:${i + 1}: ${line.trim()}`)
        }
      })
    }
    expect(offenders.join('\n')).toBe('')
  })

  it('contains no TODO markers outside comment lines', () => {
    const offenders: string[] = []
    for (const file of files) {
      const lines = readFileSync(file, 'utf8').split('\n')
      lines.forEach((line, i) => {
        if (line.includes('TODO:') && !isCommentLine(line)) {
          offenders.push(`${file}:${i + 1}: ${line.trim()}`)
        }
      })
    }
    expect(offenders.join('\n')).toBe('')
  })

  it('still surfaces the flagged Kiswahili native-review comments (allowed, tracked)', () => {
    // These are comment-line TODOs the final report carries forward; the scan
    // must keep finding them so they cannot silently disappear before review.
    const allText = files.map(f => readFileSync(f, 'utf8')).join('\n')
    const flagged = allText.split('\n').filter(l => l.includes('TODO: native review'))
    expect(flagged.length).toBeGreaterThanOrEqual(2)
  })
})
