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
