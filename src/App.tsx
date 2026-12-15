import { useEffect, useRef } from 'react';
import { Redirect, Route, Switch, useLocation } from 'react-router-dom';
import { setMetaTags } from '../src/utils/setMetaTags';
import Main from './pages/main/index';
import Application from './pages/app/index';
import PolicyWeather from './pages/app/policy-weather/index';
import PolicyPulse from './pages/app/policy-pulse/index';
import EULAPulse from './pages/app/eula-pulse/index';
import PulseForAI from './pages/app/ai-pulse/index';
import PulsePromo from './pages/app/promo-pulse/index';
import StayAwake from './pages/app/stay-awake/index';
import Error from './pages/error/index';
import GridHeroPage from './lab/grid-hero/view/GridHeroPage';
import Izmir from './pages/travel/izmir/index';
import PluginPage from './pages/plugin/index';

const usePageViews = () => {
  const location = useLocation();
  useEffect(() => {
    if (location.pathname === '/weather') {
      setMetaTags('weather.png', '/manifest-weather.json');
    } else {
      setMetaTags('favicon.png', '/manifest.json');
    }
  }, [location]);
};

// After client-side navigation, move focus to the new page's heading so
// screen readers announce it (not on the first load).
const useFocusOnRouteChange = () => {
  const { pathname } = useLocation();
  const isFirstRender = useRef(true);
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const id = window.setTimeout(() => {
      const target =
        document.querySelector<HTMLElement>('h1[tabindex="-1"]') ||
        document.querySelector<HTMLElement>('main');
      target?.focus({ preventScroll: true });
    }, 0);
    return () => window.clearTimeout(id);
  }, [pathname]);
};

const App = () => {
  usePageViews();
  useFocusOnRouteChange();

  return (
      <Switch>
        <Route exact path="/" component={Main} />
        {/* Figma plugin subpages (the old /plugins list itself goes to main). */}
        <Redirect exact from="/plugins" to="/" />
        <Route exact path="/plugins/:name" component={PluginPage} />
        {/* The PropellerAds Advertiser extension was removed: send old links
            (/extensions and /extensions/:name) to the main page. */}
        <Redirect from="/extensions" to="/" />
        <Route exact path="/apps/stay-awake" component={StayAwake} />
        <Route exact path="/apps/:name" component={Application} />
        <Route exact path="/apps/weather/privacy-policy" component={PolicyWeather} />
        <Route exact path="/apps/pulse/privacy-policy" component={PolicyPulse} />
        <Route exact path="/apps/pulse/terms-of-use" component={EULAPulse} />
        <Route exact path="/apps/pulse/ai" component={PulseForAI} />
        <Route exact path="/apps/pulse/promo" component={PulsePromo} />
        <Route exact path="/travel/izmir" component={Izmir} />
        <Route exact path="/balance" component={GridHeroPage} />
        <Redirect exact from="/lab/puzzle" to="/balance" />
        <Route component={Error} />
      </Switch>
  );
};

export default App;
