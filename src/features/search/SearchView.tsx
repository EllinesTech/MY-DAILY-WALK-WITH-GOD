import { useEffect, useRef, useState } from 'react'
import { Search, X } from 'lucide-react'
import { getAllVersesFlatByVersion, type BibleVersion, type FlatVerse } from '../../data/bible'
import type { SectionId } from '../../types'
import { STORAGE_KEYS } from '../../storage'

// ── Translation version helpers (mirrors BibleView pattern) ──────────────────
const ALL_VERSION_IDS: BibleVersion[] = ['KJV', 'WEB', 'ASV', 'BBE', 'DARBY', 'YLT', 'GNV', 'DRA', 'RV1885', 'BSB', 'LSV']

function loadSavedVersion(): BibleVersion {
  const stored = localStorage.getItem(STORAGE_KEYS.bibleVersion)
  if (stored && ALL_VERSION_IDS.includes(stored as BibleVersion)) return stored as BibleVersion
  return 'KJV'
}

// ── Module-level flat verse cache (loaded once, reused across searches) ───────
const flatCache = new Map<BibleVersion, FlatVerse[]>()

async function getFlatVerses(version: BibleVersion): Promise<FlatVerse[]> {
  const cached = flatCache.get(version)
  if (cached !== undefined) return cached
  const result = await getAllVersesFlatByVersion(version)
  flatCache.set(version, result)
  return result
}

// ── Helpers ───────────────────────────────────────────────────────────────────

/** Split `text` by `term` (case-insensitive) and return alternating plain/mark segments. */
function highlightMatches(text: string, term: string): Array<{ text: string; highlight: boolean }> {
  if (!term) return [{ text, highlight: false }]
  const parts: Array<{ text: string; highlight: boolean }> = []
  const lower = text.toLowerCase()
  const lowerTerm = term.toLowerCase()
  let cursor = 0
  while (cursor < text.length) {
    const idx = lower.indexOf(lowerTerm, cursor)
    if (idx === -1) {
      parts.push({ text: text.slice(cursor), highlight: false })
      break
    }
    if (idx > cursor) {
      parts.push({ text: text.slice(cursor, idx), highlight: false })
    }
    parts.push({ text: text.slice(idx, idx + term.length), highlight: true })
    cursor = idx + term.length
  }
  return parts
}

// ── Props ─────────────────────────────────────────────────────────────────────
interface Props {
  t: Record<string, string>
  setActive: (id: SectionId) => void
  navigateToBible: (book: string, chapter: number) => void
}

// ── Component ─────────────────────────────────────────────────────────────────
export function SearchView({ t, setActive, navigateToBible }: Props) {
  const version = loadSavedVersion()

  const [query, setQuery] = useState('')
  const [results, setResults] = useState<FlatVerse[]>([])
  const [capped, setCapped] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)
  const [reloadNonce, setReloadNonce] = useState(0)
  const [searched, setSearched] = useState('')
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Auto-focus when the view mounts
  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  // Debounced search
  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current)
    const trimmed = query.trim()
    if (trimmed.length < 2) {
      setResults([])
      setCapped(false)
      setSearched('')
      setLoading(false)
      return
    }
    setLoading(true)
    setError(false)
    timerRef.current = setTimeout(async () => {
      try {
        const flat = await getFlatVerses(version)
        const q = trimmed.toLowerCase()
        const matched = flat.filter(v => v.text.toLowerCase().includes(q))
        const cappedResult = matched.length > 200
        setResults(matched.slice(0, 200))
        setCapped(cappedResult)
        setSearched(trimmed)
      } catch {
        setResults([])
        setCapped(false)
        setError(true)
      } finally {
        setLoading(false)
      }
    }, 300)
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [query, version, reloadNonce])

  const handleResultClick = (r: FlatVerse) => {
    navigateToBible(r.book, r.chapter)
    setActive('bible')
  }

  const handleClear = () => {
    setQuery('')
    setResults([])
    setCapped(false)
    setSearched('')
    setLoading(false)
    inputRef.current?.focus()
  }

  const trimmedQuery = query.trim()

  return (
    <div className="page narrow">
      <p className="eyebrow">{t.searchLabel ?? 'SEARCH'}</p>
      <h1>{t.bibleSearch ?? 'Bible Search'}</h1>

      {/* Search input */}
      <div className="br-search-box sv-search-box" role="search">
        <Search size={16} aria-hidden="true" />
        <input
          ref={inputRef}
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder={t.searchBiblePlaceholder ?? 'Search the Bible… (e.g. "grace", "faith")'}
          aria-label={t.searchLabel ?? 'Search Bible'}
          aria-controls="sv-results"
          aria-activedescendant={undefined}
          type="search"
        />
        {query && (
          <button onClick={handleClear} aria-label={t.clearSearch ?? 'Clear search'}>
            <X size={14} />
          </button>
        )}
      </div>

      {/* Status line */}
      {loading && (
        <p className="br-search-hint" role="status" aria-live="polite">{t.searchLoading ?? 'Searching…'}</p>
      )}

      {!loading && error && (
        <div className="br-error panel" role="alert">
          <p className="subtext">{t.searchError ?? 'Search failed.'}</p>
          <button className="secondary-button" onClick={() => setReloadNonce(n => n + 1)}>
            {t.retry ?? 'Retry'}
          </button>
        </div>
      )}

      {!loading && trimmedQuery.length > 0 && trimmedQuery.length < 2 && (
        <p className="br-search-hint">{t.searchPrompt ?? 'Type at least 2 characters to search.'}</p>
      )}

      {!loading && trimmedQuery.length === 0 && (
        <p className="br-search-hint">{t.searchPrompt ?? 'Type at least 2 characters to search.'}</p>
      )}

      {!loading && searched && results.length === 0 && (
        <p className="br-search-hint">
          {(t.searchNoResults ?? "No verses found for '{query}'.").replace('{query}', searched)}
        </p>
      )}

      {!loading && results.length > 0 && (
        <>
          <p className="br-search-count">
            {(t.searchResultCount ?? "{count} results for '{query}'")
              .replace('{count}', String(results.length))
              .replace('{query}', searched)}
          </p>
          {capped && (
            <p className="br-search-hint sv-cap-hint">
              {t.searchResultCap ?? 'Showing first 200 results — refine your search.'}
            </p>
          )}
          <ul
            id="sv-results"
            className="br-search-results sv-results-list"
            role="list"
            aria-label={t.searchResultsLabel ?? 'Search results'}
          >
            {results.map(r => (
              <li key={`${r.book}-${r.chapter}-${r.verse}`} role="listitem">
                <button
                  className="br-search-result"
                  onClick={() => handleResultClick(r)}
                  aria-label={`${r.book} ${r.chapter}:${r.verse} — ${r.text}`}
                >
                  <span className="br-search-ref">
                    {r.book} {r.chapter}:{r.verse}
                    <span className="sv-version-label"> · {version}</span>
                  </span>
                  <span className="br-search-snippet">
                    {highlightMatches(r.text, searched).map((seg, i) =>
                      seg.highlight
                        ? <mark key={i} className="sv-highlight">{seg.text}</mark>
                        : seg.text
                    )}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}
