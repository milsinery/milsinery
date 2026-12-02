import { CSSProperties } from 'react';
import Helmet from 'react-helmet';
import pulseScreenshots from '../../../data/pulseScreenshots';
import watch from '../../../pictures/apps/pulse-watch/watch-tasks-default.png';
import watchWebp from '../../../pictures/apps/pulse-watch/watch-tasks-default.webp';
import './index.css';

const INSTALL_LINK =
  'https://apps.apple.com/us/app/pulse-tasks-notes/id6754890551';

// Video script, one phrase per card, in order. Edit text here.
// The last card gets the App Store link after its text.
// `watch: true` pins the Apple Watch screenshot to that card's corner.
const PHRASES: Array<{ text: string; watch?: boolean }> = [
  { text: 'Hey! Pulse just got a new update - and now it\'s a full app on Apple Watch.' },
  { text: 'So what\'s the point of Pulse, compared to other task managers?' },
  { text: 'It\'s in the design: it is deliberately simple.' },
  { text: 'On the other hand, it is built to work with AI assistants. Just give your assistant a link to Pulse and say: "Figure it out."' },
  { text: 'Sure, you can keep those same tasks in a chat with an AI now. But here\'s the catch.' },
  { text: 'In a chat, tasks get lost. A list stays right in front of you. Pulse keeps a familiar, clear interface.' },
  { text: 'And let your AI assistant handle all the hard part.' },
  { text: 'For example, my ChatGPT sets me tasks for recurring events: paying bills and classes, puts together shopping lists, and so on.' },
  { text: 'In notes, it keeps my thoughts, or anything I want to keep in front of me.' },
  { text: 'It also looks at completed tasks. For the last three months, it pointed out where I could save money.' },
  { text: 'In the end, the AI does all the work, and I just have a simple, handy list - no bloated features.' },
  { text: 'Seriously, all those endless features in other apps: folders, tags, attachments, sorts, and the rest of that junk.' },
  { text: 'All of that was needed when organizing tasks was on the person. Now it just isn\'t.' },
  { text: 'Now there\'s Pulse, where you can do what you need in a couple of seconds: free, with no internet and no tokens.' },
  { text: 'Pulse needs no sign-up, weighs just 10 MB, and works on all Apple devices - even Apple Watch and Vision Pro.', watch: true },
  { text: 'It collects no data, and sync goes through your iCloud.' },
  { text: 'And the main thing: every feature in Pulse is free, while other apps hide even the basics behind a Pro subscription.' },
  { text: 'Download Pulse right now on iPhone, iPad, Mac, and Apple Watch.' },
];

// Stable pseudo-random in [0, 1) for an index and a seed, so the layout is
// the same on every render and every visit.
const rand = (i: number, seed: number) => {
  const x = Math.sin((i + 1) * 12.9898 + seed * 78.233) * 43758.5453;
  return x - Math.floor(x);
};

// Hand-placed fan of App Store screenshots (indexes into pulseScreenshots):
// rotation in degrees, vertical shift in screenshot widths (negative = up,
// past the top edge of the page), stacking order.
const FAN = [
  { shot: 0, rot: -12, y: -0.14, z: 1 },
  { shot: 1, rot: 5, y: 0.1, z: 3 },
  { shot: 2, rot: -4, y: -0.04, z: 2 },
  { shot: 3, rot: 9, y: 0.18, z: 5 },
  { shot: 4, rot: -7, y: 0.02, z: 4 },
  { shot: 6, rot: 4, y: -0.12, z: 6 },
  { shot: 8, rot: -9, y: 0.14, z: 3 },
  { shot: 9, rot: 13, y: -0.05, z: 2 },
];

const PulsePromo = () => {
  const lastIndex = PHRASES.length - 1;

  return (
    <>
      <Helmet>
        <meta
          name="description"
          content="Pulse is now a full standalone app on Apple Watch. Same simple list, all 18 themes, no companion limits."
        />
        <title>Pulse</title>
      </Helmet>

      <main className="promo effect-fade-in effect-zoom-in">
        <h1 className="visually-hidden" tabIndex={-1}>Pulse</h1>

        <div className="promo__hero" aria-hidden="true">
          {FAN.map(({ shot, rot, y, z }, i) => {
            const s = pulseScreenshots[shot];
            return (
              <div
                className="promo__shot"
                key={s.src}
                style={
                  {
                    '--x': `${6 + (i * 88) / (FAN.length - 1)}%`,
                    '--y': y,
                    '--rot': `${rot}deg`,
                    zIndex: z,
                  } as CSSProperties
                }
              >
                <picture>
                  <source srcSet={s.webp} type="image/webp" />
                  <img src={s.src} alt="" width={800} height={1731} />
                </picture>
              </div>
            );
          })}
        </div>

        <div className="promo__wrapper">
          {PHRASES.map(({ text, watch: hasWatch }, i) => {
            const left = i % 2 === 0; // 1st, 3rd, ... shift left; 2nd, 4th, ... right
            const angle = (1.5 + rand(i, 1) * 2.5) * (left ? -1 : 1);
            const shift = 0.55 + rand(i, 2) * 0.8;
            return (
              <div
                className={
                  'promo__card t-h2' +
                  (left ? ' promo__card--left' : ' promo__card--right') +
                  (i === 0 ? ' promo__card--first' : '') +
                  (hasWatch ? ' promo__card--watch' : '')
                }
                key={text}
                style={
                  {
                    '--rot': `${angle.toFixed(2)}deg`,
                    '--shift-k': shift.toFixed(2),
                  } as CSSProperties
                }
              >
                {text}
                {i === lastIndex && (
                  <a
                    className="promo__link"
                    href={INSTALL_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Download on the App Store <span aria-hidden="true">🚀</span>
                    <span className="visually-hidden"> (opens in a new tab)</span>
                  </a>
                )}
                {hasWatch && (
                  <div className="promo__watch" aria-hidden="true">
                    <picture>
                      <source srcSet={watchWebp} type="image/webp" />
                      <img src={watch} alt="" width={422} height={514} />
                    </picture>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </main>
    </>
  );
};

export default PulsePromo;
