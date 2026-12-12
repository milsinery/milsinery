import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Helmet from 'react-helmet';
import photos from '../../../data/izmirPhotos';
import './index.css';

const Izmir = () => {
  // Index of the photo shown in the viewer, or null when it is closed.
  const [open, setOpen] = useState<number | null>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);

  const close = useCallback(() => {
    setOpen(null);
    lastTrigger.current?.focus();
  }, []);

  const step = useCallback((delta: number) => {
    setOpen((current) =>
      current === null ? current : (current + delta + photos.length) % photos.length
    );
  }, []);

  useEffect(() => {
    if (open === null) {
      return;
    }
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
      if (event.key === 'ArrowLeft') step(-1);
      if (event.key === 'ArrowRight') step(1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, close, step]);

  const current = open === null ? null : photos[open];

  return (
    <>
      <Helmet>
        <meta
          name="description"
          content="İzmir, Turkey, 15–20 August 2026. Photos."
        />
        <meta property="og:url" content="https://milsinery.com/#/travel/izmir" />
        <meta property="og:title" content="İzmir · 15–20 August 2026" />
        <meta property="og:description" content="İzmir, Turkey, 15–20 August 2026. Photos." />
        <meta property="og:type" content="website" />
        <title>İzmir · 15–20 August 2026</title>
      </Helmet>

      <main className="trip effect-fade-in effect-zoom-in">
        <div className="trip__wrapper">
          <header className="trip__header">
            <Link to="/">
              <span className="t-h3">Vladimir Bykov</span>
            </Link>
          </header>

          <div className="trip__intro">
            <h1 className="trip__title" tabIndex={-1}>İzmir</h1>
            <p className="trip__dates">
              <time dateTime="2026-08-15">15</time>
              {'–'}
              <time dateTime="2026-08-20">20 August 2026</time>
              {' · Turkey'}
            </p>
          </div>

          <ul className="trip__grid">
            {photos.map((photo, index) => (
              <li className="trip__item" key={photo.full}>
                <button
                  type="button"
                  className="trip__thumb"
                  aria-label={`Open photo ${index + 1} of ${photos.length}`}
                  onClick={(event) => {
                    lastTrigger.current = event.currentTarget;
                    setOpen(index);
                  }}
                >
                  <img
                    src={photo.thumb}
                    width={photo.thumbWidth}
                    height={photo.thumbHeight}
                    loading="lazy"
                    decoding="async"
                    alt={`İzmir, ${index + 1} of ${photos.length}`}
                  />
                </button>
              </li>
            ))}
          </ul>
        </div>

        {current && open !== null && (
          <div
            className="trip__viewer"
            role="dialog"
            aria-modal="true"
            aria-label={`Photo ${open + 1} of ${photos.length}`}
            onClick={close}
          >
            <button
              type="button"
              ref={closeRef}
              className="trip__viewer-button trip__viewer-close"
              aria-label="Close"
              onClick={close}
            >
              ×
            </button>
            <button
              type="button"
              className="trip__viewer-button trip__viewer-prev"
              aria-label="Previous photo"
              onClick={(event) => {
                event.stopPropagation();
                step(-1);
              }}
            >
              ‹
            </button>
            <img
              className="trip__viewer-image"
              src={current.full}
              width={current.width}
              height={current.height}
              alt={`İzmir, ${open + 1} of ${photos.length}`}
              onClick={(event) => event.stopPropagation()}
            />
            <button
              type="button"
              className="trip__viewer-button trip__viewer-next"
              aria-label="Next photo"
              onClick={(event) => {
                event.stopPropagation();
                step(1);
              }}
            >
              ›
            </button>
          </div>
        )}
      </main>
    </>
  );
};

export default Izmir;
