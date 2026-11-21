export function formatDateLocale(date: Date, lang: string): string {
  const locale = lang === 'sw' ? 'sw-KE' : 'en-GB'
  return date.toLocaleDateString(locale, { day: '2-digit', month: 'long', year: 'numeric' })
}

/** @deprecated prefer todayLocal() for display; use only when UTC day is explicitly needed */
export function todayUTC(): Date {
  const now = new Date()
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()))
}

export function todayLocal(): Date {
  const now = new Date()
  return new Date(now.getFullYear(), now.getMonth(), now.getDate())
}
