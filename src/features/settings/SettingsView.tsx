import { useRef, useState } from 'react'
import { CalendarDays, CircleHelp, Download, ShieldCheck, Upload } from 'lucide-react'
import { devotion } from '../../content'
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
        <div><div><b>{t.privacy}</b><small>{t.privacyDesc}</small></div><ShieldCheck /></div>

        {/* Annual editions */}
        <div>
          <div>
            <b>{t.annualEditions}</b>
            <small>{devotion.editionLabel} · {devotion.edition}</small>
            <small style={{ marginTop: 4 }}>{t.annualEditionsDesc}</small>
          </div>
          <CalendarDays />
        </div>

        {/* Help */}
        <div><div><b>{t.helpAndGuidance}</b><small>{t.helpAndGuidanceDesc}</small></div><CircleHelp /></div>
      </div>
      <Toast message={toastMessage} onDismiss={() => setToastMessage(null)} />
    </div>
  )
}
