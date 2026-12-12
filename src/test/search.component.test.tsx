/**
 * SearchView behaviour tests:
 * - 2-char threshold (queries < 2 chars produce no results)
 * - 200-result cap
 * - result-click calls navigateToBible with correct book/chapter
 * - error state shown on data-load failure
 *
 * SearchView uses a module-level verse cache (flatCache) keyed by Bible
 * version. We mock getAllVersesFlatByVersion so no real 4 MB JSON is loaded,
 * and we use resetModules() per describe-group so each group starts with a
 * clean cache.
 */
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent, cleanup, act, waitFor } from '@testing-library/react'
import type { FlatVerse } from '../data/bible'

const t: Record<string, string> = {
  searchLabel: 'SEARCH',
  bibleSearch: 'Bible Search',
  searchBiblePlaceholder: 'Search the Bible…',
  searchPrompt: 'Type at least 2 characters to search.',
  searchLoading: 'Searching…',
  searchError: 'Search failed.',
  searchResultCount: "{count} results for '{query}'",
  searchNoResults: "No verses found for '{query}'.",
  searchResultsLabel: 'Search results',
  searchResultCap: 'Showing first 200 results — refine your search.',
  clearSearch: 'Clear search',
  retry: 'Retry',
}

function makeVerses(n: number, book = 'John', chapter = 1): FlatVerse[] {
  return Array.from({ length: n }, (_, i) => ({
    book,
    chapter,
    verse: i + 1,
    text: `grace word verse ${i + 1}`,
  }))
}

/** Wait for SearchView to settle after typing (debounce = 300 ms). */
async function typeAndWait(query: string) {
  await act(async () => {
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: query } })
    await new Promise(r => setTimeout(r, 450))
  })
}

afterEach(() => {
  cleanup()
})

// ── 2-char threshold ──────────────────────────────────────────────────────────

describe('SearchView — 2-char threshold', () => {
  let SearchView: typeof import('../features/search/SearchView').SearchView
  let mockGetFlat: ReturnType<typeof vi.fn>

  beforeEach(async () => {
    vi.resetModules()
    mockGetFlat = vi.fn().mockResolvedValue(makeVerses(5))
    vi.doMock('../data/bible', async (importOriginal) => {
      const actual = await importOriginal<typeof import('../data/bible')>()
      return { ...actual, getAllVersesFlatByVersion: mockGetFlat }
    })
    const mod = await import('../features/search/SearchView')
    SearchView = mod.SearchView
    localStorage.clear()
  })

  afterEach(() => {
    vi.doUnmock('../data/bible')
  })

  it('shows the prompt hint when query is empty', () => {
    const navigate = vi.fn()
    const setActive = vi.fn()
    render(<SearchView t={t} setActive={setActive} navigateToBible={navigate} />)
    expect(screen.getByText(t.searchPrompt)).toBeDefined()
  })

  it('does not call the data loader when query length is 1', async () => {
    const navigate = vi.fn()
    const setActive = vi.fn()
    render(<SearchView t={t} setActive={setActive} navigateToBible={navigate} />)
    await typeAndWait('g')
    expect(mockGetFlat).not.toHaveBeenCalled()
    expect(screen.getByText(t.searchPrompt)).toBeDefined()
  })

  it('runs a search when query reaches 2 chars', async () => {
    const navigate = vi.fn()
    const setActive = vi.fn()
    render(<SearchView t={t} setActive={setActive} navigateToBible={navigate} />)
    await typeAndWait('gr')
    expect(mockGetFlat).toHaveBeenCalled()
  })
})

// ── 200-result cap ────────────────────────────────────────────────────────────

describe('SearchView — 200-result cap', () => {
  let SearchView: typeof import('../features/search/SearchView').SearchView
  let mockGetFlat: ReturnType<typeof vi.fn>

  beforeEach(async () => {
    vi.resetModules()
    mockGetFlat = vi.fn()
    vi.doMock('../data/bible', async (importOriginal) => {
      const actual = await importOriginal<typeof import('../data/bible')>()
      return { ...actual, getAllVersesFlatByVersion: mockGetFlat }
    })
    const mod = await import('../features/search/SearchView')
    SearchView = mod.SearchView
    localStorage.clear()
  })

  afterEach(() => {
    vi.doUnmock('../data/bible')
  })

  it('caps results at 200 and shows cap hint when more than 200 match', async () => {
    mockGetFlat.mockResolvedValue(makeVerses(250))
    const navigate = vi.fn()
    const setActive = vi.fn()
    render(<SearchView t={t} setActive={setActive} navigateToBible={navigate} />)
    await typeAndWait('grace')
    await waitFor(() =>
      expect(screen.queryByText(t.searchResultCap)).not.toBeNull()
    )
    expect(screen.getAllByRole('listitem').length).toBe(200)
  })

  it('does not show cap hint when results are 200 or fewer', async () => {
    mockGetFlat.mockResolvedValue(makeVerses(10))
    const navigate = vi.fn()
    const setActive = vi.fn()
    render(<SearchView t={t} setActive={setActive} navigateToBible={navigate} />)
    await typeAndWait('grace')
    await waitFor(() =>
      expect(screen.queryByText(/results for/)).not.toBeNull()
    )
    expect(screen.queryByText(t.searchResultCap)).toBeNull()
  })
})

// ── Result-click navigation ───────────────────────────────────────────────────

describe('SearchView — result-click navigation', () => {
  let SearchView: typeof import('../features/search/SearchView').SearchView
  let mockGetFlat: ReturnType<typeof vi.fn>

  beforeEach(async () => {
    vi.resetModules()
    mockGetFlat = vi.fn()
    vi.doMock('../data/bible', async (importOriginal) => {
      const actual = await importOriginal<typeof import('../data/bible')>()
      return { ...actual, getAllVersesFlatByVersion: mockGetFlat }
    })
    const mod = await import('../features/search/SearchView')
    SearchView = mod.SearchView
    localStorage.clear()
  })

  afterEach(() => {
    vi.doUnmock('../data/bible')
  })

  it('calls navigateToBible with the correct book and chapter on result click', async () => {
    const verse: FlatVerse = { book: 'Romans', chapter: 8, verse: 28, text: 'grace works together' }
    mockGetFlat.mockResolvedValue([verse])
    const navigate = vi.fn()
    const setActive = vi.fn()
    render(<SearchView t={t} setActive={setActive} navigateToBible={navigate} />)
    await typeAndWait('grace')
    await waitFor(() => expect(screen.queryAllByRole('listitem').length).toBeGreaterThan(0))
    fireEvent.click(screen.getAllByRole('listitem')[0].querySelector('button')!)
    expect(navigate).toHaveBeenCalledWith('Romans', 8)
    expect(setActive).toHaveBeenCalledWith('bible')
  })
})

// ── Error state ───────────────────────────────────────────────────────────────

describe('SearchView — error state', () => {
  let SearchView: typeof import('../features/search/SearchView').SearchView
  let mockGetFlat: ReturnType<typeof vi.fn>

  beforeEach(async () => {
    vi.resetModules()
    mockGetFlat = vi.fn()
    vi.doMock('../data/bible', async (importOriginal) => {
      const actual = await importOriginal<typeof import('../data/bible')>()
      return { ...actual, getAllVersesFlatByVersion: mockGetFlat }
    })
    const mod = await import('../features/search/SearchView')
    SearchView = mod.SearchView
    localStorage.clear()
  })

  afterEach(() => {
    vi.doUnmock('../data/bible')
  })

  it('shows error panel when data load throws', async () => {
    mockGetFlat.mockRejectedValue(new Error('network error'))
    const navigate = vi.fn()
    const setActive = vi.fn()
    render(<SearchView t={t} setActive={setActive} navigateToBible={navigate} />)
    await typeAndWait('grace')
    await waitFor(() =>
      expect(screen.queryByText(t.searchError)).not.toBeNull()
    )
  })

  it('retrying after error re-runs the search', async () => {
    mockGetFlat
      .mockRejectedValueOnce(new Error('fail'))
      .mockResolvedValueOnce(makeVerses(1))
    const navigate = vi.fn()
    const setActive = vi.fn()
    render(<SearchView t={t} setActive={setActive} navigateToBible={navigate} />)
    await typeAndWait('grace')
    await waitFor(() => expect(screen.queryByText(t.searchError)).not.toBeNull())
    await act(async () => {
      fireEvent.click(screen.getByText(t.retry))
      await new Promise(r => setTimeout(r, 450))
    })
    await waitFor(() => expect(screen.queryAllByRole('listitem').length).toBeGreaterThan(0))
  })
})
