import { Link } from 'react-router-dom';
import Helmet from 'react-helmet';
import stayAwake from '../../../pictures/apps/stay_awake.png';
import stayAwakeWebp from '../../../pictures/apps/stay_awake.webp';
import stayAwakeDark from '../../../pictures/apps/stay_awake_dark.png';
import stayAwakeDarkWebp from '../../../pictures/apps/stay_awake_dark.webp';
import '../index.css';

const download =
  'https://github.com/milsinery/stay-awake/releases/latest/download/StayAwake.dmg';

const description =
  'A small menu bar app for MacBooks. Keeps the Mac awake while you work with AI, even with the lid closed, and lets it sleep at night and on weekends.';

const StayAwake = () => {
  return (
    <>
      <Helmet>
        <meta name="description" content={description} />
        <meta property="og:title" content="Stay Awake" />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        <title>Stay Awake</title>
      </Helmet>

      <main className="appPage effect-fade-in effect-zoom-in">
        <div className="appPage__wrapper">
          <header className="appPage__header">
            <Link to="/">
              <span className="t-h3">Back to main</span>
            </Link>
          </header>

          <div className="appPage__content">
            <div className="appPage__head">
              <div className="appPage__title">
                <div className="appPage__cover">
                  <picture>
                    <source
                      srcSet={stayAwakeDarkWebp}
                      type="image/webp"
                      media="(prefers-color-scheme: dark)"
                    />
                    <source srcSet={stayAwakeDark} media="(prefers-color-scheme: dark)" />
                    <source srcSet={stayAwakeWebp} type="image/webp" />
                    <img
                      loading="lazy"
                      src={stayAwake}
                      width="100%"
                      height="100%"
                      alt="Stay Awake icon"
                    />
                  </picture>
                </div>
                <h1 className="appPage__title-text" tabIndex={-1}>Stay Awake</h1>
                <div className="appPage__links">
                  <a
                    className="appPage__link"
                    href={download}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="t-h2">
                      Download <span aria-hidden="true">🚀</span>
                    </span>
                    <span className="visually-hidden"> Stay Awake (opens in new tab)</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="app__wrapper">
              <div className="app__section">
                <p>
                  A small menu bar app for MacBooks. When you work with AI, the Mac stays awake, even with the lid closed.
                </p>
              </div>
              <div className="app__section">
                <p>
                  If you simply turn sleep off, the Mac stops sleeping at all and drains the battery overnight. With Stay Awake it stays awake only on weekdays from 8:00 to 20:00, and only while connected to Wi-Fi. At night, on weekends and without Wi-Fi it sleeps as usual.
                </p>
              </div>
              <div className="app__section">
                <p>
                  If the default schedule doesn't fit, you can set your own days, hours and rules in the By Rule mode.
                </p>
              </div>
              <div className="app__section">
                <p>Requires macOS 13 or later.</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default StayAwake;
