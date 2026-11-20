import type { PrayerTopic } from '../../types/prayer'
import { existingTopics } from './existingTopics'
export { existingTopics } from './existingTopics'
export const allPrayerTopics: PrayerTopic[] = [...existingTopics]
