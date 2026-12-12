import { useMemo, useState } from 'react'
import { Check, NotebookPen, Search, X } from 'lucide-react'
import { formatDateLocale, todayLocal } from '../../utils/date'
import { saveJournalEntries, STORAGE_KEYS } from '../../storage'
import type { JournalEntry } from '../../types'

interface Props {
  t: Record<string, string>
  lang: string
  journalEntries: JournalEntry[]
  setJournalEntries: (entries: JournalEntry[]) => void
}

export function JournalView({ t, lang, journalEntries, setJournalEntries }: Props) {
  const [journal, setJournal] = useState(localStorage.getItem(STORAGE_KEYS.journalDraft) ?? '')
  const [journalSearch, setJournalSearch] = useState('')

  const todayLabel = formatDateLocale(todayLocal(), lang)

  const saveJournalEntry = () => {
    if (!journal.trim()) return
    const entry: JournalEntry = { date: new Date().toISOString(), text: journal }
    const updated = [entry, ...journalEntries]
    setJournalEntries(updated)
    saveJournalEntries(updated)
    setJournal('')
    localStorage.setItem(STORAGE_KEYS.journalDraft, '')
  }

  const deleteJournalEntry = (index: number) => {
    const updated = journalEntries.filter((_, i) => i !== index)
    setJournalEntries(updated)
    saveJournalEntries(updated)
  }

  const filteredEntries = useMemo(
    () => journalEntries.filter(e => e.text.toLowerCase().includes(journalSearch.toLowerCase())),
    [journalEntries, journalSearch]
  )

  return (
    <div className="page narrow">
      <p className="eyebrow">{t.eyebrowJournal}</p>
      <h1>{t.myJournalTitle ?? 'My spiritual journal'}</h1>
      <p className="subtext">{t.myJournalSubtext ?? 'Capture what you are learning, what you are thankful for, and what you want to pray about.'}</p>
      <div className="panel editor-panel">
        <div className="journal-date-header">{todayLabel}</div>
        <label htmlFor="journal">{t.todayEntry}</label>
        <textarea id="journal" value={journal} onChange={e => setJournal(e.target.value)} placeholder={t.journalPlaceholder} rows={8} />
        <button className="primary-button" onClick={saveJournalEntry}>{t.saveEntry} <Check size={15} /></button>
        <small className="muted">{t.notesLocal}</small>
      </div>

      {/* Past entries */}
      <div className="journal-past">
        <h3 className="past-entries-heading">{t.pastEntries}</h3>
        <div className="search-box" style={{ maxWidth: '100%', marginBottom: 14 }}>
          <Search size={18} aria-hidden="true" />
          <input
            value={journalSearch}
            onChange={e => setJournalSearch(e.target.value)}
            placeholder={t.searchEntries}
            aria-label={t.searchEntries}
          />
        </div>
        {filteredEntries.length === 0 && (
          <div className="notice" role="status">
            <NotebookPen size={15} />
            {t.noEntries}
          </div>
        )}
        {filteredEntries.map((entry, i) => (
          <div className="journal-entry-card" key={i}>
            <div className="journal-entry-head">
              <span className="journal-entry-date">{formatDateLocale(new Date(entry.date), lang)}</span>
              <button className="text-button delete-btn" onClick={() => deleteJournalEntry(journalEntries.indexOf(entry))} aria-label={t.deleteEntry}>
                <X size={14} /> {t.deleteEntry}
              </button>
            </div>
            <p className="journal-entry-text">{entry.text}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
