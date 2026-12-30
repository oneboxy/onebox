const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = (name) => fs.readFileSync(path.join(root, name), 'utf8');

test('routes, nodes and the vector base share one MapLibre camera', () => {
  const app = read('dist/app.js');
  const mount = app.match(/async function ticketWalletMountUnifiedJourneyMap\([\s\S]*?\n\}/)?.[0] || '';

  assert.match(mount, /new maplibre\.Map\(mapOptions\)/);
  assert.match(mount, /map\.addSource\('ticket-wallet-routes'/);
  assert.match(mount, /map\.addLayer\(\{\s*id: layerId/);
  assert.match(mount, /map\.project\(\[Number\(lng\), Number\(lat\)\]\)/);
  assert.match(mount, /new maplibre\.Marker/);
  assert.match(mount, /new ResizeObserver/);
  assert.doesNotMatch(mount, /interactive:\s*false/);
});

test('locating preserves zoom and provides a route overview return action', () => {
  const app = read('dist/app.js');
  const handler = app.match(/function ticketWalletHandleMapControl\([\s\S]*?\n\}/)?.[0] || '';

  assert.match(handler, /ticketWalletMapRouteOverviewView = \{ center, zoom: activeMap\.getZoom\(\) \}/);
  assert.match(handler, /activeMap\.setView\(latlng, activeMap\.getZoom\(\), \{ animate: true, duration: \.38 \}\)/);
  assert.match(handler, /ticketWalletMapSetView\(activeMap, latlng, activeMap\.getZoom\(\), true\)/);
  assert.match(handler, /if \(ticketWalletMapAtCurrentLocation\) \{ ticketWalletMapReturnToRouteOverview/);
  assert.match(app, /function ticketWalletMapReturnToRouteOverview\([\s\S]*?ticketWalletMapSetView\(map, view\.center, view\.zoom, true\)/);
  assert.doesNotMatch(handler, /Math\.max\(activeMap\.getZoom\(\),\s*13\)/);
});

test('current location uses a compact accuracy marker and displays available GPS heading', () => {
  const app = read('dist/app.js');
  const css = read('dist/style.css');

  assert.match(app, /function ticketWalletMapCurrentLocationIcon\([\s\S]*?ticket-wallet-map-current-location-direction/);
  assert.match(app, /function ticketWalletMapRenderCurrentLocation\([\s\S]*?L\.circle\(location\.latlng/);
  assert.match(app, /const headingValue = position\.coords\.heading/);
  assert.match(app, /ticketWalletMapCurrentLocation = \{ latlng, heading, accuracy \}/);
  assert.match(css, /\.ticket-wallet-map-current-location-dot \{[^}]*width: 9px/);
  assert.match(css, /\.ticket-wallet-map-current-location-accuracy \{/);
});

test('map controls have transient pointer feedback and suppress sticky touch hover', () => {
  const app = read('dist/app.js');
  const css = read('dist/style.css');

  assert.match(app, /function ticketWalletMapBindControlFeedback\([\s\S]*?pointerup[\s\S]*?pointercancel/);
  assert.match(css, /\.ticket-wallet-map-controls button\.is-pressed/);
  assert.match(css, /@media \(hover: none\)[\s\S]*?\.ticket-wallet-map-controls button:hover/);
});

test('route endpoint markers stay on route coordinates and render without decorative rings', () => {
  const app = read('dist/app.js');
  const css = read('dist/style.css');
  const pageSurface = read('dist/page-surface-flat.css');
  const mount = app.match(/async function ticketWalletMountUnifiedJourneyMap\([\s\S]*?\n\}/)?.[0] || '';

  assert.match(mount, /endpointClusters = pointEntries\.filter\(\(item\) => item\.isRouteEndpoint\)/);
  assert.match(mount, /source\.isRouteEndpoint && sources\.length === 1[\s\S]*?source\.point\[1\][\s\S]*?source\.point\[0\]/);
  assert.match(mount, /ticketWalletMapPointMarkup\(type, records\.length,[\s\S]*?source\.isRouteEndpoint\)/);
  assert.match(app, /ticketWalletMapTrackEndpointMarkup\(index === 0, trackColor\)/);
  assert.match(css, /\.ticket-wallet-map-marker\.is-route-endpoint[\s\S]*?border: 0 !important[\s\S]*?box-shadow: none !important/);
  assert.match(css, /\.ticket-wallet-map-track-endpoint-icon svg/);
  assert.match(css, /\.ticket-wallet-journey-stage \.ticket-wallet-real-map\s*\{\s*height: calc\(60vh \+ 72px\) !important/);
  assert.match(css, /\.ticket-wallet-page-head:has\(\.ticket-wallet-view-switcher \[data-ticket-wallet-view="journeys"\]\.active\) \+ \.ticket-wallet-page-swipe-stage\s*\{[^}]*margin-top: -48px !important/);
  assert.match(css, /\.ticket-wallet-map-overlay\s*\{\s*top: 54px !important/);
  assert.match(css, /\.ticket-wallet-map-legend-item,[\s\S]*?display: flex !important;\s*justify-content: center/);
  assert.match(app, /const bend = Math\.min\(distance \* \.06, 56\) \* side/);
  assert.match(app, /Array\.from\(\{ length: 25 \}, \(_, index\) => \{\s*const t = index \/ 24/);
  assert.match(pageSurface, /journeys"\]\.active\) main \{\s*scrollbar-width: none;[\s\S]*?-ms-overflow-style: none;/);
  assert.match(pageSurface, /main::\-webkit-scrollbar \{\s*display: none;\s*width: 0;\s*height: 0;/);
  assert.match(pageSurface, /\.ticket-wallet-journey-stage \.ticket-wallet-real-map \{\s*height: calc\(60vh \+ 177px\) !important/);
  assert.match(pageSurface, /\.track-journey-recorder \{\s*position: relative;\s*z-index: 1;\s*margin-top: -58px !important/);
  assert.match(pageSurface, /\.track-journey-recorder \.track-stats \{\s*height: 58px;\s*min-height: 58px/);
  assert.match(pageSurface, /\.maplibregl-ctrl-bottom-right \{\s*bottom: 61px !important/);
  assert.match(pageSurface, /\.ticket-wallet-map-attribution \{\s*bottom: 63px !important/);
});

test('embedded journey statistics aggregate saved tracks and show the current or latest track', () => {
  const module = read('dist/track-module.js');
  const css = read('dist/track-module.css');

  assert.match(module, /data-track-total-time/);
  assert.match(module, /data-track-recent-time/);
  assert.match(module, /data-track-total-distance/);
  assert.match(module, /data-track-recent-distance/);
  assert.match(module, /journeySavedTracks\.reduce\(\(sum,track\)\s*=>\s*sum\+Math\.max\(0,Number\(track\.duration\)\|\|0\),0\)/);
  assert.match(module, /s\.active\?liveDuration:Math\.max\(0,Number\(recentTrack\?\.duration\)\|\|0\)/);
  assert.match(module, /s\.active\?liveDistance:Math\.max\(0,Number\(recentTrack\?\.distance\)\|\|0\)/);
  assert.match(css, /\.track-journey-summary\s*\{\s*grid-template-columns: repeat\(2, minmax\(0, 1fr\)\)/);
});

test('journey overview is less zoomed and mobile recording stats stay legible above browser chrome', () => {
  const app = read('dist/app.js');
  const pageSurface = read('dist/page-surface-flat.css');
  const overview = app.match(/else if \(pointsForBounds\.length > 1\) \{[\s\S]*?\n    \}/)?.[0] || '';
  const labelField = app.match(/function ticketWalletMapNameLabelField\(\) \{[\s\S]*?\n\}/)?.[0] || '';

  assert.match(overview, /compactViewport \? \{ top: 86, right: 68, bottom: 92, left: 68 \}/);
  assert.match(overview, /compactViewport \? 10 : 10\.5/);
  assert.match(labelField, /state\.language === 'en'/);
  assert.match(labelField, /'name:en'.*'name:latin'/);
  assert.match(labelField, /'name:zh'.*'name:zh-Hans'/);
  assert.match(app, /setLayoutProperty\(layer\.id, 'text-field', ticketWalletMapNameLabelField\(\)\)/);
  assert.match(pageSurface, /track-stats > div \{[\s\S]*?background: color-mix\(in srgb, var\(--ink\) 6%, transparent\) !important/);
  assert.match(pageSurface, /track-record-controls \{\s*position: relative;\s*top: -14px;\s*margin-bottom: -14px !important/);
});

test('default journey overview starts one zoom step wider after MapLibre fits bounds', () => {
  const app = read('dist/app.js');
  const viewport = app.match(/function ticketWalletMapViewport\(points, width, height, zoomOffset = 0\) \{[\s\S]*?\n\}/)?.[0] || '';
  const fallback = app.match(/function ticketWalletFallbackMap\([\s\S]*?\n\}/)?.[0] || '';
  const mount = app.match(/async function ticketWalletMountUnifiedJourneyMap\([\s\S]*?\n\}/)?.[0] || '';

  assert.match(viewport, /const baseZoom = points\.length > 1 \? ticketWalletMapFitZoom\(points, width, height\) : 9/);
  assert.match(viewport, /const zoom = Math\.max\(1, baseZoom \+ zoomOffset\)/);
  assert.match(fallback, /const zoomOffset = focusPoints\.length \? 0 : -1/);
  assert.match(mount, /ticketWalletMapViewport\(pointsForBounds, element\.clientWidth \|\| 680, element\.clientHeight \|\| 360\)/);
  assert.match(mount, /else if \(pointsForBounds\.length > 1\) \{[\s\S]*?fitMapBounds\([\s\S]*?\n\s*map\.setZoom\(Math\.max\(map\.getMinZoom\(\), map\.getZoom\(\) - 1\)\);/);
  assert.match(app, /ticketWalletMapViewport\(bounds\.map\(\(point\) => \[point\.lat, point\.lng\]\), element\.clientWidth \|\| 680, element\.clientHeight \|\| 360, -1\)/);
});

test('dark vector map transforms the style through the pinned MapLibre setStyle API', () => {
  const app = read('dist/app.js');
  const css = read('dist/style.css');
  const mount = app.match(/async function ticketWalletMountUnifiedJourneyMap\([\s\S]*?\n\}/)?.[0] || '';
  const transform = app.match(/function ticketWalletTransformComicMapStyle\([\s\S]*?\n\}/)?.[0] || '';
  const constructIndex = mount.indexOf('new maplibre.Map(mapOptions)');
  const setStyleIndex = mount.indexOf('map.setStyle(mapStyleUrl, {');
  const renderIndex = mount.indexOf("map.once('render', resolve)");
  const revealIndex = mount.indexOf("element.classList.remove('is-map-base-loading')", renderIndex);

  assert.match(app, /const TICKET_WALLET_MAPLIBRE_VERSION = '5\.12\.0'/);
  assert.match(mount, /fadeDuration: 0/);
  assert.ok(constructIndex >= 0 && setStyleIndex > constructIndex);
  assert.ok(renderIndex >= 0 && revealIndex > renderIndex);
  assert.match(transform, /paint\['background-color'\] = colors\.land/);
  assert.match(transform, /ticketWalletMapIsDarkTheme\(\)/);
  assert.match(mount, /map\.once\('render', resolve\);\s*map\.triggerRepaint\(\)/);
  assert.match(mount, /map\.setStyle\(mapStyleUrl, \{\s*diff: false,\s*transformStyle: \(_previousStyle, nextStyle\) => ticketWalletTransformComicMapStyle\(nextStyle, isSimplifiedMap\)/);
  assert.doesNotMatch(mount, /style: 'https:\/\/tiles\.openfreemap\.org\/styles\/bright'/);
  assert.match(css, /\.ticket-wallet-real-map\.is-map-base-loading \.maplibregl-canvas-container \{ visibility: hidden; \}/);
});
