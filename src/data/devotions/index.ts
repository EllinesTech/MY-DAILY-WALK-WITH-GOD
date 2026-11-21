import type { DailyDevotion } from './devotionTypes';
import { janDevotions } from './jan';
export const allDevotions: DailyDevotion[] = [...janDevotions];
export { janDevotions };
