import type { DailyDevotion } from './devotionTypes';
import { janDevotions } from './jan';
import { febDevotions } from './feb';
export const allDevotions: DailyDevotion[] = [...janDevotions, ...febDevotions];
export { janDevotions, febDevotions };
