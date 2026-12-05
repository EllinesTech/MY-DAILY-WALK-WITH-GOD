import type { DailyDevotion } from './devotionTypes';
import { janDevotions } from './jan';
import { febDevotions } from './feb';
import { marDevotions } from './mar';
export const allDevotions: DailyDevotion[] = [...janDevotions, ...febDevotions, ...marDevotions];
export { janDevotions, febDevotions, marDevotions };
