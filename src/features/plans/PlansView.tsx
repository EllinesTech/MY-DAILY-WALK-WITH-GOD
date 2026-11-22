import { CalendarDays, Clock3, ListChecks } from 'lucide-react'

interface Props {
  t: Record<string, string>
}

export function PlansView({ t }: Props) {
  return (
    <div className="page">
      <p className="eyebrow">{t.eyebrowPlans}</p>
      <h1>Reading plans</h1>
      <div className="feature-grid">
        <div className="panel"><CalendarDays /><h3>Start with Jesus</h3><p>A 7-day introduction to the life and teachings of Jesus.</p><span className="tag coming-soon">Coming soon</span></div>
        <div className="panel"><Clock3 /><h3>21 days of prayer</h3><p>Build a steady habit of honest, Scripture-shaped prayer.</p><span className="tag coming-soon">Coming soon</span></div>
        <div className="panel"><ListChecks /><h3>Read the Bible in a year</h3><p>A balanced Old and New Testament reading journey.</p><span className="tag coming-soon">Coming soon</span></div>
      </div>
    </div>
  )
}
