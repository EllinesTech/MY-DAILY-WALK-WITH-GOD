import { useMemo, useState } from 'react'
import {
  Archive, Check, ChevronDown, ChevronUp, Clock, Edit3, History, Plus, Search, Trash2, X,
} from 'lucide-react'
import {
  addPrayerRequest, computePrayerStats, deletePrayerRequest, generateId,
  loadPrayerRequests, loadPrayers, markPrayerAnswered, savePrayers,
  updatePrayerRequest,
} from '../../storage'
import { formatDateLocale } from '../../utils/date'
import type { PrayerRequest } from '../../types'

interface Props {
  t: Record<string, string>
  lang: string
  onBack: () => void
}

const PRAYER_CATEGORIES: { value: string; labelKey: string }[] = [
  { value: 'Thanksgiving', labelKey: 'prayCatThanksgiving' },
  { value: 'Worship', labelKey: 'prayCatWorship' },
  { value: 'Health and Healing', labelKey: 'prayCatHealthHealing' },
  { value: 'Protection', labelKey: 'prayCatProtection' },
  { value: 'Deliverance', labelKey: 'prayCatDeliverance' },
  { value: 'Family', labelKey: 'prayCatFamily' },
  { value: 'Marriage', labelKey: 'prayCatMarriage' },
  { value: 'Children', labelKey: 'prayCatChildren' },
  { value: 'Finances', labelKey: 'prayCatFinances' },
  { value: 'Guidance', labelKey: 'prayCatGuidance' },
  { value: 'Salvation', labelKey: 'prayCatSalvation' },
  { value: 'Praise', labelKey: 'prayCatPraise' },
  { value: 'Comfort', labelKey: 'prayCatComfort' },
  { value: 'Strength', labelKey: 'prayCatStrength' },
  { value: 'Peace', labelKey: 'prayCatPeace' },
  { value: 'Wisdom', labelKey: 'prayCatWisdom' },
  { value: 'Gratitude', labelKey: 'prayCatGratitude' },
  { value: 'Repentance', labelKey: 'prayCatRepentance' },
  { value: 'Mission', labelKey: 'prayCatMission' },
  { value: 'General', labelKey: 'prayCatGeneral' },
]

type Tab = 'ALL' | 'PENDING' | 'ANSWERED' | 'ARCHIVED'

const statusColors: Record<PrayerRequest['status'], string> = {
  PENDING: '#6b7280',
  ANSWERED: '#16a34a',
  ARCHIVED: '#d97706',
}

interface FormState {
  title: string
  body: string
  category: string
  tags: string
  notes: string
}

const emptyForm = (): FormState => ({
  title: '',
  body: '',
  category: PRAYER_CATEGORIES[0].value,
  tags: '',
  notes: '',
})

function formFromRequest(r: PrayerRequest): FormState {
  return {
    title: r.title,
    body: r.body,
    category: r.category,
    tags: r.tags.join(', '),
    notes: r.notes,
  }
}

function parseTags(raw: string): string[] {
  return raw
    .split(',')
    .map(tag => tag.trim())
    .filter(tag => tag.length > 0)
}

export function PrayerHistoryView({ t, lang, onBack }: Props) {
  const [requests, setRequests] = useState<PrayerRequest[]>(loadPrayerRequests)
  const [tab, setTab] = useState<Tab>('ALL')
  const [search, setSearch] = useState('')
  const [form, setForm] = useState<FormState | null>(null)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null)
  const [answerFor, setAnswerFor] = useState<string | null>(null)
  const [answerDate, setAnswerDate] = useState(() => new Date().toISOString().slice(0, 10))
  const [answerNote, setAnswerNote] = useState('')
  const [notesDraft, setNotesDraft] = useState<Record<string, string>>({})
  const [savedPrayers, setSavedPrayers] = useState(loadPrayers)
  const [confirmDeleteSavedIdx, setConfirmDeleteSavedIdx] = useState<number | null>(null)

  const refresh = () => {
    setRequests(loadPrayerRequests())
    setSavedPrayers(loadPrayers())
  }

  const stats = useMemo(() => computePrayerStats(requests), [requests])

  const counts = useMemo(
    () => ({
      ALL: requests.length,
      PENDING: requests.filter(r => r.status === 'PENDING').length,
      ANSWERED: requests.filter(r => r.status === 'ANSWERED').length,
      ARCHIVED: requests.filter(r => r.status === 'ARCHIVED').length,
    }),
    [requests]
  )

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase()
    return requests
      .filter(r => (tab === 'ALL' ? true : r.status === tab))
      .filter(r =>
        q.length === 0 ||
        r.title.toLowerCase().includes(q) ||
        r.body.toLowerCase().includes(q) ||
        r.tags.some(tag => tag.toLowerCase().includes(q))
      )
  }, [requests, tab, search])

  const openCreate = () => {
    setEditingId(null)
    setForm(emptyForm())
  }

  const openEdit = (r: PrayerRequest) => {
    setEditingId(r.id)
    setForm(formFromRequest(r))
  }

  const submitForm = () => {
    if (!form || !form.title.trim()) return
    if (editingId) {
      updatePrayerRequest(editingId, {
        title: form.title.trim(),
        body: form.body.trim(),
        category: form.category,
        tags: parseTags(form.tags),
        notes: form.notes,
      })
    } else {
      addPrayerRequest({
        id: generateId(),
        title: form.title.trim(),
        body: form.body.trim(),
        category: form.category,
        dateCreated: new Date().toISOString(),
        status: 'PENDING',
        notes: form.notes,
        tags: parseTags(form.tags),
      })
    }
    setForm(null)
    setEditingId(null)
    refresh()
  }

  const handleDelete = (r: PrayerRequest) => {
    if (confirmDeleteId !== r.id) {
      setConfirmDeleteId(r.id)
      return
    }
    deletePrayerRequest(r.id)
    setConfirmDeleteId(null)
    setExpandedId(null)
    refresh()
  }

  const submitAnswer = (r: PrayerRequest) => {
    const iso = new Date(`${answerDate}T00:00:00`).toISOString()
    markPrayerAnswered(r.id, iso, answerNote.trim() || undefined)
    setAnswerFor(null)
    setAnswerNote('')
    refresh()
  }

  const saveNotes = (r: PrayerRequest) => {
    updatePrayerRequest(r.id, { notes: notesDraft[r.id] ?? r.notes })
    setNotesDraft(current => {
      const next = { ...current }
      delete next[r.id]
      return next
    })
    refresh()
  }

  const archive = (r: PrayerRequest) => {
    updatePrayerRequest(r.id, { status: 'ARCHIVED' })
    refresh()
  }

  const tabs: { key: Tab; label: string; count: number }[] = [
    { key: 'ALL', label: t.allPrayers, count: counts.ALL },
    { key: 'PENDING', label: t.pendingPrayers, count: counts.PENDING },
    { key: 'ANSWERED', label: t.answeredPrayers, count: counts.ANSWERED },
    { key: 'ARCHIVED', label: t.archivedPrayers, count: counts.ARCHIVED },
  ]

  return (
    <div className="page narrow">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
        <div>
          <p className="eyebrow">{t.eyebrowPrayer}</p>
          <h1>{t.prayerHistory}</h1>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button className="text-button" onClick={onBack}>
            <History size={15} /> {t.back}
          </button>
          <button className="primary-button" onClick={openCreate}>
            <Plus size={15} /> {t.newPrayer}
          </button>
        </div>
      </div>
      <p className="subtext">
        {t.notesLocal}
      </p>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', margin: '12px 0' }}>
        {tabs.map(({ key, label, count }) => (
          <button
            key={key}
            className="topic-chip"
            style={tab === key ? { background: 'var(--color-gold, #b8972a)', color: '#fff' } : undefined}
            onClick={() => setTab(key)}
          >
            {label} ({count})
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="search-box" style={{ maxWidth: '100%', marginBottom: 14 }}>
        <Search size={18} aria-hidden="true" />
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder={t.searchPrayers}
          aria-label={t.searchPrayers}
        />
      </div>

      {/* Create / edit form */}
      {form && (
        <div className="panel editor-panel">
          <h3 style={{ marginTop: 0 }}>{editingId ? t.editPrayer : t.createPrayer}</h3>
          <label htmlFor="prayer-title">{t.prayerTitle}</label>
          <input
            id="prayer-title"
            value={form.title}
            onChange={e => setForm({ ...form, title: e.target.value })}
            style={{ width: '100%', marginBottom: 10 }}
          />
          <label htmlFor="prayer-body">{t.prayerBody}</label>
          <textarea
            id="prayer-body"
            rows={4}
            value={form.body}
            onChange={e => setForm({ ...form, body: e.target.value })}
            placeholder={t.prayerPlaceholder}
            style={{ marginBottom: 10 }}
          />
          <label htmlFor="prayer-category">{t.prayerCategory}</label>
          <select
            id="prayer-category"
            value={form.category}
            onChange={e => setForm({ ...form, category: e.target.value })}
            style={{ width: '100%', marginBottom: 10 }}
          >
          {PRAYER_CATEGORIES.map(c => <option key={c.value} value={c.value}>{t[c.labelKey] ?? c.value}</option>)}
          </select>
          <label htmlFor="prayer-tags">{t.tags}</label>
          <input
            id="prayer-tags"
            value={form.tags}
            onChange={e => setForm({ ...form, tags: e.target.value })}
            placeholder={t.tagsPlaceholder}
            style={{ width: '100%', marginBottom: 10 }}
          />
          <label htmlFor="prayer-form-notes">{t.prayerNotes}</label>
          <textarea
            id="prayer-form-notes"
            rows={2}
            value={form.notes}
            onChange={e => setForm({ ...form, notes: e.target.value })}
            style={{ marginBottom: 10 }}
          />
          <div style={{ display: 'flex', gap: '8px' }}>
            <button className="primary-button" onClick={submitForm}>
              <Check size={15} /> {t.savePrayerRequest}
            </button>
            <button className="text-button" onClick={() => { setForm(null); setEditingId(null) }}>
              <X size={15} /> {t.cancelAction}
            </button>
          </div>
        </div>
      )}

      {/* Statistics */}
      {requests.length > 0 && (
        <div className="panel" style={{ margin: '14px 0' }}>
          <h3 style={{ marginTop: 0, marginBottom: 8 }}>{t.prayerStats}</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 10 }}>
            <div>
              <b>{stats.total}</b>
              <p className="subtext" style={{ margin: 0 }}>{t.totalRequests}</p>
            </div>
            <div>
              <b>{stats.pending}</b>
              <p className="subtext" style={{ margin: 0 }}>{t.pendingPrayers}</p>
            </div>
            <div>
              <b>{stats.answered}</b>
              <p className="subtext" style={{ margin: 0 }}>{t.answeredPrayers}</p>
            </div>
            <div>
              <b>{Math.round(stats.answerRate * 100)}%</b>
              <p className="subtext" style={{ margin: 0 }}>{t.answerRate}</p>
            </div>
            <div>
              <b>{stats.mostUsedCategory ?? '—'}</b>
              <p className="subtext" style={{ margin: 0 }}>{t.mostPrayedFor}</p>
            </div>
          </div>
        </div>
      )}

      {/* List */}
      {visible.length === 0 && requests.length === 0 ? (
        <div className="panel" style={{ textAlign: 'center', padding: '32px 16px' }}>
          <p className="subtext">{t.noPrayersYet}</p>
          <button className="primary-button" onClick={openCreate}>
            <Plus size={15} /> {t.createFirstPrayer}
          </button>
        </div>
      ) : visible.length === 0 ? (
        <p className="subtext">{t.noMatchingPrayers}</p>
      ) : (
        visible.map(r => {
          const expanded = expandedId === r.id
          const answerFormOpen = answerFor === r.id
          return (
            <div className="journal-entry-card" key={r.id} style={{ opacity: r.status === 'ARCHIVED' ? 0.7 : 1 }}>
              <div className="journal-entry-head" style={{ alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <span className="journal-entry-date">
                  {t.dateCreated}: {formatDateLocale(new Date(r.dateCreated), lang)}
                </span>
                <span style={{
                  padding: '2px 10px', borderRadius: '999px', fontSize: '0.75rem', fontWeight: 600,
                  background: statusColors[r.status], color: '#fff',
                }}>
                  {r.status === 'PENDING' ? t.pendingPrayers : r.status === 'ANSWERED' ? t.answeredPrayers : t.archivedPrayers}
                </span>
                <span style={{
                  padding: '2px 10px', borderRadius: '999px', fontSize: '0.75rem',
                  background: 'var(--color-surface-alt, #f0f0f0)', color: 'var(--color-muted, #555)',
                }}>
                  {t[PRAYER_CATEGORIES.find(c => c.value === r.category)?.labelKey ?? ''] ?? r.category}
                </span>
                {r.dateAnswered && (
                  <span className="subtext" style={{ fontSize: '0.75rem', margin: 0 }}>
                    {t.dateAnswered}: {formatDateLocale(new Date(r.dateAnswered), lang)}
                  </span>
                )}
              </div>

              <h4 style={{ margin: '10px 0 4px' }}>{r.title}</h4>
              <p className="journal-entry-text" style={{ marginBottom: 6 }}>
                {expanded ? r.body : `${r.body.slice(0, 140)}${r.body.length > 140 ? '…' : ''}`}
              </p>
              {r.tags.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: 8 }}>
                  {r.tags.map(tag => (
                    <span key={tag} style={{
                      padding: '2px 10px', borderRadius: '999px', fontSize: '0.75rem',
                      background: 'var(--color-surface-alt, #f0f0f0)', color: 'var(--color-muted, #555)',
                    }}>
                      #{tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Expanded detail */}
              {expanded && (
                <div style={{ marginTop: 8 }}>
                  <label htmlFor={`notes-${r.id}`}><b>{t.prayerNotes}</b></label>
                  <textarea
                    id={`notes-${r.id}`}
                    rows={3}
                    value={notesDraft[r.id] ?? r.notes}
                    onChange={e => setNotesDraft({ ...notesDraft, [r.id]: e.target.value })}
                    style={{ width: '100%', marginTop: 4 }}
                  />
                  <button className="text-button" onClick={() => saveNotes(r)}>
                    <Check size={14} /> {t.saveNotesBtn}
                  </button>
                </div>
              )}

              {/* Answer form */}
              {answerFormOpen && (
                <div className="panel" style={{ margin: '10px 0', padding: 12 }}>
                  <label htmlFor={`answer-date-${r.id}`}>{t.dateAnswered}</label>
                  <input
                    id={`answer-date-${r.id}`}
                    type="date"
                    value={answerDate}
                    onChange={e => setAnswerDate(e.target.value)}
                    style={{ width: '100%', marginBottom: 8 }}
                  />
                  <label htmlFor={`answer-note-${r.id}`}>{t.praiseNote}</label>
                  <textarea
                    id={`answer-note-${r.id}`}
                    rows={2}
                    value={answerNote}
                    onChange={e => setAnswerNote(e.target.value)}
                    style={{ width: '100%', marginBottom: 8 }}
                  />
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button className="primary-button" onClick={() => submitAnswer(r)}>
                      <Check size={14} /> {t.markAnswered}
                    </button>
                    <button className="text-button" onClick={() => setAnswerFor(null)}>
                      <X size={14} /> {t.cancelAction}
                    </button>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: 8 }}>
                <button className="text-button" onClick={() => setExpandedId(expanded ? null : r.id)}>
                  {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                  {expanded ? t.hideDetails : t.viewDetails}
                </button>
                {r.status === 'PENDING' && (
                  <button className="text-button" onClick={() => { setAnswerFor(answerFormOpen ? null : r.id); setExpandedId(r.id) }}>
                    <Clock size={14} /> {t.markAnswered}
                  </button>
                )}
                {r.status !== 'ARCHIVED' && (
                  <button className="text-button" onClick={() => archive(r)}>
                    <Archive size={14} /> {t.archivePrayer}
                  </button>
                )}
                <button className="text-button" onClick={() => openEdit(r)}>
                  <Edit3 size={14} /> {t.editPrayer}
                </button>
                <button
                  className="text-button delete-btn"
                  onClick={() => handleDelete(r)}
                  style={confirmDeleteId === r.id ? { color: '#dc2626', fontWeight: 600 } : undefined}
                >
                  <Trash2 size={14} />
                  {confirmDeleteId === r.id ? t.confirmDelete : t.deletePrayer}
                </button>
              </div>
            </div>
          )
        })
      )}

      {/* Saved private prayers (from the Prayer centre composer) */}
      <section className="saved-prayers-group" style={{ marginTop: 24 }}>
        <p className="eyebrow">{t.savedPrayersTitle ?? 'Saved prayers'}</p>
        {savedPrayers.length === 0 ? (
          <p className="subtext">{t.savedPrayersEmpty ?? 'No saved prayers yet.'}</p>
        ) : (
          savedPrayers.map((p, i) => (
            <div className="journal-entry-card saved-prayer-card" key={`${p.date}-${i}`}>
              <div className="journal-entry-head">
                <span className="journal-entry-date">
                  {t.dateCreated}: {formatDateLocale(new Date(p.date), lang)}
                </span>
              </div>
              <h4 style={{ margin: '10px 0 4px' }}>{p.text.slice(0, 60)}{p.text.length > 60 ? '…' : ''}</h4>
              <p className="journal-entry-text">{p.text}</p>
              <button
                className="text-button delete-btn"
                onClick={() => {
                  if (confirmDeleteSavedIdx !== i) {
                    setConfirmDeleteSavedIdx(i)
                    return
                  }
                  const next = savedPrayers.filter((_, idx) => idx !== i)
                  savePrayers(next)
                  setSavedPrayers(next)
                  setConfirmDeleteSavedIdx(null)
                }}
                style={confirmDeleteSavedIdx === i ? { color: '#dc2626', fontWeight: 600 } : undefined}
              >
                <Trash2 size={14} />
                {confirmDeleteSavedIdx === i ? t.confirmDelete : (t.deletePrayer ?? 'Delete')}
              </button>
            </div>
          ))
        )}
      </section>

    </div>
  )
}
