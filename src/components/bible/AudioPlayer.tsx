import { useEffect, useRef, useState } from 'react'
import { Pause, Play, Square } from 'lucide-react'

declare const responsiveVoice: {
  speak: (text: string, voice: string, options: { rate: number; onstart?: () => void; onend?: () => void }) => void
  cancel: () => void
}

interface AudioPlayerProps {
  verses: Array<{ verse: number; text: string }>
  bookTitle: string
  onVerseChange?: (verseIndex: number | null) => void
}

type Speed = 0.75 | 1 | 1.25 | 1.5
type Gender = 'female' | 'male'

const FEMALE_PREFS = [
  'Google UK English Female',
  'Samantha',
  'Zira',
  'Karen',
  'Moira',
  'Fiona',
  'Google',
  'Natural',
  'Neural',
]
const MALE_PREFS = ['Google UK English Male', 'Daniel', 'Alex']
const MALE_LAST_RESORT = 'David'

function pickVoice(voices: SpeechSynthesisVoice[], gender: Gender): SpeechSynthesisVoice | null {
  const enVoices = voices.filter(v => v.lang.startsWith('en'))
  const prefs = gender === 'female' ? FEMALE_PREFS : MALE_PREFS

  for (const pref of prefs) {
    const match = enVoices.find(v => v.name.includes(pref))
    if (match) return match
  }

  if (gender === 'male') {
    const david = enVoices.find(v => v.name.includes(MALE_LAST_RESORT))
    if (david) return david
  }

  // Fallbacks
  const enUS = voices.find(v => v.lang === 'en-US')
  if (enUS) return enUS
  const enAny = voices.find(v => v.lang.startsWith('en'))
  if (enAny) return enAny
  return voices[0] ?? null
}

export function AudioPlayer({ verses, bookTitle: _bookTitle, onVerseChange }: AudioPlayerProps) {
  const [playing, setPlaying] = useState(false)
  const [currentVerseIndex, setCurrentVerseIndex] = useState<number | null>(null)
  const [speed, setSpeed] = useState<Speed>(1)
  const [gender, setGender] = useState<Gender>('female')
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([])
  const [rvReady, setRvReady] = useState(false)

  const playingRef = useRef(false)
  const currentIndexRef = useRef<number | null>(null)
  const speedRef = useRef<Speed>(1)
  const genderRef = useRef<Gender>('female')
  const cancelledRef = useRef(false)

  // Load voices
  useEffect(() => {
    const load = () => {
      const v = window.speechSynthesis.getVoices()
      if (v.length) setVoices(v)
    }
    load()
    window.speechSynthesis.addEventListener('voiceschanged', load)
    return () => window.speechSynthesis.removeEventListener('voiceschanged', load)
  }, [])

  // Load ResponsiveVoice script when online
  useEffect(() => {
    if (!navigator.onLine) return
    if (typeof window !== 'undefined' && (window as unknown as Record<string, unknown>)['responsiveVoice']) {
      setRvReady(true)
      return
    }
    const s = document.createElement('script')
    s.src = 'https://code.responsivevoice.org/responsivevoice.js?key=FREE'
    s.onload = () => {
      if (typeof (window as unknown as Record<string, unknown>)['responsiveVoice'] !== 'undefined') {
        setRvReady(true)
      }
    }
    document.head.appendChild(s)
  }, [])

  // Keep refs in sync
  useEffect(() => { speedRef.current = speed }, [speed])
  useEffect(() => { genderRef.current = gender }, [gender])

  const cancelSpeech = () => {
    cancelledRef.current = true
    if (rvReady && navigator.onLine) {
      try { responsiveVoice.cancel() } catch { /* ignore */ }
    }
    window.speechSynthesis.cancel()
  }

  const speakVerse = (text: string, onEnd: () => void) => {
    const rate = speedRef.current
    const g = genderRef.current

    if (rvReady && navigator.onLine) {
      const rvVoice = g === 'female' ? 'UK English Female' : 'UK English Male'
      responsiveVoice.speak(text, rvVoice, { rate, onend: onEnd })
    } else {
      const utter = new SpeechSynthesisUtterance(text)
      utter.rate = rate
      const voice = pickVoice(voices, g)
      if (voice) utter.voice = voice
      utter.onend = onEnd
      window.speechSynthesis.speak(utter)
    }
  }

  const playFromIndex = (startIndex: number) => {
    if (verses.length === 0) return
    cancelledRef.current = false
    playingRef.current = true
    setPlaying(true)

    const playNext = (index: number) => {
      if (cancelledRef.current || index >= verses.length) {
        playingRef.current = false
        setPlaying(false)
        currentIndexRef.current = null
        setCurrentVerseIndex(null)
        onVerseChange?.(null)
        return
      }
      currentIndexRef.current = index
      setCurrentVerseIndex(index)
      onVerseChange?.(index)
      speakVerse(verses[index].text, () => {
        if (!cancelledRef.current) {
          playNext(index + 1)
        }
      })
    }

    playNext(startIndex)
  }

  const handlePlayPause = () => {
    if (playing) {
      // Pause: cancel current speech, keep verse position
      cancelledRef.current = true
      if (rvReady && navigator.onLine) {
        try { responsiveVoice.cancel() } catch { /* ignore */ }
      }
      window.speechSynthesis.cancel()
      playingRef.current = false
      setPlaying(false)
    } else {
      // Resume or start from beginning
      const startFrom = currentVerseIndex ?? 0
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
      const resumeFrom = currentIndexRef.current ?? 0
      cancelSpeech()
      cancelledRef.current = false
      // small delay to let cancel complete
      setTimeout(() => playFromIndex(resumeFrom), 80)
    }
  }

  const handleGenderChange = (g: Gender) => {
    setGender(g)
    genderRef.current = g
    if (playing) {
      const resumeFrom = currentIndexRef.current ?? 0
      cancelSpeech()
      cancelledRef.current = false
      setTimeout(() => playFromIndex(resumeFrom), 80)
    }
  }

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

      <span className="ap-verse-counter">{verseCounter}</span>
    </div>
  )
}
