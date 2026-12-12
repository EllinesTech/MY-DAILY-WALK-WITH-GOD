import { useState, useEffect, useMemo } from 'react'
import { ArrowLeft, Heart, Search, Share2 } from 'lucide-react'
import { hymns } from '../../data/hymns'
import { STORAGE_KEYS } from '../../storage'
import type { Hymn, HymnCategory } from '../../data/hymns'

interface Props {
  t: Record<string, string>
  saved: string[]
  toggleSaved: (item: string) => void
}

const CATEGORY_KEYS: { labelKey: string; value: HymnCategory | 'All' }[] = [
  { labelKey: 'hymnCatAll', value: 'All' },
  { labelKey: 'hymnCatClassic', value: 'Classic Hymns' },
  { labelKey: 'hymnCatPraise', value: 'Praise & Worship' },
  { labelKey: 'hymnCatChristmas', value: 'Christmas' },
  { labelKey: 'hymnCatEaster', value: 'Easter & Resurrection' },
  { labelKey: 'hymnCatPrayer', value: 'Prayer' },
  { labelKey: 'hymnCatComfort', value: 'Comfort & Hope' },
  { labelKey: 'hymnCatDoxology', value: 'Doxology & Benediction' },
]

type FontSize = 'sm' | 'md' | 'lg'
const FONT_SIZE_KEY = STORAGE_KEYS.hymnFontSize

function loadFontSize(): FontSize {
  try {
    const v = localStorage.getItem(FONT_SIZE_KEY)
    if (v === 'sm' || v === 'md' || v === 'lg') return v
  } catch {
    // ignore
  }
  return 'md'
}

export function HymnsView({ t, saved, toggleSaved }: Props) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<HymnCategory | 'All'>('All')
  const [selected, setSelected] = useState<Hymn | null>(null)
  const [fontSize, setFontSize] = useState<FontSize>(loadFontSize)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(FONT_SIZE_KEY, fontSize)
    } catch {
      // ignore
    }
  }, [fontSize])

  const filtered = useMemo(() => {
    const q = query.toLowerCase()
    return hymns.filter(h => {
      const matchCat = category === 'All' || h.category === category
      if (!matchCat) return false
      if (!q) return true
      return (
        h.title.toLowerCase().includes(q) ||
        h.author.toLowerCase().includes(q) ||
        h.tags.some(tag => tag.toLowerCase().includes(q))
      )
    })
  }, [query, category])

  const handleShare = async (hymn: Hymn) => {
    const lines: string[] = [`${hymn.title}\n${hymn.author}${hymn.year ? ` (${hymn.year})` : ''}\n`]
    for (const verse of hymn.verses) {
      lines.push(verse.label)
      lines.push(verse.lines.join('\n'))
      lines.push('')
    }
    const text = lines.join('\n')
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // fallback: ignore
    }
  }

  if (selected) {
    const isSaved = saved.includes(selected.id)
    return (
      <div className="page narrow">
        <button className="back-button" onClick={() => setSelected(null)}>
          <ArrowLeft size={14} /> {t.hymnBackToHymns ?? 'Back to hymns'}
        </button>

        <div className={`hymn-font-${fontSize}`}>
          <p className="eyebrow">{t.hymnWorshipAndPraise ?? 'WORSHIP & PRAISE'}</p>
          <h1 className="hymn-title-font">{selected.title}</h1>

          <div className="hymn-detail-meta">
            <span className="hymn-category-badge">{t[CATEGORY_KEYS.find(c => c.value === selected.category)?.labelKey ?? ''] ?? selected.category}</span>
            {selected.year > 0 && (
              <span className="hymn-meta-item">{selected.author} · {selected.year}</span>
            )}
            {selected.year === 0 && (
              <span className="hymn-meta-item">{selected.author}</span>
            )}
            {selected.scripture && (
              <span className="hymn-meta-item hymn-scripture-ref">{selected.scripture}</span>
            )}
          </div>

          <div className="hymn-controls-row">
            <div className="hymn-font-controls">
              <span className="hymn-controls-label">{t.hymnTextSize ?? 'Text size'}</span>
              {(['sm', 'md', 'lg'] as FontSize[]).map(s => (
                <button
                  key={s}
                  className={`hymn-font-size-btn${fontSize === s ? ' active' : ''}`}
                  onClick={() => setFontSize(s)}
                  aria-label={`${t.hymnTextSize ?? 'Text size'}: ${s.toUpperCase()}`}
                >
                  {s.toUpperCase()}
                </button>
              ))}
            </div>
            <div className="hymn-action-buttons">
              <button
                className="icon-button hymn-heart-btn"
                onClick={() => toggleSaved(selected.id)}
                aria-label={isSaved ? (t.hymnRemoveSaved ?? 'Remove from saved') : (t.hymnSave ?? 'Save hymn')}
              >
                <Heart size={18} fill={isSaved ? 'currentColor' : 'none'} />
              </button>
              <button
                className="icon-button"
                onClick={() => handleShare(selected)}
                aria-label={t.hymnCopyLyrics ?? 'Copy lyrics to clipboard'}
                title={copied ? (t.hymnCopied ?? 'Copied!') : (t.hymnCopyLyrics ?? 'Copy lyrics')}
              >
                <Share2 size={18} />
                {copied && <span className="hymn-copied-toast" role="status" aria-live="polite">{t.hymnCopied ?? 'Copied!'}</span>}
              </button>
            </div>
          </div>

          <div className="hymn-verses">
            {selected.verses.map((verse, i) => (
              <div key={i} className="hymn-verse-card">
                <span className="hymn-verse-label">{`${t.hymnVerseLabel ?? 'Verse'} ${i + 1}`}</span>
                <p className="hymn-verse-lines hymn-title-font">
                  {verse.lines.join('\n')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  const countText = filtered.length === 1
    ? (t.hymnCountSingular ?? '1 hymn')
    : (t.hymnCount ?? '{count} hymns').replace('{count}', String(filtered.length))

  return (
    <div className="page narrow">
      <p className="eyebrow">{t.hymnWorshipAndPraise ?? 'WORSHIP & PRAISE'}</p>
      <h1>{t.hymnsAndWorship ?? 'Hymns and Worship'}</h1>
      <p className="subtext">{countText}</p>

      <div className="search-box">
        <Search size={15} />
        <input
          type="search"
          placeholder={t.hymnSearchPlaceholder ?? 'Search by title, author or theme…'}
          value={query}
          onChange={e => setQuery(e.target.value)}
          aria-label={t.hymnSearchPlaceholder ?? 'Search hymns'}
        />
      </div>

      <div className="hymn-filter-pills">
        {CATEGORY_KEYS.map(cat => (
          <button
            key={cat.value}
            className={`hymn-filter-pill${category === cat.value ? ' active' : ''}`}
            onClick={() => setCategory(cat.value)}
          >
            {t[cat.labelKey] ?? cat.value}
          </button>
        ))}
      </div>

      <div className="list-panel" style={{ marginTop: 16 }}>
      {filtered.length === 0 && (
        <div style={{ padding: '20px 0', textAlign: 'center' }} role="status">
          <p style={{ color: 'var(--muted)', fontSize: 13, margin: '0 0 12px' }}>
            {t.hymnSearchNoResults ?? 'No hymns match your search.'}
          </p>
          <button
            className="secondary-button"
            onClick={() => { setQuery(''); setCategory('All') }}
          >
            {t.hymnClearFilters ?? 'Clear search and filters'}
          </button>
        </div>
      )}
        {filtered.map(h => (
          <button
            key={h.id}
            className="content-row hymn-list-row"
            onClick={() => setSelected(h)}
            style={{ width: '100%', background: 'none', border: 0, textAlign: 'left', cursor: 'pointer' }}
          >
            <div className="row-main">
              <b>{h.title}</b>
              <small>
                {h.author}{h.year > 0 ? ` · ${h.year}` : ''}
                <span className="hymn-category-badge" style={{ marginLeft: 8 }}>{t[CATEGORY_KEYS.find(c => c.value === h.category)?.labelKey ?? ''] ?? h.category}</span>
              </small>
            </div>
            <button
              className="icon-button"
              onClick={e => { e.stopPropagation(); toggleSaved(h.id) }}
              aria-label={saved.includes(h.id) ? (t.hymnRemoveSaved ?? 'Remove from saved') : (t.hymnSave ?? 'Save hymn')}
            >
              <Heart size={16} fill={saved.includes(h.id) ? 'currentColor' : 'none'} />
            </button>
          </button>
        ))}
      </div>
    </div>
  )
}
