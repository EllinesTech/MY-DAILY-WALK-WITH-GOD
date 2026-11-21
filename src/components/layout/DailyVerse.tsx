import { useEffect, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { getAllVersesFlat, type FlatVerse } from '../../data/bible'
import { pickDailyIndex, todayKey } from '../../utils/dailyVerse'
import { useTTS } from '../../hooks/useTTS'

type State =
  | { status: 'loading' }
  | { status: 'ok'; verse: FlatVerse }
  | { status: 'error' }

const cacheKey = (key: string) => 'daily-verse:' + key

function VersePlayer({ text }: { text: string }) {
  const { speaking, speak } = useTTS()

  return (
    <button
      className={`verse-speak-btn${speaking ? ' speaking' : ''}`}
      onClick={() => speak(text)}
      aria-label={speaking ? 'Pause verse reading' : 'Listen to this verse'}
      title={speaking ? 'Pause' : 'Listen to this verse'}
    >
      {speaking ? <Pause size={11} /> : <Play size={11} />}
      <span>{speaking ? 'Pause' : 'Listen'}</span>
    </button>
  )
}

export function DailyVerse({ now }: { now?: Date }) {
  const [state, setState] = useState<State>({ status: 'loading' })

  useEffect(() => {
    let cancelled = false
    const fail = (err: unknown) => {
      if (cancelled) return
      console.warn('Daily verse unavailable', err)
      setState({ status: 'error' })
    }

    const resolveVerse = async () => {
      const key = todayKey(now)

      // Cache hit short-circuits the chunk fetch within the session.
      try {
        const cached = sessionStorage.getItem(cacheKey(key))
        if (cached) {
          const pick = JSON.parse(cached) as FlatVerse
          if (!cancelled) setState({ status: 'ok', verse: pick })
          return
        }
      } catch {
        // Storage unavailable (privacy mode) — fall through to the fetch.
      }

      try {
        const flat = await getAllVersesFlat()
        if (flat.length === 0) {
          if (!cancelled) setState({ status: 'error' })
          return
        }
        // pickDailyIndex is deliberately outside any catch: its
        // RangeError must fail loudly, never be swallowed.
        const pick = flat[pickDailyIndex(key, flat.length)]
        try {
          sessionStorage.setItem(cacheKey(key), JSON.stringify(pick))
        } catch {
          // Storage unavailable — the verse still resolves this session.
        }
        if (!cancelled) setState({ status: 'ok', verse: pick })
      } catch (err) {
        fail(err)
      }
    }

    const start = () => { void resolveVerse() }
    const hasIdle = typeof window !== 'undefined' && 'requestIdleCallback' in window
    const idle = hasIdle
      ? (window as any).requestIdleCallback(start, { timeout: 3000 })
      : window.setTimeout(start, 2000)

    return () => {
      cancelled = true
      if (hasIdle) (window as any).cancelIdleCallback(idle)
      else clearTimeout(idle)
    }
  }, [])

  if (state.status !== 'ok') return null
  const { verse } = state
  return (
    <div className="footer-verse-wrap">
      <p className="footer-verse">
        <span className="footer-verse-icon" aria-hidden="true">✦</span>
        <span className="footer-verse-label">Today's Verse · </span>
        <span className="footer-verse-ref" data-testid="daily-verse-ref">{verse.book} {verse.chapter}:{verse.verse}</span>
      </p>
      <p className="footer-verse-text" data-testid="daily-verse-text">{verse.text}</p>
      <VersePlayer text={verse.text} />
    </div>
  )
}
