import allowPng from '../pictures/apps/stay-awake-screens/01-allow-sleep.png';
import allowWebp from '../pictures/apps/stay-awake-screens/01-allow-sleep.webp';
import stayPng from '../pictures/apps/stay-awake-screens/02-stay-awake.png';
import stayWebp from '../pictures/apps/stay-awake-screens/02-stay-awake.webp';
import byRulePng from '../pictures/apps/stay-awake-screens/03-by-rule.png';
import byRuleWebp from '../pictures/apps/stay-awake-screens/03-by-rule.webp';

// Stay Awake menu screenshots from Vladimir (16 Dec 2026), in his order.
const stayAwakeScreenshots = [
  { webp: allowWebp, src: allowPng, alt: 'Stay Awake menu: Allow Sleep checked' },
  { webp: stayWebp, src: stayPng, alt: 'Stay Awake menu: Stay Awake checked' },
  { webp: byRuleWebp, src: byRulePng, alt: 'Stay Awake menu: By Rule expanded with weekday and option switches' },
];

export default stayAwakeScreenshots;
