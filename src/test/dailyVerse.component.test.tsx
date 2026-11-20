import { describe, it, expect, vi, beforeAll, afterAll } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import { DailyVerse } from '../components/layout/DailyVerse'
import { getAllVersesFlat } from '../data/bible'
import { pickDailyIndex, todayKey } from '../utils/dailyVerse'

// jsdom does not implement requestIdleCallback, so the 2s setTimeout
// fallback path runs; sessionStorage is mocked to throw so the fetch
// path always executes.
beforeAll(() => {
  vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
    throw new Error('storage blocked')
  })
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
    throw new Error('storage blocked')
  })
})

afterAll(() => {
  vi.restoreAllMocks()
})

describe('DailyVerse component (jsdom, deferred load)', () => {
  it('renders the verse for the given date after the deferred load', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true })
    const now = new Date(2026, 10, 20)
    const { unmount } = render(<DailyVerse now={now} />)

    // Nothing rendered before the 2s fallback fires.
    expect(screen.queryByText(/:/)).toBeNull()

    await vi.advanceTimersByTimeAsync(2500)

    const ref = await screen.findByText(/^[A-Za-z0-9 ]+ \d+:\d+$/)
    const flat = await getAllVersesFlat()
    const expected = flat[pickDailyIndex(todayKey(now), flat.length)]
    expect(ref.textContent).toBe(`${expected.book} ${expected.chapter}:${expected.verse}`)

    const textEl = document.querySelector('.footer-verse-text')
    expect(textEl?.textContent).toBe(expected.text)

    const p = document.querySelector('p.footer-verse')
    expect(p).not.toBeNull()
    expect(p?.getAttribute('title')).toBe(expected.text)

    unmount()
    vi.useRealTimers()
  }, 60_000)

  it('a fresh component with the same now yields the same reference (AC5)', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true })
    const now = new Date(2026, 10, 20)
    const { unmount } = render(<DailyVerse now={now} />)
    await vi.advanceTimersByTimeAsync(2500)
    const first = (await screen.findByText(/^[A-Za-z0-9 ]+ \d+:\d+$/)).textContent
    unmount()
    cleanup()

    render(<DailyVerse now={now} />)
    await vi.advanceTimersByTimeAsync(2500)
    const second = (await screen.findByText(/^[A-Za-z0-9 ]+ \d+:\d+$/)).textContent
    expect(second).toBe(first)

    cleanup()
    vi.useRealTimers()
  }, 60_000)
})
