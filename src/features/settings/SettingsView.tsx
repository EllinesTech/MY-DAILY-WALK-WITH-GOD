import { useRef, useState } from 'react'
import { CircleHelp, Download, ShieldCheck, Upload } from 'lucide-react'
import { collectBackupData, applyBackupData, isAppStorageKey } from '../../storage'
import type { Lang } from '../../types'
import { Toast } from '../../components/ui/Toast'

type FontSize = 'small' | 'medium' | 'large'
type ImportState = 'idle' | 'pending' | 'done' | 'error'

interface Props {
  t: Record<string, string>
  dark: boolean
  setDark: (d: boolean) => void
  lang: Lang
  changeLang: (l: Lang) => void
  fontSize: FontSize
  changeFontSize: (size: FontSize) => void
}

export function SettingsView({ t, dark, setDark, lang, changeLang, fontSize, changeFontSize }: Props) {
  const [importState, setImportState] = useState<ImportState>('idle')
  const [pendingData, setPendingData] = useState<Record<string, unknown> | null>(null)
  const [pendingKeyCount, setPendingKeyCount] = useState(0)
  const [toastMessage, setToastMessage] = useState<string | null>(null)
  const [privacyOpen, setPrivacyOpen] = useState(false)
  const [helpOpen, setHelpOpen] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const exportData = () => {
    // Every persisted app key (canonical STORAGE_KEYS + dynamic note/highlight/
    // prayer-bookmark keys) is captured; foreign/cache keys are left behind.
    const data = collectBackupData()
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    const dateStr = new Date().toISOString().slice(0, 10)
    a.href = url
    a.download = `ellines-bible-backup-${dateStr}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = ev => {
      try {
        const data = JSON.parse(ev.target?.result as string) as Record<string, unknown>
        if (!data || typeof data !== 'object' || Array.isArray(data)) {
          setToastMessage(t.badFile ?? 'Could not read that file. Please choose a valid backup JSON.')
          return
        }
        const keys = Object.keys(data).filter(isAppStorageKey)
        if (keys.length === 0) {
          setToastMessage(t.noDataFile ?? 'No Daily Walk data found in that file.')
          return
        }
        setPendingData(data)
        setPendingKeyCount(keys.length)
        setImportState('pending')
      } catch {
        setToastMessage(t.badFile ?? 'Could not read that file. Please choose a valid backup JSON.')
      }
    }
    reader.readAsText(file)
    // Reset input so the same file can be re-selected if needed
    e.target.value = ''
  }

  const confirmImport = () => {
    if (!pendingData) return
    applyBackupData(pendingData)
    setPendingData(null)
    setImportState('done')
    setToastMessage(t.importSuccess ?? 'Data restored. Reload the page to see all changes.')
  }

  const cancelImport = () => {
    setPendingData(null)
    setImportState('idle')
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  return (
    <div className="page narrow">
      <p className="eyebrow">{t.eyebrowSettings}</p>
      <h1>{t.settings}</h1>
      <div className="panel settings-list">

        {/* Appearance */}
        <div>
          <div><b>{t.appearance}</b><small>{t.appearanceDesc}</small></div>
          <button className="secondary-button" onClick={() => setDark(!dark)}>
            {dark ? t.darkMode : t.lightMode}
          </button>
        </div>

        {/* Language */}
        <div>
          <div><b>{t.language}</b><small>{t.languageDesc}</small></div>
          <div className="toggle-group">
            <button className={`toggle-btn ${lang === 'en' ? 'active' : ''}`} onClick={() => changeLang('en')}>English</button>
            <button className={`toggle-btn ${lang === 'sw' ? 'active' : ''}`} onClick={() => changeLang('sw')}>Kiswahili</button>
          </div>
        </div>

        {/* Font size */}
        <div>
          <div><b>{t.fontSize}</b><small>{t.fontSizeDesc}</small></div>
          <div className="toggle-group">
            <button className={`toggle-btn ${fontSize === 'small' ? 'active' : ''}`} onClick={() => changeFontSize('small')}>{t.fontSizeSmall}</button>
            <button className={`toggle-btn ${fontSize === 'medium' ? 'active' : ''}`} onClick={() => changeFontSize('medium')}>{t.fontSizeMedium}</button>
            <button className={`toggle-btn ${fontSize === 'large' ? 'active' : ''}`} onClick={() => changeFontSize('large')}>{t.fontSizeLarge}</button>
          </div>
        </div>

        {/* Export */}
        <div>
          <div><b>{t.exportData}</b><small>{t.exportDesc ?? 'Download all your prayers, notes and journal entries as a JSON file.'}</small></div>
          <button className="secondary-button" onClick={exportData}>
            <Download size={14} /> {t.exportData}
          </button>
        </div>

        {/* Import */}
        <div>
          <div><b>{t.importData}</b><small>{t.importDesc ?? 'Restore a previous backup. Existing data will be overwritten.'}</small></div>
          {importState === 'idle' || importState === 'done' ? (
            <label className="secondary-button import-label">
              <Upload size={14} /> {t.importData}
              <input
                ref={fileInputRef}
                type="file"
                accept=".json"
                style={{ display: 'none' }}
                onChange={handleFileChange}
              />
            </label>
          ) : importState === 'pending' ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <p style={{ fontSize: '0.9rem', margin: 0 }}>
                {(t.importConfirmMsg ?? 'This will restore {n} data items. Existing data will be overwritten.').replace('{n}', String(pendingKeyCount))}
              </p>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button className="primary-button" onClick={confirmImport}>
                  {t.importConfirmBtn ?? 'Confirm restore'}
                </button>
                <button className="secondary-button" onClick={cancelImport}>
                  {t.importCancel ?? 'Cancel'}
                </button>
              </div>
            </div>
          ) : null}
        </div>

        {/* Privacy */}
        <div>
          <div><b>{t.privacy}</b><small>{t.privacyDesc}</small></div>
          <button className="secondary-button" onClick={() => setPrivacyOpen(true)}>
            <ShieldCheck size={14} /> {t.privacy}
          </button>
        </div>

        {/* Help */}
        <div>
          <div><b>{t.helpAndGuidance}</b><small>{t.helpAndGuidanceDesc}</small></div>
          <button className="secondary-button" onClick={() => setHelpOpen(true)}>
            <CircleHelp size={14} /> {t.helpAndGuidance}
          </button>
        </div>
      </div>

      {/* Privacy modal */}
      {privacyOpen && (
        <div className="modal-overlay" role="dialog" aria-modal="true" aria-label={t.privacy}>
          <div className="modal-panel">
            <div className="modal-header">
              <b>{t.privacy}</b>
              <button className="icon-button" onClick={() => setPrivacyOpen(false)} aria-label={t.dialogClose ?? 'Close'}>✕</button>
            </div>
            <p>{t.privacyBodyLocal}</p>
            <p>{t.privacyBodyServer}</p>
            <p>{t.privacyBodyExport}</p>
            <button className="primary-button" onClick={() => setPrivacyOpen(false)}>{t.dialogClose ?? 'Close'}</button>
          </div>
        </div>
      )}

      {/* Help modal */}
      {helpOpen && (
        <div className="modal-overlay" role="dialog" aria-modal="true" aria-label={t.helpAndGuidance}>
          <div className="modal-panel">
            <div className="modal-header">
              <b>{t.helpAndGuidance}</b>
              <button className="icon-button" onClick={() => setHelpOpen(false)} aria-label={t.dialogClose ?? 'Close'}>✕</button>
            </div>
            <p><b>{t.holyBible ?? 'Holy Bible'}:</b> {t.helpHowToBible}</p>
            <p><b>{t.dailyDevotion ?? 'Daily devotion'}:</b> {t.helpHowToDevotion}</p>
            <p><b>{t.readingPlans ?? 'Reading plans'}:</b> {t.helpHowToPlans}</p>
            <p><b>{t.prayerCentre ?? 'Prayer centre'}:</b> {t.helpHowToPrayers}</p>
            <p><b>{t.bibleAcademy ?? 'Bible Academy'}:</b> {t.helpHowToAcademy}</p>
            <button className="primary-button" onClick={() => setHelpOpen(false)}>{t.dialogClose ?? 'Close'}</button>
          </div>
        </div>
      )}
      <Toast message={toastMessage} onDismiss={() => setToastMessage(null)} />
    </div>
  )
}
