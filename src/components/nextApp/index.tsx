import { Link } from 'react-router-dom';
import { nextAppPage } from '../../data/appPages';
import './index.css';

// "Next — <App>" link at the end of an app subpage.
const NextAppLink = ({ path }: { path: string }) => {
  const next = nextAppPage(path);
  if (!next?.path) return null;
  return (
    <nav className="appPage__next" aria-label="Next app">
      <Link to={next.path}>
        <span className="t-h3">Next — {next.name}</span>
      </Link>
    </nav>
  );
};

export default NextAppLink;
