// Re-export types
export type { Hymn, HymnCategory } from './hymns-types'

// Generated hymns from public-domain SDA Hymnal dataset (80 hymns)
import { hymns as generatedHymns } from './hymns-generated'

// Merge: generated set is authoritative; re-export as named export
export const hymns = generatedHymns
