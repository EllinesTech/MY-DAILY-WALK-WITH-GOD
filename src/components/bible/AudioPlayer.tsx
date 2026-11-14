import { useEffect, useRef, useState } from 'react'
import { Pause, Play, Square } from 'lucide-react'

interface AudioPlayerProps {
  verses: Array<{ verse: number; text: string }>
  bookTitle: string
  onVerseChange?: (verseIndex: number | null) => void
}

type Speed = 0.75 | 1 | 1.25 | 1.5
type Gender = 'female' | 'male'

// Preferred voice name fragments, tried in order
const FEMALE_PREFS = [
  'Google UK English Female',
  'Samantha',
  'Karen',
  'Moira',
  'Fiona',
  'Zira',
  'Natural',
  'Neural',
  'Google',
]
const MALE_PREFS = [
  'Google UK English Male',
  'Daniel',
  'Alex',
  'David',
]

function pickVoice(voices: SpeechSynthesisVoice[], gender: Gender): SpeechSynthesisVoice | null {
  const enVoices = voices.filter(v => v.lang.startsWith('en'))
  const prefs = gender === 'female' ? FEMALE_PREFS : MALE_PREFS

  for (const pref of prefs) {
    const match = enVoices.find(v => v.name.includes(pref))
    if (match) return match
  }

  // Fallback: any en-US, then any English, then first available
  return (
    enVoices.find(v => v.lang === 'en-US') ??
    enVoices[0] ??
    voices[0] ??
    null
  )
}

// Quick guard — SSR or unusual browser environments may not have speechSynthesis
const hasSpeech = typeof window !== 'undefined' && 'speechSynthesis' in window

export function AudioPlayer({ verses, bookTitle: _bookTitle, onVerseChange }: AudioPlayerProps) {
  const [playing, setPlaying] = useState(false)
  const [currentVerseIndex, setCurrentVerseIndex] = useState<number | null>(null)
  const [speed, setSpeed] = useState<Speed>(1)
  const [gender, setGender] = useState<Gender>('female')
  // voices state is only used for rendering; callbacks read voicesRef
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([])

  // Refs mirror state so callbacks always see the latest values without stale closures
  const playingRef = useRef(false)
  const currentIndexRef = useRef<number | null>(null)
  const speedRef = useRef<Speed>(1)
  const genderRef = useRef<Gender>('female')
  // voicesRef is the key fix: speakVerse reads from here, never from the voices state closure
  const voicesRef = useRef<SpeechSynthesisVoice[]>([])
  // cancelledRef prevents the onend callback from advancing after a stop/pause
  const cancelledRef = useRef(false)

  // Load voices — getVoices() is empty on first call in Chrome; use onvoiceschanged
  useEffect(() => {
    if (!hasSpeech) return
    const load = () => {
      const v = window.speechSynthesis.getVoices()
      if (v.length > 0) {
        voicesRef.current = v   // always update ref immediately
        setVoices(v)            // also update state so gender pickers re-render if needed
        console.log('[AudioPlayer] Voices loaded:', v.length, 'voices. English voices:',
          v.filter(x => x.lang.startsWith('en')).map(x => `${x.name} (${x.lang})`))
      }
    }
    load()
    window.speechSynthesis.addEventListener('voiceschanged', load)
    return () => window.speechSynthesis.removeEventListener('voiceschanged', load)
  }, [])

  // Keep speed/gender refs in sync with state
  useEffect(() => { speedRef.current = speed }, [speed])
  useEffect(() => { genderRef.current = gender }, [gender])

  /**
   * Cancel any ongoing speech immediately. Marks cancelledRef so the onend
   * callbacks will not advance to the next verse.
   */
  const cancelSpeech = () => {
    cancelledRef.current = true
    if (hasSpeech) window.speechSynthesis.cancel()
  }

  /**
   * Speak a single verse text and call onEnd when it finishes.
   * Reads voice list from voicesRef (not the voices state closure) so the
   * callback chain always sees the most recent loaded voices even after re-renders.
   *
   * Smoke-test from browser console:
   *   window.speechSynthesis.speak(new SpeechSynthesisUtterance('Hello, this is a test'))
   */
  const speakVerse = (text: string, onEnd: () => void) => {
    if (!hasSpeech) {
      console.warn('[AudioPlayer] speechSynthesis not available in this environment')
      onEnd()
      return
    }

    const utter = new SpeechSynthesisUtterance(text)
    utter.rate = speedRef.current

    // Read from ref — never from the state closure — so we always get the latest voices
    const currentVoices = voicesRef.current
    const picked = currentVoices.length > 0 ? pickVoice(currentVoices, genderRef.current) : null

    console.log('[AudioPlayer] Speaking verse, length:', text.length,
      'voice:', picked ? `${picked.name} (${picked.lang})` : 'browser default',
      'rate:', utter.rate,
      'gender:', genderRef.current,
      'voices loaded:', currentVoices.length)

    if (picked) {
      utter.voice = picked
    }
    // When picked is null (voices not yet loaded) we intentionally leave utter.voice
    // at its default (null) — the browser will use its built-in default voice.

    utter.onend = () => {
      console.log('[AudioPlayer] Verse finished, advancing')
      onEnd()
    }
    utter.onerror = (e) => {
      console.error('[AudioPlayer] SpeechSynthesisUtterance error:', e.error, e)
      // On error, still advance so playback doesn't get stuck
      onEnd()
    }

    window.speechSynthesis.speak(utter)
  }

  /**
   * Begin sequential playback from startIndex.
   * Must be called synchronously from a click handler to satisfy the
   * browser's user-gesture requirement for speechSynthesis.
   *
   * IMPORTANT: playNext is defined as a local closure here, NOT as a component
   * function. This means React re-renders triggered by setCurrentVerseIndex /
   * setPlaying do NOT replace the playNext that is wired up in the utter.onend
   * chain — the chain continues uninterrupted through component re-renders.
   * Voice selection uses voicesRef (not the voices state) for the same reason.
   */
  const playFromIndex = (startIndex: number) => {
    if (verses.length === 0) {
      console.warn('[AudioPlayer] playFromIndex called with empty verses array')
      return
    }
    if (!hasSpeech) {
      console.warn('[AudioPlayer] speechSynthesis not available')
      return
    }

    console.log('[AudioPlayer] Starting playback from verse index', startIndex,
      'total verses:', verses.length)

    cancelledRef.current = false
    playingRef.current = true
    setPlaying(true)

    // Local recursive closure — survives component re-renders without being replaced
    const playNext = (index: number) => {
      if (cancelledRef.current || index >= verses.length) {
        playingRef.current = false
        setPlaying(false)
        currentIndexRef.current = null
        setCurrentVerseIndex(null)
        onVerseChange?.(null)
        console.log('[AudioPlayer] Playback complete or cancelled at index', index)
        return
      }
      currentIndexRef.current = index
      setCurrentVerseIndex(index)
      onVerseChange?.(index)
      console.log('[AudioPlayer] Playing verse index', index, ':', verses[index])
      speakVerse(verses[index].text, () => {
        if (!cancelledRef.current) {
          playNext(index + 1)
        }
      })
    }

    playNext(startIndex)
  }

  // ── Button handlers ──────────────────────────────────────────────────────

  const handlePlayPause = () => {
    if (playing) {
      // Pause: stop speech but remember the current verse position
      cancelSpeech()
      playingRef.current = false
      setPlaying(false)
      // Don't clear currentVerseIndex so Resume knows where to restart
    } else {
      // Start from the beginning or resume from the paused verse
      const startFrom = currentVerseIndex ?? 0
      console.log('[AudioPlayer] Play pressed, starting from verse index', startFrom,
        'verses available:', verses.length,
        'speechSynthesis available:', hasSpeech)
      // Cancel any lingering speech first (synchronous, same gesture)
      if (hasSpeech) window.speechSynthesis.cancel()
      playFromIndex(startFrom)
    }
  }

  const handleStop = () => {
    cancelSpeech()
    playingRef.current = false
    setPlaying(false)
    currentIndexRef.current = null
    setCurrentVerseIndex(null)
    onVerseChange?.(null)
  }

  const handleSpeedChange = (s: Speed) => {
    setSpeed(s)
    speedRef.current = s
    if (playing) {
      // Restart from current verse at new speed — must stay synchronous (same gesture)
      const resumeFrom = currentIndexRef.current ?? 0
      if (hasSpeech) window.speechSynthesis.cancel()
      cancelledRef.current = false
      playFromIndex(resumeFrom)
    }
  }

  const handleGenderChange = (g: Gender) => {
    setGender(g)
    genderRef.current = g
    if (playing) {
      // Restart from current verse with new voice — must stay synchronous (same gesture)
      const resumeFrom = currentIndexRef.current ?? 0
      if (hasSpeech) window.speechSynthesis.cancel()
      cancelledRef.current = false
      playFromIndex(resumeFrom)
    }
  }

  // ── Render ───────────────────────────────────────────────────────────────

  const speeds: Speed[] = [0.75, 1, 1.25, 1.5]

  const verseCounter =
    playing && currentVerseIndex !== null
      ? `Verse ${currentVerseIndex + 1} of ${verses.length}`
      : currentVerseIndex !== null
      ? `Paused — Verse ${currentVerseIndex + 1}`
      : 'Ready'

  return (
    <div className="audio-player-bar">
      <button
        className="ap-play-btn"
        onClick={handlePlayPause}
        disabled={verses.length === 0}
        title={playing ? 'Pause' : 'Play'}
      >
        {playing ? <Pause size={14} /> : <Play size={14} />}
        {playing ? 'Pause' : 'Play'}
      </button>

      <button
        className="audio-btn"
        onClick={handleStop}
        disabled={!playing && currentVerseIndex === null}
        title="Stop"
      >
        <Square size={12} /> Stop
      </button>

      <div className="ap-divider" />

      <button
        className={`audio-btn${gender === 'female' ? ' active' : ''}`}
        onClick={() => handleGenderChange('female')}
        title="Female voice"
      >
        ♀ Female
      </button>
      <button
        className={`audio-btn${gender === 'male' ? ' active' : ''}`}
        onClick={() => handleGenderChange('male')}
        title="Male voice"
      >
        ♂ Male
      </button>

      <div className="ap-divider" />

      {speeds.map(s => (
        <button
          key={s}
          className={`audio-btn${speed === s ? ' active' : ''}`}
          onClick={() => handleSpeedChange(s)}
        >
          {s}×
        </button>
      ))}

      <span className="ap-verse-counter">
        {voices.length === 0 ? 'Loading voices…' : verseCounter}
      </span>
    </div>
  )
}
