import type { DailyDevotion } from './devotionTypes';
import { janDevotions } from './jan';
import { febDevotions } from './feb';
import { marDevotions } from './mar';
import { aprDevotions } from './apr';
import { mayDevotions } from './may';
import { junDevotions } from './jun';
export const allDevotions: DailyDevotion[] = [...janDevotions, ...febDevotions, ...marDevotions, ...aprDevotions, ...mayDevotions, ...junDevotions];
export { janDevotions, febDevotions, marDevotions, aprDevotions, mayDevotions, junDevotions };
