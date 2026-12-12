import { useEffect, useState } from 'react'
import { BookOpen, X } from 'lucide-react'
import { saveBookmarks, chapterNoteKey } from '../../storage'
import { getDevotionByDay } from '../../data/devotions/devotionService'
import { hymns } from '../../data/hymns'
import { getChapterVerses } from '../../data/bible'
import { formatDateLocale } from '../../utils/date'
import type { BookmarkItem, SectionId } from '../../types'

interface Props {
  t: Record<string, string>
  lang: string
  bookmarks: BookmarkItem[]
  setBookmarks: (bm: BookmarkItem[]) => void
  setActive: (id: SectionId) => void
  setNavigateToBible: (book: string, chapter: number) => void
  saved: string[]
  toggleSaved: (item: string) => void
  openDevotion: (day: number) => void
}

const DEVOTION_SAVE_PREFIX = 'Daily devotion · Day '

/** One quick-saved item, classified by the storage key shape its feature writes. */
type SavedEntry =
  | { kind: 'verse'; item: string; book: string; chapter: number; verse: number }
  | { kind: 'devotion'; item: string; day: number; title: string }
  | { kind: 'hymn'; item: string; title: string; category: string }

/**
 * Classifies quick-save keys. Verse keys are 'Book C:V' refs (Home), devotion
 * keys are the stable 'Daily devotion · Day N' scheme (DevotionView), and hymn
 * hearts store the hymn id. Unrecognised legacy keys are skipped, never guessed.
 */
function classifySavedItems(items: string[], dayLabel: string): SavedEntry[] {
  const entries: SavedEntry[] = []
  for (const item of items) {
    if (item.startsWith(DEVOTION_SAVE_PREFIX)) {
      const day = Number.parseInt(item.slice(DEVOTION_SAVE_PREFIX.length), 10)
      if (!Number.isFinite(day) || day < 1) continue
      const devotion = getDevotionByDay(day)
      entries.push({
        kind: 'devotion',
        item,
        day,
        title: devotion ? devotion.title : `${dayLabel} ${day}`,
      })
      continue
    }
    const verseMatch = /^(.+) (\d+):(\d+)$/.exec(item)
    if (verseMatch) {
      entries.push({
        kind: 'verse',
        item,
        book: verseMatch[1],
        chapter: Number.parseInt(verseMatch[2], 10),
        verse: Number.parseInt(verseMatch[3], 10),
      })
      continue
    }
    const hymn = hymns.find(h => h.id === item)
    if (hymn) {
      entries.push({ kind: 'hymn', item, title: hymn.title, category: hymn.category })
    }
  }
  return entries
}

export function BookmarksView({
  t, lang, bookmarks, setBookmarks, setActive, setNavigateToBible, saved, toggleSaved, openDevotion,
}: Props) {
  const dayLabel = t.dayLabel ?? 'Day'
  const savedEntries = classifySavedItems(saved, dayLabel)
  const savedVerses = savedEntries.filter(e => e.kind === 'verse')
  const savedDevotions = savedEntries.filter(e => e.kind === 'devotion')
  const savedHymns = savedEntries.filter(e => e.kind === 'hymn')
  const hasSavedItems = savedEntries.length > 0

  // Verse text previews are fetched lazily from the Bible data layer (per
  // chapter) so the Saved list never blocks on the ~4 MB scripture chunk.
  const [versePreviews, setVersePreviews] = useState<Record<string, string>>({})
  useEffect(() => {
    let cancelled = false
    const chapters = new Map<string, { book: string; chapter: number }>()
    for (const entry of savedVerses) {
      if (entry.kind !== 'verse') continue
      chapters.set(`${entry.book} ${entry.chapter}`, { book: entry.book, chapter: entry.chapter })
    }
    if (chapters.size === 0) return
    const load = async () => {
      const next: Record<string, string> = {}
      try {
        for (const { book, chapter } of chapters.values()) {
          const verses = await getChapterVerses(book, chapter)
          for (const v of verses) next[`${book} ${chapter}:${v.verse}`] = v.text
        }
      } catch {
        // Preview stays hidden — the reference label is always rendered.
      }
      if (!cancelled) setVersePreviews(next)
    }
    void load()
    return () => { cancelled = true }
  }, [saved])

  const deleteBookmark = (book: string, chapter: number, verse?: number) => {
    // Verse bookmarks must be scoped by verse: deleting one verse bookmark must
    // keep sibling verse bookmarks of the same chapter. Chapter-level bookmarks
    // (no verse) are matched only against other chapter-level bookmarks.
    const verseOf = (v: number | undefined) => (v == null || v <= 0 ? undefined : v)
    const target = verseOf(verse)
    const updated = bookmarks.filter(
      b => !(b.book === book && b.chapter === chapter && verseOf(b.verse) === target)
    )
    setBookmarks(updated)
    saveBookmarks(updated)
  }

  const openSavedEntry = (entry: SavedEntry) => {
    if (entry.kind === 'verse') {
      setNavigateToBible(entry.book, entry.chapter)
      setActive('bible')
      return
    }
    if (entry.kind === 'devotion') {
      openDevotion(entry.day)
      return
    }
    setActive('hymns')
  }

  const savedRow = (entry: SavedEntry, label: string, preview?: string) => (
    <div className="saved-row" key={entry.item}>
      <button
        className="content-row saved-row-main"
        onClick={() => openSavedEntry(entry)}
        style={{ width: '100%', background: 'none', border: 0, textAlign: 'left', cursor: 'pointer' }}
      >
        <div className="row-main">
          <b>{label}</b>
          {preview && <small>{preview}</small>}
        </div>
      </button>
      <button className="text-button delete-btn" onClick={() => toggleSaved(entry.item)}>
        <X size={14} /> {t.hymnRemoveSaved ?? 'Remove from saved'}
      </button>
    </div>
  )

  return (
    <div className="page narrow">
      <p className="eyebrow">{t.eyebrowBookmarks}</p>
      <h1>{t.bookmarksAndNotes}</h1>
      <p className="subtext">{t.savedBookmarks}</p>
      {bookmarks.length === 0 && (
        <>
          <div className="notice" role="status">
            <BookOpen size={15} />
            {t.noBookmarks}
          </div>
          <button
            className="secondary-button"
            onClick={() => { setNavigateToBible('Genesis', 1); setActive('bible') }}
          >
            {t.readTheBible ?? 'Read the Bible'}
          </button>
        </>
      )}
      {bookmarks.map((bm, i) => {
        const noteKey = chapterNoteKey(bm.book, bm.chapter)
        const note = localStorage.getItem(noteKey) ?? ''
        return (
          <div className="bookmark-card" key={i}>
            <div className="bookmark-head">
              <div>
                <span className="bookmark-ref">
                  <BookOpen size={14} /> {bm.book} · {t.chapterLabel ?? 'Chapter'} {bm.chapter}{bm.verse ? ` : ${bm.verse}` : ''}
                </span>
                <span className="bookmark-date">{formatDateLocale(new Date(bm.date), lang)}</span>
              </div>
              <div className="bookmark-actions">
                <button
                  className="secondary-button"
                  onClick={() => { setNavigateToBible(bm.book, bm.chapter); setActive('bible') }}
                >
                  {t.openBookmark ?? 'Open'}
                </button>
                <button className="text-button delete-btn" onClick={() => deleteBookmark(bm.book, bm.chapter, bm.verse)}>
                  <X size={14} /> {t.deleteBookmark}
                </button>
              </div>
            </div>
            {note && (
              <div className="bookmark-note">
                <span className="eyebrow">{t.associatedNotes}</span>
                <p>{note}</p>
              </div>
            )}
          </div>
        )
      })}

      <div className="divider" />

      <section className="saved-section">
        <div className="section-title">
          <div>
            <p className="eyebrow">{t.savedItemsTitle ?? 'Saved items'}</p>
            <h2>{t.savedItemsDesc ?? 'Verses, devotions and hymns you saved, kept on this device.'}</h2>
          </div>
        </div>
        {!hasSavedItems && (
          <div className="notice" role="status">
            <BookOpen size={15} />
            {t.noSavedItems ?? 'Nothing saved yet.'}
          </div>
        )}
        {savedVerses.length > 0 && (
          <>
            <p className="eyebrow">{t.savedVerses ?? 'Saved verses'}</p>
            {savedVerses.map(entry => entry.kind === 'verse'
              ? savedRow(entry, entry.item, versePreviews[entry.item])
              : null)}
          </>
        )}
        {savedDevotions.length > 0 && (
          <>
            <p className="eyebrow">{t.savedDevotions ?? 'Saved devotions'}</p>
            {savedDevotions.map(entry => entry.kind === 'devotion'
              ? savedRow(entry, `${dayLabel} ${entry.day} · ${entry.title}`)
              : null)}
          </>
        )}
        {savedHymns.length > 0 && (
          <>
            <p className="eyebrow">{t.savedHymns ?? 'Saved hymns'}</p>
            {savedHymns.map(entry => entry.kind === 'hymn'
              ? savedRow(entry, `${entry.title} · ${entry.category}`)
              : null)}
          </>
        )}
      </section>
    </div>
  )
}
