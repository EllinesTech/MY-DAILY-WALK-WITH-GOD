import { beforeEach, describe, it, expect } from 'vitest'
import {
  addPrayerRequest, computePrayerStats, deletePrayerRequest, generateId,
  loadPrayerRequests, markPrayerAnswered, savePrayerRequests, updatePrayerRequest,
} from '../storage'
import type { PrayerRequest } from '../types'

function makeRequest(overrides: Partial<PrayerRequest> = {}): PrayerRequest {
  return {
    id: generateId(),
    title: 'Healing for my mother',
    body: 'Lord, please heal her body and give the doctors wisdom.',
    category: 'Health and Healing',
    dateCreated: '2025-06-01T00:00:00.000Z',
    status: 'PENDING',
    notes: '',
    tags: ['healing', 'family'],
    ...overrides,
  }
}

beforeEach(() => {
  localStorage.clear()
})

describe('prayer request storage', () => {
  it('add/load roundtrip', () => {
    const a = makeRequest()
    const b = makeRequest({ title: 'Guidance for work', category: 'Guidance' })
    addPrayerRequest(a)
    addPrayerRequest(b)
    const loaded = loadPrayerRequests()
    expect(loaded).toHaveLength(2)
    expect(loaded[0]).toEqual(a)
    expect(loaded[1]).toEqual(b)
  })

  it('returns [] when stored value is corrupted JSON', () => {
    localStorage.setItem('daily-walk-prayer-requests', 'not-json')
    expect(loadPrayerRequests()).toEqual([])
  })

  it('update modifies the right record', () => {
    const a = makeRequest()
    const b = makeRequest({ title: 'Provision' })
    addPrayerRequest(a)
    addPrayerRequest(b)
    updatePrayerRequest(a.id, { title: 'Updated title', status: 'ARCHIVED' })
    const loaded = loadPrayerRequests()
    expect(loaded.find(r => r.id === a.id)?.title).toBe('Updated title')
    expect(loaded.find(r => r.id === a.id)?.status).toBe('ARCHIVED')
    expect(loaded.find(r => r.id === b.id)?.title).toBe('Provision')
  })

  it('update cannot change the id', () => {
    const a = makeRequest()
    addPrayerRequest(a)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    updatePrayerRequest(a.id, { id: 'hijack' } as any)
    expect(loadPrayerRequests().every(r => r.id !== 'hijack')).toBe(true)
  })

  it('delete removes the record', () => {
    const a = makeRequest()
    const b = makeRequest({ title: 'Provision' })
    addPrayerRequest(a)
    addPrayerRequest(b)
    deletePrayerRequest(a.id)
    const loaded = loadPrayerRequests()
    expect(loaded).toHaveLength(1)
    expect(loaded[0].id).toBe(b.id)
  })

  it('markPrayerAnswered sets status and dateAnswered', () => {
    const a = makeRequest()
    addPrayerRequest(a)
    markPrayerAnswered(a.id, '2025-06-10T00:00:00.000Z', 'God healed her!')
    const updated = loadPrayerRequests().find(r => r.id === a.id)
    expect(updated?.status).toBe('ANSWERED')
    expect(updated?.dateAnswered).toBe('2025-06-10T00:00:00.000Z')
    expect(updated?.notes).toBe('God healed her!')
  })

  it('markPrayerAnswered without notes preserves existing notes', () => {
    const a = makeRequest({ notes: 'keep me' })
    addPrayerRequest(a)
    markPrayerAnswered(a.id, '2025-06-10T00:00:00.000Z')
    expect(loadPrayerRequests()[0].notes).toBe('keep me')
  })
})

describe('prayer statistics', () => {
  it('answer rate is 40% with 3 pending and 2 answered', () => {
    const requests = [
      makeRequest({ status: 'PENDING' }),
      makeRequest({ status: 'PENDING' }),
      makeRequest({ status: 'PENDING' }),
      makeRequest({ status: 'ANSWERED', dateAnswered: '2025-06-05T00:00:00.000Z' }),
      makeRequest({ status: 'ANSWERED', dateAnswered: '2025-06-06T00:00:00.000Z' }),
    ]
    const stats = computePrayerStats(requests)
    expect(stats.total).toBe(5)
    expect(stats.pending).toBe(3)
    expect(stats.answered).toBe(2)
    expect(stats.answerRate).toBeCloseTo(0.4, 10)
    expect(Math.round(stats.answerRate * 100)).toBe(40)
  })

  it('excludes archived from the answer-rate denominator', () => {
    const requests = [
      makeRequest({ status: 'PENDING' }),
      makeRequest({ status: 'ARCHIVED' }),
      makeRequest({ status: 'ANSWERED', dateAnswered: '2025-06-05T00:00:00.000Z' }),
    ]
    const stats = computePrayerStats(requests)
    expect(stats.answerRate).toBeCloseTo(0.5, 10)
  })

  it('reports the most-used category', () => {
    const requests = [
      makeRequest({ category: 'Guidance' }),
      makeRequest({ category: 'Guidance' }),
      makeRequest({ category: 'Family' }),
    ]
    expect(computePrayerStats(requests).mostUsedCategory).toBe('Guidance')
  })

  it('handles empty data', () => {
    const stats = computePrayerStats([])
    expect(stats.total).toBe(0)
    expect(stats.answerRate).toBe(0)
    expect(stats.mostUsedCategory).toBeNull()
  })
})

describe('storage isolation', () => {
  it('prayer requests do not touch other storage keys', () => {
    savePrayerRequests([
      makeRequest(),
      makeRequest({ title: 'Second', category: 'Family' }),
    ])
    localStorage.setItem('daily-walk-prayers', JSON.stringify([{ text: 'old saved prayer', date: '2025-01-01T00:00:00.000Z' }]))
    localStorage.setItem('daily-walk-quick-saves', JSON.stringify(['Psalm 23']))

    addPrayerRequest(makeRequest({ title: 'Third' }))

    expect(JSON.parse(localStorage.getItem('daily-walk-prayers')!)).toEqual([
      { text: 'old saved prayer', date: '2025-01-01T00:00:00.000Z' },
    ])
    expect(JSON.parse(localStorage.getItem('daily-walk-quick-saves')!)).toEqual(['Psalm 23'])
    expect(loadPrayerRequests()).toHaveLength(3)

    const a = loadPrayerRequests()[0]
    updatePrayerRequest(a.id, { title: 'changed' })
    deletePrayerRequest(a.id)
    markPrayerAnswered(loadPrayerRequests()[0].id, '2025-07-01T00:00:00.000Z')
    expect(JSON.parse(localStorage.getItem('daily-walk-prayers')!)).toEqual([
      { text: 'old saved prayer', date: '2025-01-01T00:00:00.000Z' },
    ])
    expect(loadPrayerRequests()).toHaveLength(2)
    expect(loadPrayerRequests().find(r => r.status === 'ANSWERED')).toBeDefined()
  })

  it('generateId produces unique ids', () => {
    const ids = new Set(Array.from({ length: 200 }, () => generateId()))
    expect(ids.size).toBe(200)
  })
})
