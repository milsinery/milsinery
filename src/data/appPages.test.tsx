import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';
import AppsData from './appsData';
import MacAppsData from './macAppsData';
import PluginsData from './pluginsData';
import { appPages, nextAppPage } from './appPages';

test('subpages follow the home page order: iOS apps, Mac apps, then Figma plugins', () => {
  const homeOrder = [...AppsData, ...MacAppsData, ...PluginsData]
    .filter((item: any) => item.infoLink && !item.comingSoon)
    .map((item: any) => item.infoLink);
  expect(appPages.map((page) => page.path)).toEqual(homeOrder);
  expect(appPages.map((page) => page.path)).toEqual([
    '/apps/pulse',
    '/apps/weather',
    '/apps/stay-awake',
    '/plugins/renamer',
    '/plugins/colorFixer',
    '/plugins/meow',
    '/plugins/abracadabra',
    '/plugins/coft',
    '/plugins/now-inside',
  ]);
});

test('next follows the order across apps and plugins, and the last plugin wraps around to the first app', () => {
  expect(nextAppPage('/apps/pulse')).toEqual({ path: '/apps/weather', name: 'Weather' });
  expect(nextAppPage('/apps/weather')).toEqual({ path: '/apps/stay-awake', name: 'Stay Awake' });
  expect(nextAppPage('/apps/stay-awake')).toEqual({ path: '/plugins/renamer', name: 'Renamer' });
  expect(nextAppPage('/plugins/renamer')).toEqual({ path: '/plugins/colorFixer', name: 'Color Fixer' });
  expect(nextAppPage('/plugins/coft')).toEqual({ path: '/plugins/now-inside', name: 'Now Inside!' });
  expect(nextAppPage('/plugins/now-inside')).toEqual({ path: '/apps/pulse', name: 'Pulse' });
});

test('every subpage in the chain links to the next one, the last one back to the first', () => {
  appPages.forEach((page, i) => {
    const next = appPages[(i + 1) % appPages.length];
    const { unmount } = render(
      <MemoryRouter initialEntries={[page.path]}>
        <App />
      </MemoryRouter>
    );
    const link = screen.getByRole('link', { name: `Next — ${next.name}` });
    expect(link).toHaveAttribute('href', next.path);
    unmount();
  });
});

test.each([
  ['/plugins/renamer', 'Renamer'],
  ['/plugins/colorFixer', 'Color Fixer'],
  ['/plugins/meow', 'Meow!'],
  ['/plugins/abracadabra', 'Abracadabra!'],
  ['/plugins/coft', 'COFT'],
  ['/plugins/now-inside', 'Now Inside!'],
])('%s is a plugin subpage titled %s with Back to main, cover and Figma Community link', (path, name) => {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  );
  // Soft hyphens (optional line breaks in the big title) are ignored.
  const h1 = screen.getByRole('heading', { level: 1 });
  expect((h1.textContent || '').replace(/\u00ad/g, '')).toBe(name);
  expect(screen.getByRole('link', { name: 'Back to main' })).toHaveAttribute('href', '/');
  expect(screen.getByRole('link', { name: new RegExp(`^Figma Community ${name.replace('!', '\\!')}`) })).toHaveAttribute(
    'href',
    expect.stringContaining('figma.com/community/plugin/')
  );
  expect(screen.getByRole('img', { name: `${name} cover on Figma Community` })).toBeInTheDocument();
});

test('plugin descriptions are the Figma Community texts', () => {
  render(
    <MemoryRouter initialEntries={['/plugins/abracadabra']}>
      <App />
    </MemoryRouter>
  );
  expect(screen.getByText(/\$Job — Product Program Technician/)).toBeInTheDocument();
  expect(screen.getByText(/\$Подсказка/)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Open instruction and sandbox/ })).toHaveAttribute(
    'href',
    'https://www.figma.com/community/file/1038491777353064705'
  );
});

test('an unknown plugin path shows Not found', () => {
  render(
    <MemoryRouter initialEntries={['/plugins/unknown-plugin']}>
      <App />
    </MemoryRouter>
  );
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Not found');
});

test('coming-soon home cards show Soon and stay out of the Next chain', () => {
  render(
    <MemoryRouter initialEntries={['/']}>
      <App />
    </MemoryRouter>
  );
  expect(screen.getByRole('heading', { name: 'Mirrory' })).toBeInTheDocument();
  expect(screen.getByText('A little bit of girl magic, right in your pocket.')).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Origram' })).toBeInTheDocument();
  expect(screen.getByText('Telegram client for macOS.')).toBeInTheDocument();
  expect(screen.getAllByText('Soon')).toHaveLength(2);
  const about = screen.getAllByRole('link', { name: /^About/ }).map((a) => a.getAttribute('href'));
  expect(about).not.toContain('/apps/mirrory');
  expect(about).not.toContain('/apps/origram');
  expect(appPages.map((page) => page.path)).not.toContain('/apps/mirrory');
  expect(appPages.map((page) => page.path)).not.toContain('/apps/origram');
});

test('home plugin cards link to their subpages with About, like the apps', () => {
  render(
    <MemoryRouter initialEntries={['/']}>
      <App />
    </MemoryRouter>
  );
  const about = screen.getAllByRole('link', { name: /^About/ }).map((a) => a.getAttribute('href'));
  PluginsData.forEach((plugin: any) => {
    expect(about).toContain(plugin.infoLink);
  });
});

test('the Why/promo page has no next-app link', () => {
  render(
    <MemoryRouter initialEntries={['/apps/pulse/promo']}>
      <App />
    </MemoryRouter>
  );
  expect(screen.queryByText(/^Next — /)).not.toBeInTheDocument();
});

test('the soft hyphen is only in the Abracadabra big title, not in Next links', () => {
  render(
    <MemoryRouter initialEntries={['/plugins/abracadabra']}>
      <App />
    </MemoryRouter>
  );
  expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Abraca\u00addabra!');
  const next = screen.getByRole('link', { name: /^Next — / });
  expect(next.textContent).not.toMatch(/\u00ad/);
});

test('the Next link pointing to Abracadabra reads "Next — Abracadabra!"', () => {
  render(
    <MemoryRouter initialEntries={['/plugins/meow']}>
      <App />
    </MemoryRouter>
  );
  expect(screen.getByRole('link', { name: /^Next — / }).textContent).toBe('Next — Abracadabra!');
});
