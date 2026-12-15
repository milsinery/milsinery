import { ReactNode } from 'react';
import { Link } from 'react-router-dom';

/* Shared subpage header pieces, used by every subpage type (app pages,
   trip pages, Connect your AI, privacy, EULA), so the back link and the
   big title come from one place. Styles: pages/app/index.css
   (.appPage__header) and index.css (.appPage h1.appPage__title-text). */

export const SubpageHeader = ({ to, children }: { to: string; children: ReactNode }) => (
  <header className="appPage__header">
    <Link to={to}>
      <span className="t-h3">{children}</span>
    </Link>
  </header>
);

export const SubpageTitle = ({ children }: { children: ReactNode }) => (
  <div className="appPage__head">
    <h1 className="appPage__title-text" tabIndex={-1}>
      {children}
    </h1>
  </div>
);
