import AppsData from './appsData';
import MacAppsData from './macAppsData';

// App subpages in the same order as the home page lists them:
// the iOS applications list, then the Mac applications list.
// Only apps that have their own subpage and are not "coming soon".
export const appPages = [...AppsData, ...MacAppsData]
  .filter((app) => app.infoLink && !app.comingSoon)
  .map((app) => ({
    path: app.infoLink,
    // Short name as shown on the home page card.
    name: app.cardName || app.name,
  }));

// The app after `path` in that order; the last one loops back to the first.
export function nextAppPage(path) {
  const i = appPages.findIndex((app) => app.path === path);
  if (i === -1 || appPages.length < 2) return null;
  return appPages[(i + 1) % appPages.length];
}
