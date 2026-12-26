import AppsData from './appsData';
import MacAppsData from './macAppsData';
import PluginsData from './pluginsData';

// Subpages in the same order as the home page lists them:
// the iOS applications list, then the Mac applications list, then the
// Figma plugins list. Only items that have their own subpage (infoLink)
// and are not "coming soon" take part, so adding, removing or reordering
// an item in the home data changes the Next chain without code changes.
export const appPages = [...AppsData, ...MacAppsData, ...PluginsData]
  .filter((item) => item.infoLink && !item.comingSoon)
  .map((item) => ({
    path: /** @type {string} */ (item.infoLink),
    // Short name as shown on the home page card.
    name: item.cardName || item.name,
  }));

// The subpage after `path` in that order; the last one loops back to the first.
export function nextAppPage(path) {
  const i = appPages.findIndex((page) => page.path === path);
  if (i === -1 || appPages.length < 2) return null;
  return appPages[(i + 1) % appPages.length];
}
