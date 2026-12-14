import { Link, useRouteMatch } from 'react-router-dom';
import Helmet from 'react-helmet';
import AppsData from '../../data/appsData';
import LaunchOnWatchBadge from './LaunchOnWatchBadge';
import './index.css';

const App = () => {
  const url = useRouteMatch().url;
  const appData = AppsData.filter((item) => item.infoLink === url);

  return (
    <>
      {appData &&
        appData.map((item) => {
          return (
            <Helmet>
              <meta name="description" content={item.meta.content} />
              <meta
                name="keywords"
                content="figma, design, development, apps"
              />
              <meta
                property="og:url"
                content={`https://milsinery.com/#/apps/${item.infoLink}`}
              />
              <meta property="og:title" content={item.meta.title} />
              <meta property="og:description" content={item.meta.content} />
              <meta property="og:type" content="website" />
              <title>{item.name}</title>
            </Helmet>
          );
        })}

      <main className="appPage effect-fade-in effect-zoom-in">
        <div className={'appPage__wrapper' + (url === '/apps/pulse' ? ' appPage__wrapper--pulse' : '')}>
          {url === '/apps/pulse' && <LaunchOnWatchBadge className="main__contact" />}
          <header className="appPage__header">
            <Link to="/">
              <span className="t-h3">Back to main</span>
            </Link>
          </header>

          {appData &&
            appData.map(({ webp, png, darkWebp, darkPng, name, installLink, policyLink, EULA, aboutLink, aiLink, promoLink, page, screenshots }) => (
              <div className="appPage__content">
                <div className="appPage__head">
                  {/* App icon hidden for now (Vladimir, 14 Dec); image files kept. */}
                  <h1 className="appPage__title-text" tabIndex={-1}>{name}</h1>
                </div>
                {screenshots && screenshots.length > 0 && (
                  <ScreenshotStrip name={name} shots={screenshots} />
                )}
                <div className="appPage__links">
                  <a
                    className="appPage__link"
                    href={installLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="t-h2 appPage__store">
                      <picture>
                        <source
                          srcSet={darkWebp}
                          type="image/webp"
                          media="(prefers-color-scheme: dark)"
                        />
                        <source srcSet={darkPng} media="(prefers-color-scheme: dark)" />
                        <source srcSet={webp} type="image/webp" />
                        <img
                          className="appPage__store-icon"
                          src={png}
                          alt=""
                          aria-hidden="true"
                        />
                      </picture>
                      App Store
                    </span>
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
                  <Link to={policyLink}>
                    <span className="appPage__link t-h2">Privacy policy</span>
                  </Link>
                  {EULA && (
                    <Link to={EULA}>
                      <span className="appPage__link t-h2">Terms of Use (EULA)</span>
                    </Link>
                  )}
                </div>
                <AppStoreDescription blocks={page && page.description} />
              </div>
            ))}
        </div>
      </main>
    </>
  );
};


type Shot = { webp: string; src: string; alt: string };

function ScreenshotStrip({ name, shots }: { name: string; shots: Shot[] }) {
  return (
    <div
      className="appPage__shots"
      role="region"
      aria-label={`${name} screenshots`}
      tabIndex={0}
    >
      {shots.map((shot) => (
        <div className="appPage__shot" key={shot.src}>
          <picture>
            <source srcSet={shot.webp} type="image/webp" />
            <img
              src={shot.src}
              alt={shot.alt}
              width={1242}
              height={2688}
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
