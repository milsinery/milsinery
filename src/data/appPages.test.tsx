import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';
import AppsData from './appsData';
import MacAppsData from './macAppsData';
import { appPages, nextAppPage } from './appPages';

test('app subpages follow the home page order: iOS apps, then Mac apps', () => {
  const homeOrder = [...AppsData, ...MacAppsData]
    .filter((app: any) => app.infoLink && !app.comingSoon)
    .map((app: any) => app.infoLink);
  expect(appPages.map((app) => app.path)).toEqual(homeOrder);
  expect(appPages.map((app) => app.path)).toEqual([
    '/apps/pulse',
    '/apps/weather',
    '/apps/stay-awake',
  ]);
});

test('next app follows the order and the last app wraps around to the first', () => {
  expect(nextAppPage('/apps/pulse')).toEqual({ path: '/apps/weather', name: 'Weather' });
  expect(nextAppPage('/apps/weather')).toEqual({ path: '/apps/stay-awake', name: 'Stay Awake' });
  expect(nextAppPage('/apps/stay-awake')).toEqual({ path: '/apps/pulse', name: 'Pulse' });
});

test.each([
  ['/apps/pulse', 'Next — Weather', '/apps/weather'],
  ['/apps/weather', 'Next — Stay Awake', '/apps/stay-awake'],
  ['/apps/stay-awake', 'Next — Pulse', '/apps/pulse'],
])('%s ends with a link "%s" to %s', (path, label, target) => {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  );
  const link = screen.getByRole('link', { name: label });
  expect(link).toHaveAttribute('href', target);
});

test('the Why/promo page has no next-app link', () => {
  render(
    <MemoryRouter initialEntries={['/apps/pulse/promo']}>
      <App />
    </MemoryRouter>
  );
  expect(screen.queryByText(/^Next — /)).not.toBeInTheDocument();
});
