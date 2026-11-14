interface Props {
  t: Record<string, string>
}

export function AcademyView({ t }: Props) {
  return (
    <div className="page">
      <p className="eyebrow">{t.eyebrowAcademy}</p>
      <h1>Bible Academy</h1>
      <p className="subtext">Clear lessons for building a strong foundation in the Christian faith.</p>
      <div className="feature-grid">
        {['Who is Jesus?', 'Understanding salvation', 'How to pray', 'Learning to read the Bible', 'The Holy Spirit', 'Living out your faith'].map((x, i) => (
          <div className="panel lesson-card" key={x}>
            <span className="lesson-num">0{i + 1}</span>
            <h3>{x}</h3>
            <p>Simple-English guided learning with Bible references, reflection and review questions.</p>
            <span className="tag">{t.courseOutlinePlanned}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
