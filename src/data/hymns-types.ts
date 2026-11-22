export type HymnCategory =
  | 'Classic Hymns'
  | 'Praise & Worship'
  | 'Christmas'
  | 'Easter & Resurrection'
  | 'Prayer'
  | 'Comfort & Hope'
  | 'Doxology & Benediction'

export interface Hymn {
  id: string
  title: string
  author: string
  year: number
  category: HymnCategory
  tags: string[]
  verses: { label: string; lines: string[] }[]
  scripture?: string
  note?: string
}
