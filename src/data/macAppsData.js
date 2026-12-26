import stayAwake from '../pictures/apps/stay_awake.png';
import stayAwake2 from '../pictures/apps/stay_awake.webp';
import stayAwakeDark from '../pictures/apps/stay_awake_dark.png';
import stayAwakeDark2 from '../pictures/apps/stay_awake_dark.webp';
import origram from '../pictures/apps/origram.png';
import origram2 from '../pictures/apps/origram.webp';
import origramDark from '../pictures/apps/origram_dark.png';
import origramDark2 from '../pictures/apps/origram_dark.webp';

const macAppsData = [
  {
    webp: stayAwake2,
    png: stayAwake,
    darkWebp: stayAwakeDark2,
    darkPng: stayAwakeDark,
    name: 'Stay Awake',
    info: 'Keeps your Mac awake, even with the lid closed.',
    installLink:
      'https://github.com/milsinery/stay-awake/releases/latest/download/StayAwake.dmg',
    infoLink: '/apps/stay-awake',
    comments: [],
    isNewLabel: true,
    comingSoon: false,
  },
  {
    webp: origram2,
    png: origram,
    darkWebp: origramDark2,
    darkPng: origramDark,
    name: 'Origram',
    info: 'Telegram client for macOS.',
    comments: [],
    isNewLabel: false,
    comingSoon: true,
  },
];

export default macAppsData;
