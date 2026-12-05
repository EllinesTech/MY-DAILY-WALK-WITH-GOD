import type { DailyDevotion } from './devotionTypes';
import { janDevotions } from './jan';
import { febDevotions } from './feb';
import { marDevotions } from './mar';
import { aprDevotions } from './apr';
import { mayDevotions } from './may';
import { junDevotions } from './jun';
import { julDevotions } from './jul';
import { augDevotions } from './aug';
import { sepDevotions } from './sep';
import { octDevotions } from './oct';
import { novDevotions } from './nov';
import { decDevotions } from './dec';
export const allDevotions: DailyDevotion[] = [...janDevotions, ...febDevotions, ...marDevotions, ...aprDevotions, ...mayDevotions, ...junDevotions, ...julDevotions, ...augDevotions, ...sepDevotions, ...octDevotions, ...novDevotions, ...decDevotions];
export { janDevotions, febDevotions, marDevotions, aprDevotions, mayDevotions, junDevotions, julDevotions, augDevotions, sepDevotions, octDevotions, novDevotions, decDevotions };

