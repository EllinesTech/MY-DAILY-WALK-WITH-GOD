import { useEffect, useRef, useState } from 'react'

type Gender = 'female' | 'male'

// Preferred voice name fragments, tried in order — mirrors AudioPlayer.tsx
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
  return enVoices.find(v => v.lang === 'en-US') ?? enVoices[0] ?? voices[0] ?? null
}

const hasSpeech = typeof window !== 'undefined' && 'speechSynthesis' in window

/**
 * Minimal TTS hook for single-utterance speak/pause/stop.
 *
 * Returns:
 *  - `speaking` — true while the utterance is being read aloud
 *  - `speak(text)` — start speaking; call again while speaking to stop
 *  - `stop()` — cancel and reset
 *
 * Cancels any pending speech on unmount to avoid orphaned utterances.
 */
export function useTTS(gender: Gender = 'female', rate: number = 1) {
  const [speaking, setSpeaking] = useState(false)

  const voicesRef = useRef<SpeechSynthesisVoice[]>([])
  const genderRef = useRef<Gender>(gender)
  const rateRef = useRef<number>(rate)
  const speakingRef = useRef(false)

  // Keep refs in sync
  useEffect(() => { genderRef.current = gender }, [gender])
  useEffect(() => { rateRef.current = rate }, [rate])

  // Load voices — Chrome fires voiceschanged, Firefox/Safari load synchronously
  useEffect(() => {
    if (!hasSpeech) return

    let settled = false
    let pollInterval: ReturnType<typeof setInterval> | null = null
    let timeoutHandle: ReturnType<typeof setTimeout> | null = null

    const settle = (v: SpeechSynthesisVoice[]) => {
      if (settled) return
      settled = true
      if (pollInterval !== null) { clearInterval(pollInterval); pollInterval = null }
      if (timeoutHandle !== null) { clearTimeout(timeoutHandle); timeoutHandle = null }
      voicesRef.current = v
    }

    const load = () => {
      const v = window.speechSynthesis.getVoices()
      if (v.length > 0) settle(v)
    }

    load()
    window.speechSynthesis.addEventListener('voiceschanged', load)
    if (!settled) {
      pollInterval = setInterval(load, 200)
    }
    timeoutHandle = setTimeout(() => {
      if (!settled) {
        settled = true
        if (pollInterval !== null) clearInterval(pollInterval)
      }
    }, 3000)

    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', load)
      if (pollInterval !== null) clearInterval(pollInterval)
      if (timeoutHandle !== null) clearTimeout(timeoutHandle)
    }
  }, [])

  // Cancel speech on unmount
  useEffect(() => {
    return () => {
      if (hasSpeech && speakingRef.current) {
        window.speechSynthesis.cancel()
      }
    }
  }, [])

  const stop = () => {
    if (hasSpeech) window.speechSynthesis.cancel()
    speakingRef.current = false
    setSpeaking(false)
  }

  const speak = (text: string) => {
    if (!hasSpeech) return

    // Toggle off if already speaking
    if (speakingRef.current) {
      stop()
      return
    }

    window.speechSynthesis.cancel()

    const utter = new SpeechSynthesisUtterance(text)
    utter.rate = rateRef.current

    const voices = voicesRef.current
    const picked = voices.length > 0 ? pickVoice(voices, genderRef.current) : null
    if (picked) utter.voice = picked

    utter.onend = () => {
      speakingRef.current = false
      setSpeaking(false)
    }
    utter.onerror = () => {
      speakingRef.current = false
      setSpeaking(false)
    }

    speakingRef.current = true
    setSpeaking(true)
    window.speechSynthesis.speak(utter)
  }

  return { speaking, speak, stop }
}
