import { useEffect } from 'react'
import wordmarkSrc from '../../assets/logo-wordmark.png'

interface Props {
  onDone: () => void
  t: Record<string, string>
}

export function Splash({ onDone, t }: Props) {
  useEffect(() => {
    const t = setTimeout(onDone, 2600)
    return () => clearTimeout(t)
  }, [onDone])

  return (
    <div className="splash">
      <div className="splash-inner">
        <img src={wordmarkSrc} alt="My Daily Walk With God" className="splash-wordmark" />
        <p className="splash-tagline">{t.splashTagline ?? 'Read His Word. Pray Without Ceasing. Grow Every Day.'}</p>
      </div>
    </div>
  )
}
