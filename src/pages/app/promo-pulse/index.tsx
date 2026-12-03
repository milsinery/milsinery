import { CSSProperties, useState } from 'react';
import { Link } from 'react-router-dom';
import Helmet from 'react-helmet';
import pulseScreenshots from '../../../data/pulseScreenshots';
import posterWatch from '../../../pictures/apps/pulse-promo/poster-watch.png';
import posterWatchWebp from '../../../pictures/apps/pulse-promo/poster-watch.webp';
import './index.css';

const INSTALL_LINK =
  'https://apps.apple.com/us/app/pulse-tasks-notes/id6754890551';

const POSTERS = {
  watch: { src: posterWatch, webp: posterWatchWebp, rot: 8, width: 1080, height: 1920 },
};

// 1-indexed phrase cards that use the flat, page-background style.
const FLAT_CARDS = new Set([4, 6, 7, 10, 12, 14, 18]);

// Video script, one phrase per card, in order. Edit text here.
// `poster` pins a promo poster to that card's corner.
const PHRASES: Array<{ text: string; poster?: keyof typeof POSTERS }> = [
  { text: 'Pulse is tasks and notes with nothing extra.' },
  { text: 'So what\'s the point of Pulse, compared to other task managers?' },
  { text: 'It\'s in the design: it is deliberately simple.' },
  { text: 'On the other hand, it is built to work with AI assistants. Just give your assistant a link to Pulse and say: "Figure it out."' },
  { text: 'Sure, you can keep those same tasks in a chat with an AI now. But here\'s the catch.' },
  { text: 'In a chat, tasks get lost. A list stays right in front of you. Pulse keeps a familiar, clear interface.' },
  { text: 'And let your AI assistant handle all the hard part.' },
  { text: 'For example, my Grok sets me tasks for recurring events: paying bills and classes, puts together shopping lists, and so on.' },
  { text: 'In notes, it keeps my thoughts, or anything I want to keep in front of me.' },
  { text: 'It also looks at completed tasks. For the last three months, it pointed out where I could save money.' },
  { text: 'In the end, the AI does all the work, and I just have a simple, handy list - no bloated features.' },
  { text: 'Seriously, all those endless features in other apps: folders, tags, attachments, sorts, and the rest of that junk.' },
  { text: 'All of that was needed when organizing tasks was on the person. Now it just isn\'t.' },
  { text: 'Now there\'s Pulse, where you can do what you need in a couple of seconds: free, with no internet and no tokens.' },
  { text: 'Pulse needs no sign-up, weighs just 10 MB, and works across all your Apple devices - including Apple Watch.', poster: 'watch' },
  { text: 'It collects no data, and sync goes through your iCloud.' },
  { text: 'And the main thing: every feature in Pulse is free, while other apps hide even the basics behind a Pro subscription.' },
  { text: 'Download Pulse right now on iPhone, iPhone Duo, iPad, Mac, and Apple Watch.' },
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
  // Start from the hand-placed stack; a hover or focus bumps that shot to the
  // front and leaves it there, so the user can rearrange the fan.
  const [layers, setLayers] = useState(() => FAN.map((item) => item.z));

  const bringForward = (index: number) => {
    setLayers((prev) => {
      const top = Math.max(...prev);
      if (prev[index] === top) {
        return prev;
      }
      const next = [...prev];
      next[index] = top + 1;
      return next;
    });
  };

  return (
    <>
      <Helmet>
        <meta
          name="description"
          content="Pulse is now a full standalone app on Apple Watch. Same simple list, all 18 themes, no companion limits."
        />
        <title>Pulse</title>
      </Helmet>

      <main className="promo">
        <h1 className="visually-hidden" tabIndex={-1}>Pulse</h1>

        <header className="promo__header">
          <Link to="/apps/pulse">
            <span className="t-h3">Back to Pulse</span>
          </Link>
          <a
            href={INSTALL_LINK}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="t-h3">App Store</span>
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        </header>

        <div className="promo__hero">
          {FAN.map(({ shot, rot, y }, i) => {
            const s = pulseScreenshots[shot];
            return (
              <div
                className="promo__shot"
                key={s.src}
                tabIndex={0}
                onMouseEnter={() => bringForward(i)}
                onPointerDown={() => bringForward(i)}
                onFocus={() => bringForward(i)}
                style={
                  {
                    '--x': `${6 + (i * 88) / (FAN.length - 1)}%`,
                    '--y': y,
                    '--rot': `${rot}deg`,
                    '--enter-delay': `${i * 48}ms`,
                    zIndex: layers[i],
                  } as CSSProperties
                }
              >
                <div className="promo__shot-enter">
                  <picture>
                    <source srcSet={s.webp} type="image/webp" />
                    <img src={s.src} alt={s.alt} width={800} height={1731} />
                  </picture>
                </div>
              </div>
            );
          })}
        </div>

        <div className="promo__wrapper">
          {PHRASES.map(({ text, poster }, i) => {
            const left = i % 2 === 0; // 1st, 3rd, ... shift left; 2nd, 4th, ... right
            const angle =
              i === 0 ? -1.2 : (1.5 + rand(i, 1) * 2.5) * (left ? -1 : 1);
            const shift = 0.55 + rand(i, 2) * 0.8;
            // Deterministic gaps. A few pairs tuck under the previous card's
            // corner (negative --stack-k). Skip poster cards and the ones
            // after them, so a poster never covers another card's text.
            const overlap = i === 3 || i === 6 || i === 10 || i === 16;
            const stack = overlap
              ? -(0.22 + rand(i, 3) * 0.14)
              : 0.7 + rand(i, 3) * 0.7;
            const pin = poster ? POSTERS[poster] : null;
            return (
              <div
                className={
                  'promo__card ' +
                  (i === 0 ? 't-h1' : 't-h2') +
                  (left ? ' promo__card--left' : ' promo__card--right') +
                  (i === 0 ? ' promo__card--first' : '') +
                  (pin ? ' promo__card--poster' : '') +
                  (poster === 'watch' ? ' promo__card--watch' : '') +
                  (FLAT_CARDS.has(i + 1) ? ' promo__card--flat' : '')
                }
                key={text}
                style={
                  {
                    '--rot': `${angle.toFixed(2)}deg`,
                    '--shift-k': shift.toFixed(2),
                    '--stack-k': stack.toFixed(2),
                    '--enter-delay': `${220 + i * 52}ms`,
                    zIndex: i + 1,
                  } as CSSProperties
                }
              >
                {text}
                {pin && (
                  <div
                    className="promo__poster"
                    aria-hidden="true"
                    style={{ '--poster-rot': `${pin.rot}deg` } as CSSProperties}
                  >
                    <picture>
                      <source srcSet={pin.webp} type="image/webp" />
                      <img
                        src={pin.src}
                        alt=""
                        width={pin.width}
                        height={pin.height}
                      />
                    </picture>
                  </div>
                )}
              </div>
            );
          })}
          <a
            className="promo__card promo__card--store t-h2"
            href={INSTALL_LINK}
            target="_blank"
            rel="noopener noreferrer"
            style={{ '--enter-delay': `${220 + PHRASES.length * 52}ms` } as CSSProperties}
          >
            App Store
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
          <Link
            className="promo__more t-h3"
            to="/apps/pulse"
            style={{ '--enter-delay': `${220 + (PHRASES.length + 1) * 52}ms` } as CSSProperties}
          >
            Learn more
          </Link>
        </div>
      </main>
    </>
  );
};

export default PulsePromo;
