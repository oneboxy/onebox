const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const read = (name) => fs.readFileSync(path.join(root, name), 'utf8');
const layoutSource = read('dist/ticket-wallet-layout.js');
const getLayout = () => {
  const context = { window: {} };
  vm.runInNewContext(layoutSource, context, { filename: 'ticket-wallet-layout.js' });
  return context.window.OneBoxTicketWalletLayout;
};

test('tile layout stays paused and safely defaults to stacked mode', () => {
  const layout = getLayout();
  assert.equal(layout.normalize(null), 'stack');
  assert.equal(layout.normalize('unknown'), 'stack');
  assert.equal(layout.normalize('tile'), 'stack');
  assert.equal(layout.next('stack'), 'stack');
  assert.equal(layout.next('tile'), 'stack');

  const saved = [];
  const storage = { setItem: (key, value) => saved.push([key, value]) };
  const state = { ticketWalletCardLayout: 'stack' };
  assert.equal(layout.toggle(state, storage, 'wallet.layout'), 'stack');
  assert.equal(state.ticketWalletCardLayout, 'stack');
  assert.deepEqual(saved.pop(), ['wallet.layout', 'stack']);
  assert.equal(layout.toggle(state, storage, 'wallet.layout'), 'stack');
  assert.deepEqual(saved.pop(), ['wallet.layout', 'stack']);
});

test('tile layout switch stays hidden while the tiled view is paused', () => {
  const layout = getLayout();
  const stackMarkup = layout.toggleButtonMarkup('stack', 'zh-CN');
  assert.equal(stackMarkup, '');

  const tileMarkup = layout.toggleButtonMarkup('tile', 'en');
  assert.equal(tileMarkup, '');
});

test('reordering uses actual card centers for variable-height tiled cards', () => {
  const layout = getLayout();
  const centers = [100, 500, 700, 900];
  assert.deepEqual(Array.from(layout.reorderOffsets(0, 2, centers, 430)), [430, -400, -200, 0]);
  assert.deepEqual(Array.from(layout.reorderOffsets(0, 2, centers, 430, true)), [600, -400, -200, 0]);
  assert.deepEqual(Array.from(layout.reorderOffsets(3, 1, centers, -430)), [0, 200, 200, -430]);
  assert.deepEqual(Array.from(layout.reorderOffsets(3, 1, centers, -430, true)), [0, 200, 200, -400]);
  assert.deepEqual(Array.from(layout.reorderOffsets(1, 1, centers, 0)), [0, 0, 0, 0]);
  assert.deepEqual(Array.from(layout.reorderOffsets(-1, 1, centers, 0)), []);
});

test('ticket wallet app, document, styles and offline shell wire up the layout mode', () => {
  const app = read('dist/app.js');
  const css = read('dist/style.css');
  const flatCss = read('dist/page-surface-flat.css');
  const html = read('dist/index.html');
  const serviceWorker = read('dist/sw.js');

  assert.doesNotThrow(() => new vm.Script(app, { filename: 'app.js' }));
  assert.match(app, /ticketWalletCardLayout:\s*'onebox\.ticket-wallet-card-layout'/);
  assert.match(app, /TicketWalletLayout\.normalize\(localStorage\.getItem\(STORAGE\.ticketWalletCardLayout\)\)/);
  assert.match(app, /TicketWalletLayout\.pageAttribute\(ticketWalletCardLayout\)/);
  assert.match(app, /TicketWalletLayout\.toggle\(state, localStorage, STORAGE\.ticketWalletCardLayout\)/);
  assert.match(app, /TicketWalletLayout\.reorderOffsets\(drag\.startIndex, drag\.currentIndex, drag\.centers, drag\.deltaY, settling\)/);
  assert.match(app, /ticketWalletViewSwitcher \+ ticketWalletLayoutToggle/);
  assert.doesNotMatch(app, /ticketWalletTopAdd|ticket-wallet-empty-add/);
  assert.match(app, /function isTicketWalletListPage\(\)[\s\S]*state\.ticketWalletView === 'tickets'[\s\S]*!state\.ticketWalletEditorOpen/);
  assert.match(app, /if \(isTicketWalletListPage\(\)\) return openTicketWalletEditor\(\)/);
  assert.match(app, /homeSourceAddFloatingButton\.hidden = !inHome && !inTicketList/);
  assert.match(app, /\['tickets', t\('ticketWalletTickets'\)[\s\S]*\['journeys', t\('ticketWalletJourneys'\)/);
  assert.doesNotMatch(app, /\['track', t\('journeyTrack'\)/);
  assert.doesNotMatch(app, /ticketWalletJourneySourceFilter|data-ticket-wallet-journey-source|ticket-wallet-source-filters/);
  assert.match(app, /data-ticket-wallet-journey-list/);
  assert.match(app, /function renderTicketWalletJourneys\(\)[\s\S]*ticketWalletMapJourneys\(state\.ticketWallet\)[\s\S]*ticketWalletMapPlaceEntries\(state\.ticketWallet\)/);
  assert.match(app, /function renderTicketWalletJourneyEntries\(\)[\s\S]*ticketWalletJourneys\(state\.ticketWallet\)[\s\S]*ticketWalletJourneyTrackRecords\.forEach/);
  assert.match(app, /renderJourneyControls\?\.\(\)/);
  assert.match(app, /ticketWalletJourneyTrackFocusId/);
  assert.match(app, /ticketWalletJourneyTrackRecords = await window\.OneBoxTrack\?\.listRecords/);
  assert.match(app, /window\.OneBoxMinePages\?\.isJourneyPage/);
  assert.doesNotMatch(app, /renderJourneyTrack\(/);

  const track = read('dist/track-module.js');
  assert.doesNotThrow(() => new vm.Script(track, { filename: 'track-module.js' }));
  assert.match(track, /renderJourneyControls,listRecords:allTracks/);
  assert.match(track, /data-track-embedded="true"/);
  assert.match(track, /onebox-track-records-changed/);

  const helperTag = html.indexOf('ticket-wallet-layout.js');
  const appTag = html.indexOf('app.js?v=');
  assert.ok(helperTag !== -1 && appTag !== -1 && helperTag < appTag, 'layout helper must load before app.js');

  assert.match(css, /ticket-wallet-page\[data-ticket-wallet-layout="tile"\].*?ticket-wallet-stack/);
  assert.match(css, /grid-template-columns:minmax\(0,1fr\)/);
  assert.match(css, /--ticket-reorder-offset/);
  const routeMapRule = css.match(/\.ticket-wallet-route-map\s*\{([^}]*)\}/);
  assert.ok(routeMapRule, 'journey map container rule should exist');
  assert.match(routeMapRule[1], /border:\s*0/);
  assert.match(routeMapRule[1], /border-radius:\s*22px/);
  assert.doesNotMatch(flatCss, /ticket-wallet-source-filters/);
  assert.match(app, /ticket-wallet-journey-track-entry/);
  assert.match(css, /ticket-wallet-reorder-dragging,[\s\S]*?z-index:1000!important/);
  assert.match(serviceWorker, /ticket-wallet-layout\.js\?v=/);
});

test('layout helper script passes JavaScript syntax checking', () => {
  assert.doesNotThrow(() => new vm.Script(layoutSource, { filename: 'ticket-wallet-layout.js' }));
});

test('journey map route colors follow the theme foreground and use line patterns for categories', () => {
  const app = read('dist/app.js');
  const css = read('dist/style.css');
  const routeStyles = app.match(/const TICKET_WALLET_ROUTE_STYLES = Object\.freeze\(\{([\s\S]*?)\n\}\);/)?.[1] || '';
  const placeStyles = app.match(/const TICKET_WALLET_PLACE_STYLES = Object\.freeze\(\{([^\n]*)/)?.[1] || '';

  assert.match(routeStyles, /train: \{ color: 'var\(--ink\)', lineColor: 'var\(--ticket-wallet-map-route-line, var\(--ink\)\)', dash: '' \}/);
  assert.match(routeStyles, /flight: \{ color: 'var\(--ink\)', lineColor: 'var\(--ticket-wallet-map-route-line, var\(--ink\)\)', dash: '3 6' \}/);
  assert.match(routeStyles, /car: \{ color: 'var\(--ink\)', lineColor: 'var\(--ticket-wallet-map-route-line, var\(--ink\)\)', dash: '10 4 2 4' \}/);
  assert.match(routeStyles, /ferry: \{ color: 'var\(--ink\)', lineColor: 'var\(--ticket-wallet-map-route-line, var\(--ink\)\)', dash: '2 6' \}/);
  assert.match(placeStyles, /entertainment: \{ color: 'var\(--ink\)'/);
  assert.match(placeStyles, /dining: \{ color: 'var\(--ink\)'/);
  assert.match(app, /const trackColor = 'var\(--ticket-wallet-map-track-line, var\(--ink\)\)'/);
  assert.match(app, /stroke="var\(--panel\)"/);
  assert.match(app, /weight: ticketWalletMapMode === 'simplified' \? 2\.2 : 1\.8/);
  assert.match(app, /weight: ticketWalletMapMode === 'simplified' \? 2\.8 : 2\.3/);
  assert.match(app, /iconSize: \[26, 26\][\s\S]*?iconAnchor: \[13, 13\]/);
  assert.match(app, /ticketWalletMapMode === 'simplified' \? '2\.2' : '1\.8'/);

  for (const category of ['train', 'flight', 'car', 'ferry', 'entertainment', 'dining']) {
    const rule = ['entertainment', 'dining'].includes(category)
      ? css.match(/\.ticket-wallet-map-legend-entertainment,\s*\.ticket-wallet-map-legend-dining\s*\{([^}]*)\}/)?.[1] || ''
      : css.match(new RegExp('\\.ticket-wallet-map-legend-' + category + '\\s*\\{([^}]*)\\}'))?.[1] || '';
    assert.match(rule, ['train', 'flight', 'car', 'ferry'].includes(category) ? /--route-color:\s*var\(--ticket-wallet-map-route-line, var\(--ink\)\)/ : /--route-color:\s*var\(--ink\)/, category + ' icon should follow the map or theme color');
  }
  assert.match(css, /ticket-wallet-map-legend-flight\s*\{[^}]*--route-pattern:\s*repeating-linear-gradient/);
  assert.match(css, /ticket-wallet-map-legend-car\s*\{[^}]*--route-pattern:\s*repeating-linear-gradient/);
  assert.match(css, /ticket-wallet-map-marker\s*\{[^}]*color:\s*var\(--map-point-color\)/);
  assert.match(css, /ticket-wallet-map-marker\s*\{[^}]*width:\s*24px; height:\s*24px/);
  assert.match(css, /ticket-wallet-map-marker svg\s*\{\s*width:\s*13px; height:\s*13px/);
  assert.match(css, /ticket-wallet-map-marker-badge[\s\S]*?color:\s*var\(--panel\)/);
  assert.match(css, /ticket-wallet-map-legend-item:focus-visible\s*\{\s*outline:\s*2px solid color-mix\(in srgb, var\(--ink\)/);
  assert.match(css, /ticket-wallet-fallback-location circle:last-child\s*\{\s*fill:\s*var\(--ink\); stroke:\s*var\(--panel\)/);
});

test('journey view is labeled Track and wallet view changes stay click-only', () => {
  const app = read('dist/app.js');

  assert.match(app, /ticketWalletJourneys:\s*'轨迹'/);
  assert.match(app, /ticketWalletJourneys:\s*'Track'/);
  assert.match(app, /function pageSwipeTarget\(event\)\s*\{[\s\S]*?if \(state\.section === 'mine' && state\.ticketWalletOpen\) return null;/);
  assert.match(app, /data-ticket-wallet-view="' \+ id \+ '"/);
  assert.match(app, /const ticketWalletView = event\.target\.closest\('\[data-ticket-wallet-view\]'\)/);
});

test('app and service worker cache keys are bumped with the app version', () => {
  const app = read('dist/app.js');
  const index = read('dist/index.html');
  const serviceWorker = read('dist/sw.js');

  assert.match(app, /const APP_VERSION = '2\.18\.1260'/);
  assert.match(index, /style\.css\?v=2\.18\.977/);
  assert.match(index, /app\.js\?v=2\.18\.1260/);
  assert.match(serviceWorker, /const CACHE = 'onebox-v1571'/);
  assert.match(serviceWorker, /style\.css\?v=2\.18\.977/);
  assert.match(serviceWorker, /app\.js\?v=2\.18\.1260/);
});


test('dark journey maps use neutral tile styling and distinct route and track contrast', () => {
  const app = read('dist/app.js');
  const css = read('dist/style.css');

  assert.match(app, /lineColor: 'var\(--ticket-wallet-map-route-line, var\(--ink\)\)'/);
  assert.match(app, /color: routeStyle\.lineColor/);
  assert.match(app, /className: 'ticket-wallet-map-route'/);
  assert.match(app, /className: 'ticket-wallet-map-track'/);
  assert.match(css, /html:is\(\[data-theme=\"dark\"\], \[data-theme-mode=\"dark-gray\"\]\)/);
  assert.match(css, /filter: grayscale\(1\) saturate\(\.42\) brightness\(\.6\) contrast\(\.94\)/);
  assert.match(css, /--ticket-wallet-map-route-line: #d4d9df/);
  assert.match(css, /--ticket-wallet-map-track-line: #f1f3f5/);
  assert.match(css, /--ticket-wallet-map-route-casing: rgba\(12, 15, 18, \.92\)/);
  assert.match(css, /ticket-wallet-map-route-comic[\s\S]*?stroke-width: 2\.5px !important/);
});

test('journey map label and layout stay quiet while legend filtering remains available', () => {
  const app = read('dist/app.js');
  const css = read('dist/style.css');

  assert.match(app, /journey: '旅迹'/);
  assert.doesNotMatch(app, /class="ticket-wallet-route-map-note"/);
  assert.match(app, /const dimmed = Boolean\(ticketWalletMapTypeFilter\) && !active/);
  assert.match(app, /ticketWalletMapTypeFilter = ticketWalletMapTypeFilter === nextType \? '' : nextType/);
  assert.match(css, /ticket-wallet-route-map-canvas \{[^}]*border-color: var\(--line\);[^}]*background: var\(--panel-2\)/);
  assert.match(css, /ticket-wallet-map-legend-item\.is-active \{[^}]*border: 0 !important;[^}]*background: transparent !important;[^}]*box-shadow: none !important/);
  assert.match(css, /body:has\(\.ticket-wallet-page\) \.ticket-wallet-map-controls button \{[^}]*width: 36px;[^}]*height: 36px/);
  assert.match(css, /body:has\(\.ticket-wallet-page\) \.ticket-wallet-map-controls svg \{[^}]*width: 18px;[^}]*height: 18px/);
  assert.match(css, /ticket-wallet-map-controls button:hover,[\s\S]*?background: var\(--panel-2\);[^}]*color: var\(--ink\)/);
});

test('journey map legend uses short labels, no count or panel, and wraps over the map', () => {
  const app = read('dist/app.js');
  const css = read('dist/style.css');
  const start = app.indexOf('function ticketWalletJourneyMapMarkup(');
  const end = app.indexOf('function renderTicketWalletJourneys(', start);
  const mapMarkup = app.slice(start, end);
  const overlayStart = css.indexOf('.ticket-wallet-map-overlay {');
  const overlayEnd = css.indexOf('@media (max-width: 760px)', overlayStart);
  const overlayCss = css.slice(overlayStart, overlayEnd);

  assert.ok(mapMarkup.indexOf('class="ticket-wallet-map-overlay"') < mapMarkup.indexOf('data-ticket-wallet-real-map'));
  assert.match(mapMarkup, /ticketWalletMapLegendMarkup\(\)/);
  assert.match(app, /train: \['火车', 'Train'\], flight: \['飞机', 'Flight'\], car: \['汽车', 'Car'\], ferry: \['轮船', 'Ferry'\]/);
  assert.match(app, /: '娱乐'/);
  assert.match(app, /: '餐饮'/);
  assert.doesNotMatch(app, /ticket-wallet-map-count|ticketWalletJourneyMapCountLabel|个票面地点/);
  assert.match(app, /ticketWalletMapTypeFilter = ticketWalletMapTypeFilter === nextType \? '' : nextType/);
  assert.match(css, /ticket-wallet-map-overlay \{[^}]*position: absolute;[^}]*right: 52px;[^}]*left: 10px/);
  const mobileOverlayStart = css.lastIndexOf('body:has(.ticket-wallet-page) .ticket-wallet-map-overlay {');
  const mobileOverlayEnd = css.indexOf('}', mobileOverlayStart);
  const mobileOverlayRule = css.slice(mobileOverlayStart, mobileOverlayEnd);
  assert.match(mobileOverlayRule, /top: 40px/);
  assert.match(overlayCss, /pointer-events: none/);
  assert.match(overlayCss, /ticket-wallet-map-legend-item \{[^}]*pointer-events: auto/);
  assert.match(css, /ticket-wallet-map-overlay \.ticket-wallet-map-legend \{[^}]*flex-wrap: wrap/);
  assert.match(css, /ticket-wallet-map-overlay \.ticket-wallet-map-legend \{[^}]*overflow: visible/);
  assert.doesNotMatch(overlayCss, /background:|border:|box-shadow:|padding:/);
  assert.doesNotMatch(css, /ticket-wallet-map-count/);
  assert.match(css, /ticket-wallet-map-overlay \.ticket-wallet-map-legend-item \{[\s\S]*?background: color-mix\(in srgb, var\(--panel\) 70%, transparent\)/);
  assert.match(css, /ticket-wallet-map-legend-item\.is-active \{[\s\S]*?border-width: 2px/);
  assert.match(css, /ticket-wallet-map-legend-item\.is-dimmed \{[\s\S]*?opacity: 1 !important/);
  const selectedStyleStart = css.lastIndexOf('.ticket-wallet-map-controls .ticket-wallet-map-style-button[aria-pressed="true"]');
  const selectedStyleEnd = css.indexOf('}', selectedStyleStart);
  const selectedStyle = css.slice(selectedStyleStart, selectedStyleEnd);
  assert.match(selectedStyle, /border: 1px solid var\(--line\) !important/);
  assert.match(selectedStyle, /background: color-mix\(in srgb, var\(--ink\) 16%, var\(--panel-2\)\) !important/);
  assert.doesNotMatch(selectedStyle, /border: 2px|box-shadow: inset/);
});


test('journey recorder view hides the history list while keeping the map and recorder controls', () => {
  const app = read('dist/app.js');
  const start = app.indexOf('function renderTicketWalletJourneys()');
  const end = app.indexOf('function ticketWalletJourneyTimestamp(', start);
  const renderer = app.slice(start, end);

  assert.match(renderer, /ticketWalletJourneyMapMarkup\(journeys, places\)/);
  assert.match(renderer, /window\.OneBoxTrack\?\.renderJourneyControls\?\.\(\)/);
  assert.doesNotMatch(renderer, /ticket-wallet-journey-list|renderTicketWalletJourneyEntries\(\)/);
});


test('map controls use a neutral idle surface and transient or selected emphasis', () => {
  const css = read('dist/style.css');
  const rule = (selector) => {
    const start = css.lastIndexOf(selector);
    assert.notEqual(start, -1, 'missing CSS selector: ' + selector);
    return css.slice(start, css.indexOf('}', start));
  };
  const idle = rule('body:has(.ticket-wallet-page) .ticket-wallet-map-controls button {');
  const hover = rule('body:has(.ticket-wallet-page) .ticket-wallet-map-controls button:hover {');
  const pressed = rule('body:has(.ticket-wallet-page) .ticket-wallet-map-controls button:active {');
  const unselectedMode = rule('body:has(.ticket-wallet-page) .ticket-wallet-map-controls .ticket-wallet-map-style-button[aria-pressed="false"] {');
  const selectedMode = rule('body:has(.ticket-wallet-page) .ticket-wallet-map-controls .ticket-wallet-map-style-button[aria-pressed="true"] {');

  assert.match(idle, /background: var\(--panel-2\)/);
  assert.match(idle, /color: var\(--muted\)/);
  assert.match(hover, /background: var\(--panel-2\)/);
  assert.match(hover, /color: var\(--muted\)/);
  assert.match(pressed, /background: color-mix\(in srgb, var\(--ink\) 16%, var\(--panel-2\)\)/);
  assert.match(unselectedMode, /background: var\(--panel-2\) !important/);
  assert.match(selectedMode, /background: color-mix\(in srgb, var\(--ink\) 16%, var\(--panel-2\)\) !important/);
});


test('simplified map keeps standard tiles as fallback until the vector base loads', () => {
  const app = read('dist/app.js');
  const css = read('dist/style.css');

  assert.match(app, /const fallbackTileLayer = L\.tileLayer\(ticketWalletMapTileUrl\(\),[\s\S]*?\)\.addTo\(map\)/);
  assert.match(app, /element\.classList\.toggle\('is-map-base-fallback', isSimplifiedMap\)/);
  assert.match(app, /const preserveTileFallback = \(\) =>[\s\S]*?fallbackTileLayer\.addTo\(map\)/);
  assert.match(app, /comicMap\.on\('error',[\s\S]*?preserveTileFallback\(\)/);
  assert.match(app, /Comic vector map timed out; using the standard tile fallback\.[\s\S]*?preserveTileFallback\(\)/);
  assert.match(app, /if \(fallbackTileLayer && map\.hasLayer\(fallbackTileLayer\)\) map\.removeLayer\(fallbackTileLayer\);\s*mapElement\.classList\.remove\('is-map-base-fallback'\)/);
  assert.match(css, /ticket-wallet-real-map\.is-simplified-map:not\(\.is-map-base-fallback\) \.leaflet-tile-pane > \.leaflet-tile-container/);
});
