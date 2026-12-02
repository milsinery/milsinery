import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import './index.css';

const PULSE_APP_STORE_URL =
  'https://apps.apple.com/us/app/pulse-tasks-notes/id6754890551';

const Error = () => {
  return (
    <main className="error effect-fade-in">
      <Helmet>
        <title>Not found · Vladimir Bykov</title>
      </Helmet>
      <div className="error__wrapper">
        <header className="error__header">
          <Link to="/">
            <span className="t-h3">Back to main</span>
          </Link>
          <p className="error__hint t-h3">
            By the way, try{' '}
            <a
              href={PULSE_APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Pulse
              <span className="visually-hidden"> (opens in new tab)</span>
            </a>
          </p>
        </header>
      </div>
      <h1 className="error__title" tabIndex={-1}>
        Not found
      </h1>
    </main>
  );
};

export default Error;
