import { useState } from 'react'
import { prayerBookmarkKey } from '../../storage'
import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  Share2,
  Printer,
  ChevronDown,
  ChevronUp,
  Globe,
} from 'lucide-react'
import type { PrayerTopic } from '../../types/prayer'
import { Toast } from '../../components/ui/Toast'

interface Props {
  topic: PrayerTopic
  onBack: () => void
  t: Record<string, string>
}

function statusBadge(status: PrayerTopic['completenessStatus'], t: Record<string, string>) {
  if (status === 'COMPLETE') {
    return (
      <span style={{
        display: 'inline-block',
        padding: '2px 10px',
        borderRadius: '999px',
        fontSize: '0.75rem',
        fontWeight: 600,
        background: '#16a34a',
        color: '#fff',
        marginLeft: '8px',
        verticalAlign: 'middle',
      }}>
        {t.completenessComplete ?? 'COMPLETE'}
      </span>
    )
  }
  if (status === 'PARTIAL') {
    return (
      <span style={{
        display: 'inline-block',
        padding: '2px 10px',
        borderRadius: '999px',
        fontSize: '0.75rem',
        fontWeight: 600,
        background: '#d97706',
        color: '#fff',
        marginLeft: '8px',
        verticalAlign: 'middle',
      }}>
        {t.completenessPartial ?? 'PARTIAL'}
      </span>
    )
  }
  return (
    <span style={{
      display: 'inline-block',
      padding: '2px 10px',
      borderRadius: '999px',
      fontSize: '0.75rem',
      fontWeight: 600,
      background: '#6b7280',
      color: '#fff',
      marginLeft: '8px',
      verticalAlign: 'middle',
    }}>
      {t.completenessDraft ?? 'DRAFT'}
    </span>
  )
}

function getShareText(topic: PrayerTopic): string {
  return [
    topic.title,
    '',
    topic.simpleEnglishExplanation,
    '',
    '— Prayer —',
    topic.prayerEnglish,
    '',
    topic.blessing,
  ].join('\n')
}

export function PrayerDetail({ topic, onBack, t }: Props) {
  const bookmarkKey = prayerBookmarkKey(topic.id)
  const [bookmarked, setBookmarked] = useState<boolean>(
    () => localStorage.getItem(bookmarkKey) === 'true'
  )
  const [showKiswahili, setShowKiswahili] = useState(false)
  const [extendedOpen, setExtendedOpen] = useState(false)
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  function toggleBookmark() {
    const next = !bookmarked
    setBookmarked(next)
    localStorage.setItem(bookmarkKey, String(next))
  }

  async function handleShare() {
    const text = getShareText(topic)
    if (navigator.share) {
      try {
        await navigator.share({ title: topic.title, text })
      } catch {
        // user cancelled — do nothing
      }
    } else {
      try {
        await navigator.clipboard.writeText(text)
        setToastMessage(t.copiedToClipboard ?? 'Copied to clipboard!')
      } catch {
        // clipboard not available
      }
    }
  }

  function handlePrint() {
    window.print()
  }

  return (
    <div className="situation-detail">
      {/* Back + action buttons */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
        <button className="back-button" onClick={onBack}>
          <ArrowLeft size={16} /> {t.back ?? 'Back'}
        </button>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            className="icon-action-button"
            onClick={toggleBookmark}
            title={bookmarked ? t.removeBookmark : t.addBookmark}
            aria-label={bookmarked ? t.removeBookmark : t.addBookmark}
          >
            {bookmarked ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
          </button>
          <button
            className="icon-action-button"
            onClick={() => void handleShare()}
            title={t.share}
            aria-label={t.share}
          >
            <Share2 size={18} />
          </button>
          <button
            className="icon-action-button"
            onClick={handlePrint}
            title={t.print}
            aria-label={t.print}
          >
            <Printer size={18} />
          </button>
        </div>
      </div>

      {/* Title + category + status badge */}
      <h2 className="situation-detail-title">
        {topic.title}
        {statusBadge(topic.completenessStatus, t)}
      </h2>
      <p style={{ color: 'var(--color-muted, #888)', fontSize: '0.85rem', margin: '2px 0 16px' }}>
        {topic.category}
        {topic.titleKiswahili && topic.titleKiswahili !== '[Kiswahili translation pending]'
          ? ` · ${topic.titleKiswahili}`
          : null}
      </p>

      {/* Scripture */}
      <div className="detail-section">
        <span className="gold-label detail-label">{t.scripture ?? 'Scripture'}</span>
        {topic.bibleReferences.map(ref => (
          <div className="scripture-block" key={`${ref.book}-${ref.chapter}-${ref.verse}`}>
            <p className="scripture-ref">
              {ref.book} {ref.chapter}:{ref.verse} · {ref.translation}
            </p>
            <p className="scripture-text">"{ref.text}"</p>
          </div>
        ))}
        <p style={{ fontSize: '0.75rem', color: 'var(--color-muted, #888)', marginTop: '4px' }}>
          {topic.rightsMetadata.scriptureSource}
        </p>
      </div>

      {/* Explanation */}
      <div className="detail-section">
        <span className="detail-label muted-label">{t.explanation ?? 'Explanation'}</span>
        <p className="detail-body">{topic.simpleEnglishExplanation}</p>
        {topic.kiswahiliExplanation && topic.kiswahiliExplanation !== '[Kiswahili explanation pending]' && (
          <p className="detail-body" style={{ marginTop: '8px', fontStyle: 'italic' }}>
            {topic.kiswahiliExplanation}
          </p>
        )}
      </div>

      {/* Prayer with language toggle */}
      <div className="detail-section">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span className="detail-label prayer-label">
            {showKiswahili ? (t.prayerSw ?? 'Prayer (Kiswahili)') : (t.prayer ?? 'Prayer')}
          </span>
          <button
            className="icon-action-button"
            style={{ fontSize: '0.8rem', padding: '4px 10px', display: 'flex', alignItems: 'center', gap: '4px' }}
            onClick={() => setShowKiswahili(v => !v)}
            title={showKiswahili ? 'Switch to English' : 'Switch to Kiswahili'}
          >
            <Globe size={14} />
            {showKiswahili ? 'English' : 'Kiswahili'}
          </button>
        </div>
        <p className="detail-body prayer-body">
          {showKiswahili ? topic.prayerKiswahili : topic.prayerEnglish}
        </p>
      </div>

      {/* Hymn */}
      <div className="detail-section">
        <span className="detail-label hymn-label">
          {showKiswahili ? (t.hymnLabelSw ?? 'Hymn (Kiswahili)') : (t.hymnLabel ?? 'Hymn')}
        </span>
        {(() => {
          const hymn = showKiswahili ? topic.hymnKiswahili : topic.hymnEnglish
          return (
            <div className="hymn-block">
              <p className="hymn-title">{hymn.title}</p>
              <p className="hymn-author">
                {hymn.author}
                {hymn.year > 0 ? ` (${hymn.year})` : ''}
                {' · '}{hymn.source}
              </p>
              <p className="hymn-verse">{hymn.lyrics}</p>
            </div>
          )
        })()}
      </div>

      {/* Blessing */}
      <div className="detail-section">
        <span className="gold-label detail-label">{t.blessing ?? 'Blessing'}</span>
        <p className="detail-body blessing-body">{topic.blessing}</p>
      </div>

      {/* Practical guidance */}
      <div className="detail-section">
        <span className="detail-label guidance-label">{t.guidance ?? 'Practical Guidance'}</span>
        <ul className="guidance-list">
          {topic.practicalGuidance.map((g, i) => (
            <li key={i}>{g}</li>
          ))}
        </ul>
      </div>

      {/* Short prayer */}
      <div className="detail-section">
        <span className="detail-label prayer-label">{t.shortPrayer}</span>
        <p className="detail-body prayer-body">{topic.shortPrayer}</p>
      </div>

      {/* Extended prayer (expandable) */}
      {topic.extendedPrayer && topic.extendedPrayer !== '[Extended prayer pending]' && (
        <div className="detail-section">
          <button
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '0',
              fontWeight: 600,
              color: 'var(--color-gold, #b8972a)',
            }}
            onClick={() => setExtendedOpen(v => !v)}
            aria-expanded={extendedOpen}
          >
            {extendedOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            {t.extendedPrayer}
          </button>
          {extendedOpen && (
            <p className="detail-body prayer-body" style={{ marginTop: '8px' }}>
              {topic.extendedPrayer}
            </p>
          )}
        </div>
      )}

      {/* Reflection question */}
      {topic.reflectionQuestion && (
        <div className="detail-section">
          <span className="detail-label muted-label">{t.reflectionQuestion}</span>
          <p className="detail-body" style={{ fontStyle: 'italic' }}>{topic.reflectionQuestion}</p>
        </div>
      )}

      {/* Tags */}
      {topic.tags.length > 0 && (
        <div className="detail-section" style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {topic.tags.map(tag => (
            <span key={tag} style={{
              padding: '2px 10px',
              borderRadius: '999px',
              fontSize: '0.75rem',
              background: 'var(--color-surface-alt, #f0f0f0)',
              color: 'var(--color-muted, #555)',
            }}>
              {tag}
            </span>
          ))}
        </div>
      )}
      <Toast message={toastMessage} onDismiss={() => setToastMessage(null)} />
    </div>
  )
}
