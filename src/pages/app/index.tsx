import { Link, useRouteMatch } from 'react-router-dom';
import Helmet from 'react-helmet';
import AppsData from '../../data/appsData';
import NextAppLink from '../../components/nextApp';
import './index.css';
import { SubpageHeader } from '../../components/subpage';

const App = () => {
  const url = useRouteMatch().url;
  const appData = AppsData.filter((item) => item.infoLink === url);

  return (
    <>
      {appData &&
        appData.map((item) => {
          return (
            <Helmet>
              <meta name="description" content={item.meta?.content} />
              <meta
                name="keywords"
                content="figma, design, development, apps"
              />
              <meta
                property="og:url"
                content={`https://milsinery.com/#/apps/${item.infoLink}`}
              />
              <meta property="og:title" content={item.meta?.title} />
              <meta property="og:description" content={item.meta?.content} />
              <meta property="og:type" content="website" />
              <title>{item.name}</title>
            </Helmet>
          );
        })}

      <main className="appPage effect-fade-in effect-zoom-in">
        <div className="appPage__wrapper">
          <SubpageHeader to="/">Back to main</SubpageHeader>

          {appData &&
            appData.map(({ name, installLink, policyLink, EULA, aboutLink, aiLink, promoLink, page, screenshots }) => (
              <div className="appPage__content">
                <div className="appPage__head">
                  {/* App icon hidden for now (Vladimir, 14 Dec); image files kept. */}
                  <h1 className="appPage__title-text" tabIndex={-1}>{name === 'Weather — how you feel' ? 'Weather' : name}</h1>
                </div>
                {screenshots && screenshots.length > 0 && (
                  <ScreenshotStrip
                    name={name}
                    shots={screenshots}
                    pulse={name === 'Pulse'}
                  />
                )}
                <div className="appPage__links">
                  <a
                    className="appPage__link"
                    href={installLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="t-h2">App Store</span>
                    <span className="visually-hidden"> {name} (opens in new tab)</span>
                  </a>
                  {promoLink && (
                    <Link to={promoLink}>
                      <span className="appPage__link t-h2">Why another to-do app?</span>
                    </Link>
                  )}
                  {aiLink && (
                    <Link to={aiLink}>
                      <span className="appPage__link t-h2">Connect your AI</span>
                    </Link>
                  )}
                  {aboutLink && (
                    <a
                      className="application__link"
                      href={aboutLink}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="t-h2">Making of</span>
                      <span className="visually-hidden"> {name} (opens in new tab)</span>
                    </a>
                  )}
                  {policyLink && (
                    <Link to={policyLink}>
                      <span className="appPage__link t-h2">Privacy policy</span>
                    </Link>
                  )}
                  {EULA && (
                    <Link to={EULA}>
                      <span className="appPage__link t-h2">Terms of Use (EULA)</span>
                    </Link>
                  )}
                </div>
                <AppStoreDescription blocks={page && page.description} />
                <NextAppLink path={url} />
              </div>
            ))}
        </div>
      </main>
    </>
  );
};


type Shot = { webp: string; src: string; alt: string };

export function ScreenshotStrip({
  name,
  shots,
  square = false,
  pulse = false,
}: {
  name: string;
  shots: Shot[];
  square?: boolean;
  pulse?: boolean;
}) {
  const shotClass = square
    ? 'appPage__shot appPage__shot--square'
    : pulse
      ? 'appPage__shot appPage__shot--pulse'
      : 'appPage__shot';
  return (
    <div
      className={square ? 'appPage__shots appPage__shots--square' : 'appPage__shots'}
      role="region"
      aria-label={`${name} screenshots`}
      tabIndex={0}
    >
      {shots.map((shot) => (
        <div className={shotClass} key={shot.src}>
          <picture>
            <source srcSet={shot.webp} type="image/webp" />
            <img
              src={shot.src}
              alt={shot.alt}
              width={square ? 296 : pulse ? 800 : 1242}
              height={square ? 294 : pulse ? 1739 : 2688}
              loading="lazy"
            />
          </picture>
        </div>
      ))}
    </div>
  );
}

function AppStoreDescription({
  blocks,
}: {
  blocks?: Array<{ heading?: string; paragraphs: string[]; list?: string[] }>;
}) {
  if (!blocks || blocks.length === 0) {
    return null;
  }

  return (
    <div className="app__wrapper">
      {blocks.map((block) => (
        <div className="app__section" key={block.heading || block.paragraphs[0]}>
          {block.heading && <h2 className="t-h3">{block.heading}</h2>}
          {block.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
          {block.list && (
            <ul className="app__section">
              {block.list.map((item) => (
                <li key={item}>
                  <p>{item}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
}

export default App;
