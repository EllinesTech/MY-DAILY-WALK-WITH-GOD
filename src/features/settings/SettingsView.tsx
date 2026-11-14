import { CalendarDays, CircleHelp, Download, ShieldCheck, Upload } from 'lucide-react'
import { devotion } from '../../content'
import type { Lang } from '../../types'

type FontSize = 'small' | 'medium' | 'large'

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
  const exportData = () => {
    const data: Record<string, string> = {}
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i)!
      if (k.startsWith('daily-walk-')) data[k] = localStorage.getItem(k)!
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    const dateStr = new Date().toISOString().slice(0, 10)
    a.href = url
    a.download = `my-walk-backup-${dateStr}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const importData = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = ev => {
      try {
        const data = JSON.parse(ev.target?.result as string) as Record<string, string>
        const keys = Object.keys(data).filter(k => k.startsWith('daily-walk-'))
        if (keys.length === 0) { alert('No Daily Walk data found in that file.'); return }
        const ok = confirm(`This will restore ${keys.length} data items. Existing data will be overwritten. Continue?`)
        if (!ok) return
        keys.forEach(k => localStorage.setItem(k, data[k]))
        alert('Data restored. Reload the page to see all changes.')
      } catch {
        alert('Could not read that file. Please choose a valid backup JSON.')
      }
    }
    reader.readAsText(file)
    e.target.value = ''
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
          <div><b>{t.exportData}</b><small>Download all your prayers, notes and journal entries as a JSON file.</small></div>
          <button className="secondary-button" onClick={exportData}>
            <Download size={14} /> {t.exportData}
          </button>
        </div>

        {/* Import */}
        <div>
          <div><b>{t.importData}</b><small>Restore a previous backup. Existing data will be overwritten.</small></div>
          <label className="secondary-button import-label">
            <Upload size={14} /> {t.importData}
            <input type="file" accept=".json" style={{ display: 'none' }} onChange={importData} />
          </label>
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
    </div>
  )
}
