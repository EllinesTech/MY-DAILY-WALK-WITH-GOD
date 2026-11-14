import { Heart, Music2, ShieldCheck } from 'lucide-react'
import { sampleHymns } from '../../content'

interface Props {
  t: Record<string, string>
  saved: string[]
  toggleSaved: (item: string) => void
}

export function HymnsView({ t, saved, toggleSaved }: Props) {
  return (
    <div className="page">
      <p className="eyebrow">WORSHIP & PRAISE</p>
      <h1>{t.hymnsAndWorship}</h1>
      <p className="subtext">Songs that turn our hearts towards God.</p>
      <div className="list-panel">
        {sampleHymns.map(h => (
          <div className="content-row" key={h.title}>
            <div className="quick-icon amber"><Music2 size={19} /></div>
            <div className="row-main"><b>{h.title}</b><small>{h.author} · {h.note}</small></div>
            <button className="icon-button" onClick={() => toggleSaved(h.title)} aria-label="Save hymn">
              <Heart size={18} fill={saved.includes(h.title) ? 'currentColor' : 'none'} />
            </button>
          </div>
        ))}
      </div>
      <p className="notice"><ShieldCheck size={16} /> Audio and complete hymn texts will be added only where public-domain status or permission is verified.</p>
    </div>
  )
}
