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

test('journey map categories use coordinated theme colors and preserve distinct line patterns', () => {
  const app = read('dist/app.js');
  const css = read('dist/style.css');
  const routeStyles = app.match(/const TICKET_WALLET_ROUTE_STYLES = Object\.freeze\(\{([\s\S]*?)\n\}\);/)?.[1] || '';
  const placeStyles = app.match(/const TICKET_WALLET_PLACE_STYLES = Object\.freeze\(\{([\s\S]*?)\n\}\);/)?.[1] || '';

  assert.match(routeStyles, /train: \{ color: 'var\(--ticket-wallet-map-route-train\)', lineColor: 'var\(--ticket-wallet-map-route-train\)', dash: '' \}/);
  assert.match(routeStyles, /flight: \{ color: 'var\(--ticket-wallet-map-route-flight\)', lineColor: 'var\(--ticket-wallet-map-route-flight\)', dash: '3 6' \}/);
  assert.match(routeStyles, /car: \{ color: 'var\(--ticket-wallet-map-route-car\)', lineColor: 'var\(--ticket-wallet-map-route-car\)', dash: '10 4 2 4' \}/);
  assert.match(routeStyles, /ferry: \{ color: 'var\(--ticket-wallet-map-route-ferry\)', lineColor: 'var\(--ticket-wallet-map-route-ferry\)', dash: '2 6' \}/);
  assert.match(placeStyles, /entertainment: \{ color: 'var\(--ticket-wallet-map-place-entertainment\)'/);
  assert.match(placeStyles, /dining: \{ color: 'var\(--ticket-wallet-map-place-dining\)'/);
  assert.match(app, /const trackColor = 'var\(--ticket-wallet-map-track-line, var\(--ink\)\)'/);
  assert.match(app, /function ticketWalletMapMarkerIcon\(L, type, count, isRouteEndpoint = false\)[\s\S]*?type === 'other' \? \(isRouteEndpoint \? ticketWalletMapItemIcon\('other'\) : '<b>' \+ count/);
  assert.match(app, /ticket-wallet-map-node-neutral/);
  assert.match(app, /weight: ticketWalletMapMode === 'simplified' \? 2\.8 : 2\.3/);
  assert.match(app, /function ticketWalletMapRouteCurvePoints\(from, to, type\)/);
  assert.match(app, /const bend = Math\.min\(distance \* \.06, 56\) \* side/);
  assert.match(app, /function ticketWalletMapRouteWeight\(count\)[\s\S]*?const maximum = 2\.15;[\s\S]*?showCount: requested > maximum/);
  assert.match(app, /routeModel\.count \+= group\.records\.length/);
  assert.match(app, /weight: weight\.weight/);
  assert.match(app, /ticketWalletMapRouteCountIcon\(L, routeModel\.count/);
  assert.match(app, /iconSize: \[22, 22\][\s\S]*?iconAnchor: \[11, 11\]/);
  assert.match(app, /ticketWalletMapRouteCurvePoints\(model\.from, model\.to, model\.type\)/);
  assert.match(app, /function ticketWalletMapScreenClusters\(items, project, radius = 23\)/);
  assert.match(app, /const type = types\.length === 1 \? types\[0\] : 'other'/);
  assert.match(app, /const renderPointMarkers = \(\) =>[\s\S]*?map\.on\('zoomend', \(\) => \{ renderPointMarkers\(\); syncRouteLayers\(\); \}\)/);

  for (const category of ['train', 'flight', 'car', 'ferry', 'entertainment', 'dining']) {
    const token = ['entertainment', 'dining'].includes(category)
      ? 'ticket-wallet-map-place-' + category
      : 'ticket-wallet-map-route-' + category;
    assert.match(css, new RegExp('\\.ticket-wallet-map-legend-' + category + '\\s*\\{[^}]*--route-color:\\s*var\\(--' + token + '\\)'), category + ' legend should share the matching map color');
  }
  assert.match(css, /ticket-wallet-map-legend-flight\s*\{[^}]*--route-pattern:\s*repeating-linear-gradient/);
  assert.match(css, /ticket-wallet-map-legend-car\s*\{[^}]*--route-pattern:\s*repeating-linear-gradient/);
  assert.match(css, /ticket-wallet-map-marker\s*\{[^}]*color:\s*var\(--map-point-color\)/);
  assert.match(css, /ticket-wallet-map-marker\s*\{[^}]*width:\s*20px; height:\s*20px/);
  assert.match(css, /ticket-wallet-map-marker svg\s*\{\s*width:\s*11px; height:\s*11px/);
  assert.match(css, /ticket-wallet-map-marker\s*\{[^}]*background:\s*transparent/);
  assert.match(css, /ticket-wallet-map-marker\s*\{[^}]*box-shadow:\s*0 0 0 1px var\(--panel\)/);
  assert.match(css, /ticket-wallet-map-overlay \.ticket-wallet-map-legend-item[\s\S]*?flex: 0 0 88px;[\s\S]*?grid-template-columns: 16px minmax\(0, 1fr\) 16px/);
  assert.match(css, /ticket-wallet-map-route-count-icon > span/);
  assert.match(css, /ticket-wallet-fallback-marker-icon svg\s*\{\s*width:\s*24px; height:\s*24px/);
  assert.match(css, /ticket-wallet-map-legend-item:focus-visible\s*\{\s*outline:\s*2px solid color-mix\(in srgb, var\(--ink\)/);
  assert.match(css, /ticket-wallet-fallback-location circle:last-child\s*\{\s*fill:\s*var\(--ink\); stroke:\s*var\(--panel\)/);
});

test('journey view is labeled Track and wallet tabs use content-only click transitions', () => {
  const app = read('dist/app.js');

  assert.match(app, /ticketWalletJourneys:\s*'轨迹'/);
  assert.match(app, /ticketWalletJourneys:\s*'Track'/);
  assert.match(app, /function pageSwipeTarget\(event\)\s*\{[\s\S]*?if \(state\.section === 'mine' && state\.ticketWalletOpen\) return null;/);
  assert.match(app, /data-ticket-wallet-view="' \+ id \+ '"/);
  assert.match(app, /const ticketWalletView = event\.target\.closest\('\[data-ticket-wallet-view\]'\)/);
  assert.match(app, /function transitionTicketWalletFilter\(type\)[\s\S]*?animateTicketWalletPanelChange\(direction, \(\) => applyTicketWalletFilter\(type, false\)/);
  const transition = app.match(/function animateTicketWalletPanelChange\(direction, applyChange, options = \{\}\)[\s\S]*?\n\}/)?.[0] || '';
  assert.match(transition, /const oldHeight = content\?\.getBoundingClientRect\(\)\.height/);
  assert.match(transition, /applyChange\(\);[\s\S]*?const nextHeight = nextContent\?\.scrollHeight/);
  assert.match(transition, /heightAnimation[\s\S]*?nextPanel\?\.animate/);
  assert.doesNotMatch(transition, /outgoing|rowCollapse|rowExpand/);
  assert.doesNotMatch(app.match(/function transitionTicketWalletFilter\(type\)[\s\S]*?\n\}/)?.[0] || '', /preparePageSwipeTrack|render\(\)/);
  assert.match(app, /function selectTicketWalletView\(nextView, animate = true\)[\s\S]*?animateTicketWalletPanelChange\(direction, \(\) => applyTicketWalletViewInPlace\(nextView\)/);
  assert.match(app, /function ticketWalletPageBodyMarkup\(\)[\s\S]*?renderTicketWalletJourneys\(\)[\s\S]*?ticketWalletStackMarkup\(visibleTickets\)/);
  assert.match(app, /function applyTicketWalletFilter\(type, renderPage = true, focusActive = true\)[\s\S]*?panel\.innerHTML = ticketWalletPageBodyMarkup\(\)/);
  assert.match(app, /function applyTicketWalletViewInPlace\(nextView\)[\s\S]*?panel\.innerHTML = ticketWalletPageBodyMarkup\(\);\s*else return render\(\);\s*renderHomeSourceNav\(\)/);
  const imageHydration = app.match(/async function hydrateTicketWalletImages\(\)[\s\S]*?\n\}/)?.[0] || '';
  assert.match(imageHydration, /ticketWalletCafeJournalMarkup\(record, true\)/);
  assert.match(imageHydration, /emptyPhoto\.replaceWith\(photo\)/);
  assert.doesNotMatch(imageHydration, /panel\.innerHTML|render\(\)/);
  assert.match(app, /const isTicketFilterRail = gesture\.container\.dataset\.tabRail === 'ticket-filters'/);
});

test('ticket creation opens as a theme-neutral bottom sheet above the wallet', () => {
  const app = read('dist/app.js');
  const css = read('dist/page-surface-flat.css');
  const pageBody = app.match(/function ticketWalletPageBodyMarkup\(\)[\s\S]*?\n\}/)?.[0] || '';
  const walletRenderer = app.match(/function renderTicketWallet\(\)[\s\S]*?\n\}/)?.[0] || '';
  const brandPicker = app.match(/function ticketWalletCafeBrandPickerMarkup\([\s\S]*?\n\}/)?.[0] || '';
  const addStyles = css.slice(css.lastIndexOf('/* Ticket creation uses an opaque theme surface'));

  assert.doesNotMatch(pageBody, /state\.ticketWalletEditorOpen\s*\?/);
  assert.match(app, /function ticketWalletAddSheetMarkup\(\)[\s\S]*?renderTicketWalletEditor\(\)/);
  assert.match(walletRenderer, /ticketWalletPageBodyMarkup\(\)[\s\S]*?ticketWalletAddSheetMarkup\(\)/);
  assert.match(app, /role="dialog" aria-modal="true" aria-labelledby="ticketWalletAddSheetTitle"/);
  assert.match(app, /translate3d\(0, 100%, 0\)[\s\S]*?translate3d\(0, 0, 0\)/);
  assert.match(app, /function closeTicketWalletEditor\(animate = true\)[\s\S]*?ticketWalletAddSheetClosing = true;[\s\S]*?closeTicketWalletEditor\(false\)/);
  assert.doesNotMatch(brandPicker, /Selected label|Swipe to choose|当前标签|点击选择/);
  assert.match(addStyles, /\.ticket-wallet-add-overlay \{[\s\S]*?position: fixed;[\s\S]*?align-items: flex-end;/);
  assert.match(addStyles, /\.ticket-wallet-add-page \{[\s\S]*?max-height: min\(90dvh, 820px\);[\s\S]*?overflow-y: auto;[\s\S]*?background: var\(--panel\);/);
  assert.match(addStyles, /ticket-wallet-cafe-mood-pick\.active,[\s\S]*?background: var\(--soft\);\s*color: var\(--ink\);/);
  assert.match(addStyles, /body\.ticket-wallet-add-sheet-open \{\s*overflow: hidden;/);
  assert.match(app, /const ticketWalletAddSheetScrollTop = state\.ticketWalletEditorOpen[\s\S]*?sheet\.scrollTop = ticketWalletAddSheetScrollTop/);
  assert.match(app, /function updateTicketWalletAddSheetInPlace[\s\S]*?sheet\.replaceChildren\(\.\.\.Array\.from\(nextSheet\.childNodes\)\)[\s\S]*?sheet\.animate\(/);
  assert.match(app, /function cancelTicketWalletAddSheetHeightTransition\([\s\S]*?animation\.cancel\(\)/);
});

test('ticket source copy and save action align to the active ticket face', () => {
  const app = read('dist/app.js');
  const css = read('dist/page-surface-flat.css');
  const editor = app.match(/function renderTicketWalletEditor\(\)[\s\S]*?\n\}/)?.[0] || '';

  assert.match(editor, /class="ticket-wallet-add-original is-empty" data-ticket-wallet-import-image/);
  assert.match(editor, /点击导入原始票据/);
  assert.match(editor, /class="ticket-wallet-add-original is-ready" data-ticket-wallet-original-draft/);
  assert.match(editor, /ticket-wallet-add-original-replace" data-ticket-wallet-import-image/);
  assert.doesNotMatch(editor, /ticket-wallet-add-original-heading|添加 \/ 更换|Add \/ replace|originalTitle/);
  assert.match(editor, /保存到票据/);
  assert.match(css, /ticket-wallet-add-original-field \{\s*width: 100%;\s*box-sizing: border-box;[\s\S]*?margin-inline: auto;/);
  assert.match(css, /:has\(\.ticket-wallet-physical-ticket\.is-draft\) \.ticket-wallet-add-original-field \{\s*max-width: 620px;/);
  assert.match(css, /:has\(\.ticket-wallet-cup-label\) \.ticket-wallet-add-original-field,[\s\S]*?max-width: 480px;/);
  assert.match(css, /ticket-wallet-add-stage-actions \[data-ticket-wallet-save\] \{\s*width: 100%;\s*max-width: none;\s*box-sizing: border-box;/);
  assert.match(css, /:has\(\.ticket-wallet-physical-ticket\.is-draft\) \.ticket-wallet-add-stage-actions \[data-ticket-wallet-save\] \{\s*max-width: 620px;/);
  assert.doesNotMatch(css, /width: min\(100%, 320px\)/);
});

test('manual ticket creation keeps editable artwork readable and removes redundant layers', () => {
  const app = read('dist/app.js');
  const css = read('dist/page-surface-flat.css');
  const addMarkup = app.match(/function ticketWalletAddTemplateMarkup\(draft\)[\s\S]*?\n\}/)?.[0] || '';
  const detailStyles = css.slice(css.lastIndexOf('/* Keep manual ticket editing visually quiet'));

  assert.match(addMarkup, /options\.length > 1/);
  assert.doesNotMatch(addMarkup, /ticket-wallet-direct-ticket-hint|data-ticket-wallet-template-scroll/);
  assert.doesNotMatch(addMarkup, /ticket-wallet-cafe-label-heading/);
  assert.match(detailStyles, /\.ticket-wallet-physical-ticket\.is-draft[\s\S]*?color-scheme: light;/);
  assert.match(detailStyles, /\[contenteditable="true"\][\s\S]*?background-color: transparent !important;[\s\S]*?color: inherit !important;[\s\S]*?-webkit-text-fill-color: currentColor/);
  assert.match(detailStyles, /\.ticket-wallet-template-option\.active::after[\s\S]*?display: none !important/);
  assert.match(detailStyles, /\.ticket-wallet-add-original \{[\s\S]*?min-height: 42px;[\s\S]*?border: 0;/);
  assert.match(detailStyles, /\.ticket-wallet-add-stage-actions \{[\s\S]*?border-top: 0;/);
});

test('manual ticket editor supports back navigation, responsive layout, and dark ticket faces', () => {
  const app = read('dist/app.js');
  const css = read('dist/page-surface-flat.css');
  const editor = app.match(/function renderTicketWalletEditor\(\)[\s\S]*?\n\}/)?.[0] || '';
  const stageHandler = app.match(/if \(event\.target\.closest\('\[data-ticket-wallet-stage-back\]'\)\)[\s\S]*?return render\(\);/)?.[0] || '';

  assert.match(editor, /data-ticket-wallet-stage-back/);
  assert.match(editor, /stage === 'details' \?/);
  assert.match(stageHandler, /state\.ticketWalletEditorStage = 'choose'/);
  assert.doesNotMatch(stageHandler, /ticketWalletDraft\s*=/);
  assert.match(css, /@media \(min-width: 761px\)[\s\S]*?align-items: center;[\s\S]*?max-width: 760px/);
  assert.match(css, /@media \(max-width: 760px\)[\s\S]*?grid-template-columns: repeat\(2, minmax\(0, 1fr\)\)[\s\S]*?position: sticky/);
  assert.doesNotMatch(css, /ticket-wallet-train-template-blue defs stop[^{}]*\{[^}]*stop-color:/);
  assert.match(css, /ticket-paper-dark-mask[\s\S]*?fill: rgb\(8 18 24 \/ 20%\)/);
  assert.match(css, /ticket-wallet-physical-ticket \{\s*--physical-ink: #f0f2f4;[\s\S]*?--physical-bg: linear-gradient/);
  assert.match(css, /ticket-wallet-cup-label-luckin-real \{\s*border-color: #31535e;[\s\S]*?background: linear-gradient\(148deg, #1b343a/);
  assert.match(css, /ticket-wallet-cup-label-cotti-real \{\s*border-color: #51483c;[\s\S]*?background: linear-gradient\(155deg, #292621/);
  assert.match(css, /ticket-wallet-cup-label:not\(\.ticket-wallet-cup-label-luckin-real\):not\(\.ticket-wallet-cup-label-cotti-real\)[\s\S]*?background: linear-gradient\(150deg/);
  const blackBlockFix = css.slice(css.lastIndexOf('/* Safari can paint editable spans as dark fields'));
  assert.match(blackBlockFix, /ticket-wallet-physical-ticket\.is-draft > \.ticket-wallet-physical-route[\s\S]*?background: transparent !important/);
  assert.match(blackBlockFix, /ticket-wallet-physical-ticket\.is-draft \[contenteditable="true"\][\s\S]*?background-color: transparent !important;[\s\S]*?-webkit-text-fill-color: currentColor !important/);
});

test('ticket type picker updates mounted options without rebuilding the option row', () => {
  const app = read('dist/app.js');
  const css = read('dist/page-surface-flat.css');
  const categoryHandler = app.match(/const ticketWalletAddCategory = event\.target\.closest\('\[data-ticket-wallet-add-category\]'\);[\s\S]*?const ticketWalletAddType =/)?.[0] || '';
  const typeHandler = app.match(/const ticketWalletAddType = event\.target\.closest\('\[data-ticket-wallet-add-type\]'\);[\s\S]*?const templateScroll =/)?.[0] || '';

  assert.match(app, /function syncTicketWalletAddTypeSelector\(\)/);
  assert.match(categoryHandler, /syncTicketWalletAddTypeSelector\(\)/);
  assert.match(categoryHandler, /if \(ticketWalletCategoryForType\(state\.ticketWalletDraft\.type\) === category\) return;/);
  assert.match(categoryHandler, /if \(syncTicketWalletAddTypeSelector\(\)\) return;\s*return render\(\);/);
  assert.match(typeHandler, /syncTicketWalletAddTypeSelector\(\)/);
  assert.match(typeHandler, /if \(syncTicketWalletAddTypeSelector\(\)\) return;\s*return render\(\);/);
  const selectorSync = app.match(/function syncTicketWalletAddTypeSelector\(\) \{[\s\S]*?\n\}/)?.[0] || '';
  assert.match(selectorSync, /data-ticket-wallet-add-choice-category/);
  assert.doesNotMatch(selectorSync, /replaceChildren|innerHTML|render\(\)/);
  assert.match(app, /data-ticket-wallet-add-choice-category="' \+ typeCategory \+ '"' \+ \(typeCategory === category \? '' : ' hidden'\)/);
  assert.match(css, /ticket-wallet-add-types \.ticket-wallet-add-type-option\[hidden\] \{\s*display: none !important/);
  const selectedChoiceRules = css.slice(css.lastIndexOf('/* Ticket picker controls use one stable box model'));
  assert.match(selectedChoiceRules, /ticket-wallet-add-categories,[\s\S]*?ticket-wallet-add-types \{[\s\S]*?grid-template-columns: repeat\(4, minmax\(0, 1fr\)\) !important;[\s\S]*?grid-auto-rows: 46px/);
  assert.match(selectedChoiceRules, /ticket-wallet-add-category,[\s\S]*?ticket-wallet-add-type-option \{[\s\S]*?height: 46px;[\s\S]*?background: var\(--panel\) !important;[\s\S]*?transform: none !important/);
  assert.match(selectedChoiceRules, /ticket-wallet-add-category\.active,[\s\S]*?ticket-wallet-add-type-option\.active \{[\s\S]*?background: color-mix\(in srgb, var\(--ink\) 9%, var\(--panel\)\) !important/);
  assert.match(selectedChoiceRules, /ticket-wallet-create-option:hover,[\s\S]*?background: var\(--panel\) !important/);
  assert.match(selectedChoiceRules, /\.ticket-wallet-template-option,[\s\S]*?background: var\(--panel\) !important;[\s\S]*?transition: none !important/);
  assert.match(selectedChoiceRules, /\.ticket-wallet-template-option\.active,[\s\S]*?background: color-mix\(in srgb, var\(--ink\) 9%, var\(--panel\)\) !important/);
  assert.doesNotMatch(selectedChoiceRules, /ticket-wallet-template-option\.active[\s\S]*?background: color-mix\(in srgb, var\(--primary\)/);
  assert.match(css, /ticket-wallet-add-type-option\[data-ticket-wallet-add-type="ferry"\] \{ --ticket-choice-accent: #168b8b; \}/);
  assert.match(css, /html:is\(\[data-theme="dark"\], \[data-theme-mode="dark-gray"\]\)[\s\S]*?\.ticket-wallet-page \.ticket-wallet-physical-ticket \{/);
  assert.match(css, /ticket-wallet-page \.ticket-wallet-train-ticket \{/);
  assert.equal(read('dist/popup-theme.css').split('[role="dialog"]:not(.ticket-wallet-detail-view, .ticket-wallet-add-page)').length, 3);
  assert.doesNotMatch(selectedChoiceRules, /\.active::after|padding-right:\s*23px/);
  assert.match(css, /ticket-wallet-add-stage-actions \[data-ticket-wallet-save\] \{[\s\S]*?background: var\(--primary\);[\s\S]*?color: var\(--primary-contrast/);
  assert.match(css, /@media \(max-width: 760px\)[\s\S]*?ticket-wallet-add-stage-actions \[data-ticket-wallet-save\] \{\s*width: 100%/);
});

test('app and service worker cache keys are bumped with the app version', () => {
  const app = read('dist/app.js');
  const index = read('dist/index.html');
  const serviceWorker = read('dist/sw.js');

  assert.match(app, /const APP_VERSION = '2\.18\.1324'/);
  assert.match(index, /style\.css\?v=2\.18\.1305/);
  assert.match(index, /app\.js\?v=2\.18\.1324/);
  assert.match(index, /page-surface-flat\.css\?v=1\.0\.329/);
  assert.match(index, /track-module\.css\?v=1\.0\.22/);
  assert.match(index, /track-module\.js\?v=1\.0\.25/);
  assert.match(serviceWorker, /const CACHE = 'onebox-v1649'/);
  assert.match(serviceWorker, /style\.css\?v=2\.18\.1305/);
  assert.match(serviceWorker, /app\.js\?v=2\.18\.1324/);
  assert.match(serviceWorker, /page-surface-flat\.css\?v=1\.0\.329/);
  assert.match(serviceWorker, /track-module\.css\?v=1\.0\.22/);
  assert.match(serviceWorker, /track-module\.js\?v=1\.0\.25/);
});

test('ticket overlap follows the rounded card instead of a rectangular strip', () => {
  const css = read('dist/page-surface-flat.css');
  const rules = css.slice(css.indexOf('/* Let the shadow follow'), css.indexOf('/* Saved ticket faces'));
  assert.match(rules, /border-radius: 16px !important/);
  assert.match(rules, /:not\(:first-child\) > \.ticket-wallet-card \{\s*box-shadow: 0 -3px/);
  assert.doesNotMatch(rules, /linear-gradient/);
});

test('ticket fields use a native HTML input outside SVG in both editor paths', () => {
  const app = read('dist/app.js');
  const field = app.match(/function openTicketWalletInlineField\([\s\S]*?\n\}/)[0];
  assert.match(field, /shell\.append\(input\)/);
  assert.match(field, /applyTicketWalletField\(record, field, input\.value\)/);
  assert.doesNotMatch(field, /foreignObject/);
  assert.doesNotMatch(app, /data-ticket-wallet-draft-field/);
  assert.match(read('dist/page-surface-flat.css'), /ticket-wallet-direct-ticket-editor \{\s*grid-template-columns: minmax\(0, 1fr\)/);
});

test('dark ticket wallet cards keep template colors while editable areas stay clear', () => {
  const app = read('dist/app.js');
  const css = read('dist/page-surface-flat.css');
  const savedCardRules = css.slice(css.lastIndexOf('/* Saved ticket faces keep their own color identity'));
  const printedTrainRules = css.slice(css.lastIndexOf('/* Printed train cards use dark ink on paper'));

  assert.match(savedCardRules, /\.ticket-wallet-physical-ticket:not\(\.is-draft\)[\s\S]*?--physical-bg: linear-gradient\(145deg, color-mix\(in srgb, var\(--ticket-accent\) 42%, #252a32\)/);
  assert.match(app, /<rect class="ticket-paper-dark-mask" width="1096" height="695" rx="18" fill="transparent"\/>',\s*serial,/);
  assert.match(savedCardRules, /ticket-wallet-physical-ticket-train[\s\S]*?--physical-bg: linear-gradient\(180deg, #b8eaf2 0%, #7dd4e1 62%, #38b9d2 100%\)/);
  assert.match(savedCardRules, /linear-gradient\(rgb\(8 18 24 \/ 20%\), rgb\(8 18 24 \/ 20%\)\), linear-gradient\(180deg, #b8eaf2 0%, #7dd4e1 62%, #38b9d2 100%\)/);
  assert.match(savedCardRules, /\.ticket-wallet-train-card \.ticket-wallet-train-template \.ticket-serial[\s\S]*?fill: #ff8997/);
  assert.match(printedTrainRules, /ticket-paper-dark-mask[\s\S]*?fill: rgb\(8 18 24 \/ 20%\)/);
  assert.match(printedTrainRules, /ticket-wallet-train-template-blue \.ticket-wallet-train-template-qr > rect[\s\S]*?fill: #98c0c5/);
  const darkGradientOverrides = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)]
    .filter(([, selector, body]) => selector.includes('.ticket-wallet-train-template-blue defs stop') && /stop-color\s*:/i.test(body));
  assert.equal(darkGradientOverrides.length, 0);
  const paleTrainTextOverrides = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)]
    .filter(([, selector, body]) => selector.includes('.ticket-wallet-train-template') && /fill:\s*#f0f2f4/i.test(body));
  assert.ok(paleTrainTextOverrides.length > 0);
  assert.ok(paleTrainTextOverrides.every(([, selector]) => selector.includes('.ticket-wallet-train-template:not(.ticket-wallet-train-template-blue) text')));
  assert.match(printedTrainRules, /ticket-wallet-train-template text,[\s\S]*?fill: #101820/);
  assert.match(printedTrainRules, /ticket-wallet-train-template \.ticket-serial[\s\S]*?fill: #101820/);
  assert.match(savedCardRules, /ticket-wallet-physical-ticket\.is-draft > \.ticket-wallet-physical-footer[\s\S]*?background: transparent !important/);
});

test('ticket detail removes map and template controls while sharing the saved ticket face', () => {
  const app = read('dist/app.js');
  const css = read('dist/page-surface-flat.css');
  const style = read('dist/style.css');
  const savedFaceStart = css.lastIndexOf('/* Saved ticket faces keep their own color identity');
  const savedFaceEnd = css.indexOf('/* Use the same 12306 blue paper', savedFaceStart);
  const savedFaces = css.slice(savedFaceStart, savedFaceEnd);

  assert.doesNotMatch(app, /ticketWalletDetailTrainStylePickerMarkup|data-ticket-wallet-detail-template|data-ticket-wallet-map-locate|data-ticket-wallet-map-return|ticketWalletMapReturnContext|returnFromTicketWalletMap/);
  assert.match(app, /data-ticket-wallet-map-ticket/);
  assert.match(app, /data-ticket-wallet-template=/);
  assert.doesNotMatch(savedFaces, /\.ticket-wallet-stack/);
  assert.match(savedFaces, /ticket-wallet-physical-ticket:not\(\.is-draft\)/);
  assert.match(style, /\.ticket-wallet-detail-card-shell \.ticket-wallet-detail-close \{[\s\S]*?border: 0;[\s\S]*?border-radius: 0;[\s\S]*?background: transparent;[\s\S]*?box-shadow: none/);
});

test('service worker never falls back to HTML for a missing script or stylesheet', () => {
  const serviceWorker = read('dist/sw.js');

  assert.match(serviceWorker, /const cached = await caches\.match\(event\.request\);\s*if \(cached\) return cached;/);
  assert.match(serviceWorker, /if \(event\.request\.mode === 'navigate' \|\| url\.pathname\.endsWith\('\/index\.html'\)\)\s*\{\s*const shell = await caches\.match\('\.\/'\) \|\| await caches\.match\('index\.html'\);/);
  assert.match(serviceWorker, /return new Response\('OneBox app asset is unavailable offline: '\s*\+\s*error\.message,\s*\{\s*status: 504/);
  assert.doesNotMatch(serviceWorker, /cached \|\| caches\.match\('\.'\)/);
});

test('service worker keeps offline HTML fallback scoped to page navigation', async () => {
  const serviceWorker = read('dist/sw.js');
  let fetchHandler = null;
  const cachedHtml = new Response('<!doctype html><title>cached shell</title>', {
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });
  const context = {
    URL,
    Response,
    fetch: async () => { throw new Error('offline'); },
    caches: {
      match: async (request) => request === './' || request === 'index.html' ? cachedHtml : null,
    },
    self: {
      addEventListener: (type, handler) => { if (type === 'fetch') fetchHandler = handler; },
    },
  };
  vm.runInNewContext(serviceWorker, context, { filename: 'sw.js' });
  assert.equal(typeof fetchHandler, 'function');

  const dispatch = async (path, mode) => {
    let responsePromise;
    fetchHandler({
      request: { method: 'GET', url: 'https://example.test/onebox/' + path, mode, headers: { has: () => false } },
      respondWith: (promise) => { responsePromise = promise; },
    });
    return responsePromise;
  };

  for (const path of ['app.js', 'style.css']) {
    const response = await dispatch(path, 'same-origin');
    assert.equal(response.status, 504);
    assert.equal(response.headers.get('content-type'), 'text/plain; charset=utf-8');
    assert.match(await response.text(), /unavailable offline/);
  }
  const page = await dispatch('', 'navigate');
  assert.equal(page.status, 200);
  assert.match(await page.text(), /cached shell/);
});


test('dark journey maps use neutral tiles and theme-adapted route category colors', () => {
  const app = read('dist/app.js');
  const css = read('dist/style.css');

  assert.match(app, /lineColor: 'var\(--ticket-wallet-map-route-train\)'/);
  assert.match(app, /lineColor: 'var\(--ticket-wallet-map-route-flight\)'/);
  assert.match(app, /lineColor: 'var\(--ticket-wallet-map-route-car\)'/);
  assert.match(app, /lineColor: 'var\(--ticket-wallet-map-route-ferry\)'/);
  assert.match(app, /color: routeModel\.style\.lineColor/);
  assert.match(app, /className: 'ticket-wallet-map-route' \+/);
  assert.match(app, /className: 'ticket-wallet-map-track'/);
  assert.match(css, /html:is\(\[data-theme=\"dark\"\], \[data-theme-mode=\"dark-gray\"\]\)/);
  assert.match(css, /filter: grayscale\(1\) saturate\(\.42\) brightness\(\.6\) contrast\(\.94\)/);
  assert.match(css, /--ticket-wallet-map-route-train: #91adff/);
  assert.match(css, /--ticket-wallet-map-route-flight: #c39aff/);
  assert.match(css, /--ticket-wallet-map-route-car: #f1b471/);
  assert.match(css, /--ticket-wallet-map-route-ferry: #78d5c4/);
  assert.match(css, /--ticket-wallet-map-node-neutral: #a5afbc/);
  assert.match(css, /--ticket-wallet-map-track-line: #f1f3f5/);
  assert.match(css, /--ticket-wallet-map-route-casing: rgba\(12, 15, 18, \.92\)/);
  assert.match(app, /waterway: '#1a2832'/);
  assert.match(app, /roadMinor: '#171c22'/);
  assert.match(app, /line-width', dark \? \(isMajor \? \.84 : isRail \? \.58 : \.46\)/);
});

test('journey map label and layout stay quiet while legend filtering remains available', () => {
  const app = read('dist/app.js');
  const css = read('dist/style.css');

  assert.match(app, /journey: '旅迹'/);
  assert.doesNotMatch(app, /class="ticket-wallet-route-map-note"/);
  assert.match(app, /const dimmed = Boolean\(ticketWalletMapTypeFilter\) && !active/);
  assert.match(app, /ticketWalletMapTypeFilter = ticketWalletMapTypeFilter === nextType \? '' : nextType/);
  assert.match(css, /ticket-wallet-route-map-canvas \{[^}]*border-color: var\(--line\);[^}]*background: var\(--panel-2\)/);
  assert.match(css, /ticket-wallet-map-overlay \.ticket-wallet-map-legend-item\.is-active \{[^}]*background: color-mix\(in srgb, var\(--route-color\) 12%, var\(--panel\)\) !important/);
  assert.match(css, /ticket-wallet-route-map-canvas \.ticket-wallet-map-controls button \{[^}]*width: 28px;[^}]*height: 28px/);
  assert.match(css, /ticket-wallet-route-map-canvas \.ticket-wallet-map-controls svg \{[^}]*width: 14px;[^}]*height: 14px/);
  assert.match(css, /ticket-wallet-map-controls button:hover,[\s\S]*?background: color-mix\(in srgb, var\(--panel\) 54%, transparent\) !important/);
});

test('journey map legend keeps six compact filters in one row over the map', () => {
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
  assert.match(app, /localStorage\.removeItem\('onebox\.ticket-wallet-map-mode'\)/);
  assert.match(app, /function ticketWalletReadMapMode\(\)[\s\S]*?return 'standard'/);
  assert.doesNotMatch(app, /data-ticket-wallet-map-mode|data-ticket-wallet-map-action="fullscreen"/);
  assert.match(css, /ticket-wallet-route-map-canvas \.ticket-wallet-map-overlay \{\s*top: 6px !important;\s*right: 6px !important;\s*left: 6px !important/);
  assert.match(overlayCss, /pointer-events: none/);
  assert.match(overlayCss, /ticket-wallet-map-legend-item \{[^}]*pointer-events: auto/);
  assert.match(css, /ticket-wallet-route-map-canvas \.ticket-wallet-map-overlay \.ticket-wallet-map-legend \{\s*display: grid !important;\s*grid-template-columns: repeat\(6, minmax\(0, 1fr\)\)/);
  assert.match(css, /ticket-wallet-map-legend-item > i,[\s\S]*?display: none !important/);
  assert.match(css, /ticket-wallet-map-controls button \{\s*width: 30px !important;\s*height: 30px !important/);
  assert.match(css, /ticket-wallet-route-map \{\s*padding: 0 !important;\s*border: 0 !important/);
  assert.doesNotMatch(overlayCss, /background:|border:|box-shadow:|padding:/);
  assert.doesNotMatch(css, /ticket-wallet-map-count/);
  assert.match(css, /ticket-wallet-map-overlay \.ticket-wallet-map-legend-item,[\s\S]*?background: color-mix\(in srgb, var\(--panel\) 34%, transparent\) !important/);
  assert.match(css, /ticket-wallet-map-overlay \.ticket-wallet-map-legend-item\.is-active \{[^}]*border-color: color-mix\(in srgb, var\(--route-color\) 42%, transparent\) !important/);
  assert.match(css, /ticket-wallet-map-overlay \.ticket-wallet-map-legend-item\.is-dimmed \{[^}]*opacity: \.48 !important/);
});


test('journey recorder view hides the history list while keeping the map and recorder controls', () => {
  const app = read('dist/app.js');
  const start = app.indexOf('function renderTicketWalletJourneys()');
  const end = app.indexOf('function ticketWalletJourneyTimestamp(', start);
  const renderer = app.slice(start, end);

  assert.match(renderer, /class="ticket-wallet-journey-stage" data-ticket-wallet-journey-stage/);
  assert.match(renderer, /ticketWalletJourneyMapMarkup\(journeys, places\)/);
  assert.match(renderer, /window\.OneBoxTrack\?\.renderJourneyControls\?\.\(\)/);
  assert.doesNotMatch(renderer, /ticket-wallet-journey-list|renderTicketWalletJourneyEntries\(\)/);
});


test('map controls keep only zoom and location actions and stay compact', () => {
  const css = read('dist/style.css');
  const app = read('dist/app.js');
  const controls = app.match(/function ticketWalletMapControlMarkup\(\)[\s\S]*?\n\}/)?.[0] || '';

  assert.match(controls, /\['zoom-in', labels\.zoomIn\], \['zoom-out', labels\.zoomOut\], \['locate', labels\.locate\]/);
  assert.doesNotMatch(controls, /fullscreen|map-mode|data-ticket-wallet-map-mode/);
  assert.doesNotMatch(app, /function ticketWalletSyncMapFullscreenViewport|function ticketWalletChangeMapMode/);
  assert.match(css, /ticket-wallet-map-controls button \{\s*width: 30px !important;\s*height: 30px !important/);
  assert.match(css, /ticket-wallet-map-controls button:hover,[\s\S]*?background: color-mix\(in srgb, var\(--panel\) 54%, transparent\) !important/);
  assert.match(app, /new ResizeObserver\(\(\) => requestAnimationFrame\(resize\)\)/);
});


test('journey maps use a unified MapLibre camera with a compact, theme-aware base', () => {
  const app = read('dist/app.js');
  const css = read('dist/style.css');

  assert.match(app, /function ticketWalletMapIsDarkTheme\(\)[\s\S]*?dataset\.theme === 'dark'[\s\S]*?dataset\.themeMode === 'dark-gray'/);
  assert.match(app, /const colors = dark[\s\S]*?land: '#000000', water: '#04070a'/);
  assert.match(app, /async function ticketWalletMountUnifiedJourneyMap\([\s\S]*?map\.addSource\('ticket-wallet-routes'/);
  assert.match(app, /map\.addLayer\(\{[\s\S]*?'line-width': \['interpolate', \['linear'\], \['get', 'count'\]/);
  assert.match(app, /new ResizeObserver\(\(\) => requestAnimationFrame\(resize\)\)/);
  assert.match(app, /ticket-wallet-map-attribution/);
  assert.match(app, /const isTransportLine = layer\.type === 'line'/);
  assert.match(app, /const isTransportLabel = layer\.type === 'symbol'/);
  assert.match(app, /function ticketWalletSyncJourneyMapTheme\(\)/);
  assert.match(app, /const fallbackTileLayer = L\.tileLayer\(ticketWalletMapTileUrl\(\),[\s\S]*?\)\.addTo\(map\)/);
  const darkMapStyles = css.slice(css.lastIndexOf('/* Journey map dark mode keeps the geography black'));
  assert.match(darkMapStyles, /\.ticket-wallet-real-map,[\s\S]*?background-color: #000/);
  assert.match(darkMapStyles, /\.ticket-wallet-map-controls button,[\s\S]*?background: #000 !important/);
  assert.match(darkMapStyles, /\.ticket-wallet-map-route \{[\s\S]*?opacity: \.74 !important[\s\S]*?filter: none !important/);
  assert.match(darkMapStyles, /\.ticket-wallet-map-marker \{[\s\S]*?background: transparent !important[\s\S]*?box-shadow: 0 0 0 1px #050607 !important/);
  assert.match(darkMapStyles, /\.ticket-wallet-map-legend-item\.is-active[\s\S]*?var\(--route-color\)/);
  assert.match(css, /\.ticket-wallet-route-map \{ padding: 8px; \}/);
  assert.match(css, /\.ticket-wallet-map-attribution[\s\S]*?font-size: 8px/);
  assert.match(css, /--ticket-wallet-map-route-train: #91adff/);
});


test('ticket wallet tabs, filters and empty state use light and dark theme colors', () => {
  const css = read('dist/page-surface-flat.css');
  const index = read('dist/index.html');
  const serviceWorker = read('dist/sw.js');
  const neutralStart = css.lastIndexOf('/* Ticket wallet screenshot surfaces use theme neutrals throughout. */');
  const pickerStart = css.lastIndexOf('/* Ticket category accents are used for icons while selection stays neutral. */');
  const neutralThemeRules = css.slice(neutralStart, pickerStart);
  const finalTabRules = css.slice(css.lastIndexOf('/* Ticket wallet tabs share the compact underline used by the home source tabs.'));

  assert.match(css, /#workspace\[data-tool="mine"\] \.ticket-wallet-page \.ticket-wallet-view-switcher \{[^}]*border-color: var\(--line\);[^}]*background-color: var\(--bg\)/);
  assert.match(css, /#workspace\[data-tool="mine"\] \.ticket-wallet-page \.ticket-wallet-view-switcher button\.active \{[^}]*color: var\(--ink\)/);
  assert.match(finalTabRules, /ticket-wallet-view-switcher button\.active::after \{\s*content: '' !important;[\s\S]*?height: 2px;[\s\S]*?background: var\(--ink\) !important/);
  assert.match(neutralThemeRules, /ticket-wallet-view-switcher button\.active::after \{\s*background-color: var\(--ink\)/);
  assert.match(finalTabRules, /ticket-wallet-filter-scroll \.ticket-wallet-category\.active \{\s*box-shadow: none;\s*color: var\(--ink\)/);
  assert.match(finalTabRules, /ticket-wallet-filter-scroll \.ticket-wallet-category\.active::after \{[\s\S]*?height: 2px;[\s\S]*?background: var\(--ink\)/);
  assert.match(finalTabRules, /ticket-wallet-view-switcher button,[\s\S]*?height: 32px;\s*padding: 5px 8px 3px/);
  assert.match(finalTabRules, /ticket-wallet-filter-scroll \.ticket-wallet-category,[\s\S]*?height: 32px;\s*padding: 5px 10px 3px/);
  assert.match(finalTabRules, /page-swipe-nav-indicator \{\s*background: var\(--ink\)/);
  assert.match(finalTabRules, /@media \(prefers-reduced-motion: reduce\)[\s\S]*?transition: none !important/);
  assert.match(finalTabRules, /@media \(max-width: 760px\)[\s\S]*?ticket-wallet-category-bar \{\s*display: flex;\s*flex-wrap: wrap;[\s\S]*?width: 100%;\s*height: auto;\s*min-width: 0/);
  assert.match(finalTabRules, /ticket-wallet-filter-scroll \{\s*display: block;\s*width: 100%;\s*height: auto;\s*min-width: 0;\s*padding: 0;\s*overflow: visible/);
  assert.match(finalTabRules, /ticket-wallet-page-head:has\(\.ticket-wallet-view-switcher \[data-ticket-wallet-view/);
  assert.match(css, /#workspace\[data-tool="mine"\] \.ticket-wallet-page \.ticket-wallet-filter-scroll \.ticket-wallet-category,[\s\S]*?ticket-wallet-category:hover \{\s*color: var\(--muted\);\s*background-color: transparent/);
  assert.match(neutralThemeRules, /ticket-wallet-filter-scroll \.ticket-wallet-category\.active::after \{\s*background-color: var\(--ink\)/);
  assert.match(neutralThemeRules, /ticket-wallet-filter-empty \{\s*color: var\(--ink\);\s*border-color: var\(--line\);\s*background-color: color-mix\(in srgb, var\(--panel\) 96%, var\(--ink\)\)/);
  assert.match(neutralThemeRules, /ticket-wallet-filter-empty > span \{\s*color: var\(--muted\)/);
  assert.doesNotMatch(neutralThemeRules, /var\(--primary\)/);
  assert.match(index, /app\.js\?v=2\.18\.1324/);
  assert.match(index, /page-surface-flat\.css\?v=1\.0\.329/);
  assert.match(serviceWorker, /const CACHE = 'onebox-v1649'/);
  assert.match(serviceWorker, /app\.js\?v=2\.18\.1324/);
  assert.match(serviceWorker, /page-surface-flat\.css\?v=1\.0\.329/);
});

test('ticket detail is one swipeable editor, exits from blank space or pull-down, and has no close button', () => {
  const app = read('dist/app.js');
  const surface = read('dist/page-surface-flat.css');
  const markup = app.match(/function ticketWalletDetailMarkup\([\s\S]*?\n\}/)?.[0] || '';
  const stack = app.match(/function ticketWalletStackMarkup\([\s\S]*?\n\}/)?.[0] || '';
  const walletRenderer = app.match(/function renderTicketWallet\([\s\S]*?\n\}/)?.[0] || '';
  const open = app.match(/function openTicketWalletCardDetail\([\s\S]*?\n\}/)?.[0] || '';
  const transition = app.match(/function ticketWalletRunCardTransition\([\s\S]*?\n\}/)?.[0] || '';
  const close = app.match(/function returnTicketWalletToPack\([\s\S]*?\n\}/)?.[0] || '';
  const vertical = app.match(/function finishTicketWalletVerticalGesture\([\s\S]*?\n\}/)?.[0] || '';
  const horizontal = app.match(/function finishTicketWalletHorizontalGesture\([\s\S]*?\n\}/)?.[0] || '';
  const deletion = app.match(/function deleteTicketWalletRecord\([\s\S]*?\n\}/)?.[0] || '';

  assert.match(markup, /ticket-wallet-detail-sheet/);
  assert.match(markup, /ticket-wallet-detail-backdrop/);
  assert.match(markup, /ticket-wallet-detail-delete-action/);
  assert.match(markup, /ticket-wallet-detail-swipe-content swipe-content/);
  assert.match(markup, /ticket-wallet-detail-card-shell[\s\S]*ticketWalletDetailInfoMarkup\(record\)/);
  assert.match(markup, /data-ticket-wallet-detail-id="' \+ id/);
  assert.doesNotMatch(markup, /ticket-wallet-detail-page-close|ticket-wallet-detail-close-row|data-ticket-wallet-clear-selection|LUCIDE_X_MARKUP/);
  assert.match(markup, /role=\"dialog\" aria-modal=\"true\"/);
  assert.doesNotMatch(markup, /ticket-wallet-return-pack/);
  assert.match(stack, /return ticketWalletDateGroupedPackMarkup\(records\)/);
  assert.match(walletRenderer, /selectedTicket \? ticketWalletDetailMarkup\(selectedTicket\)/);
  assert.match(app, /data-swipe-row data-ticket-wallet-detail-swipe="true"/);
  assert.match(vertical, /gesture\.detailBlank \|\| gesture\.row\?\.hasAttribute\('data-ticket-wallet-detail-swipe'\)/);
  assert.match(vertical, /gesture\.dy > 56[\s\S]*?returnTicketWalletToPack\(true\)/);
  assert.match(open, /ticketWalletDetailMarkup\(record\)/);
  assert.match(open, /ticketWalletRunCardTransition\(detail, sourceCard, true, sourceRect\)/);
  assert.ok(open.indexOf('const sourceRect = sourceCard?.isConnected ? sourceCard.getBoundingClientRect() : null;') < open.indexOf('page.insertAdjacentHTML('));
  assert.match(close, /ticketWalletRunCardTransition\(detail, sourceCard, false\)/);
  assert.match(close, /deferTicketWalletNotesSaveUntilAfterTransition\(selectedId\)/);
  assert.doesNotMatch(close, /saveTicketWalletNotes\(selectedId\)/);
  assert.doesNotMatch(open + close + transition, /cloneNode|replaceWith|appendChild|requestAnimationFrame/);
  assert.match(transition, /sheet\.animate\(\{ transform: movement/);
  assert.match(transition, /info\.animate\(infoFrames, timing\)/);
  assert.match(transition, /const offset = ticketWalletTransformOffset\(start\)/);
  assert.match(transition, /const movement = opening \? \[packed, 'none'\] : \[start, packed\]/);
  assert.doesNotMatch(transition, /backdrop\.animate|clipPath|clip-path|reverseFrames/);
  assert.match(transition, /sourceCard\.classList\.add\('ticket-wallet-transition-source'\)/);
  assert.match(transition, /animation\.reverse\(\)/);
  assert.match(transition, /scheduleTicketWalletNotesDeferredPersist\(closingId\)/);
  assert.match(transition, /prefers-reduced-motion/);
  assert.match(transition, /detail\.remove\(\)/);
  assert.match(horizontal, /classList\.toggle\('ticket-wallet-detail-delete-revealed', shouldOpen\)/);
  assert.match(horizontal, /if \(gesture\?\.detailBlank\)/);
  assert.match(app, /function updateTicketWalletDetailSwipeGesture\([\s\S]*?ticket-wallet-detail-swipe-offset/);
  assert.match(app, /detailSwipeWasOpen: detailSwipe && row\.classList\.contains/);
  assert.match(app, /ticketWalletId: detailSwipe \? row\.dataset\.ticketWalletDetailId/);
  assert.match(app, /ticketDetailBackdrop && event\.target === ticketDetailBackdrop[\s\S]*?returnTicketWalletToPack\(true\)/);
  assert.match(surface, /ticket-wallet-detail-row\.ticket-wallet-detail-delete-revealed > \.swipe-content \{\s*transform: translateX\(-78px\)/);
  assert.match(surface, /ticket-wallet-detail-delete-action \{[\s\S]*?inset: 0 0 0 auto/);
  assert.match(surface, /ticket-wallet-detail-row \{\s*overflow: hidden !important/);
  assert.match(surface, /ticket-wallet-detail-delete-action \{[\s\S]*?visibility: hidden/);
  assert.match(surface, /ticket-wallet-detail-delete-revealed \.ticket-wallet-detail-delete-action \{\s*visibility: visible/);
  assert.match(surface, /ticket-wallet-detail-delete-action button \{[\s\S]*?height: 100%/);
  assert.match(surface, /ticket-wallet-page \.ticket-wallet-detail-view \{[\s\S]*?position: fixed !important;[\s\S]*?background: transparent !important/);
  assert.match(surface, /ticket-wallet-detail-backdrop \{[\s\S]*?position: absolute;[\s\S]*?opacity: 1/);
  assert.doesNotMatch(surface.match(/ticket-wallet-detail-backdrop \{[\s\S]*?\n\}/)?.[0] || '', /will-change: opacity/);
  assert.match(surface, /ticket-wallet-page \.ticket-wallet-detail-row \{\s*transition: none !important/);
  assert.match(surface, /ticket-wallet-detail-sheet \{[\s\S]*?transform-origin: top left;\s*animation: none/);
  assert.doesNotMatch(surface, /ticket-wallet-card-transition-portal|ticket-wallet-detail-info-enter/);
  assert.doesNotMatch(surface, /ticket-wallet-page:has\(\.ticket-wallet-detail-view\) \.ticket-wallet-page-head \{\s*display: none/);
  assert.match(surface, /ticket-wallet-detail-sheet \{[\s\S]*?width: min\(100%, var\(--ticket-editor-width, 648px\)\) !important/);
  assert.match(surface, /ticket-wallet-detail-info \{[\s\S]*?left: auto !important;[\s\S]*?width: 100%/);
  const finalDetailRules = surface.slice(surface.lastIndexOf('/* Keep ticket editing controls and attachment actions inside the visible card bounds. */'));
  assert.match(finalDetailRules, /--ticket-wallet-detail-swipe-offset: -78px/);
  assert.match(finalDetailRules, /ticket-wallet-detail-delete-action \{\s*top: -1px;\s*right: -1px;\s*bottom: -1px;[\s\S]*?height: auto/);
  assert.match(finalDetailRules, /ticket-wallet-detail-row > \.swipe-content \{[\s\S]*?width: 100%;[\s\S]*?transform: translate3d/);
  assert.match(surface, /ticket-wallet-detail-row \{[\s\S]*?border: 1px solid var\(--line\) !important;[\s\S]*?border-radius: 18px !important/);
  const editorSurfaceRules = surface.slice(surface.lastIndexOf('/* Blend the ticket face into its editing surface without adding another frame. */'));
  assert.match(editorSurfaceRules, /--ticket-wallet-editor-surface: color-mix\(in srgb, var\(--bg\) 92%, var\(--ink\)\)/);
  assert.match(editorSurfaceRules, /ticket-wallet-detail-sheet \{\s*box-shadow: 0 12px 32px rgba\(0, 0, 0, \.2\) !important/);
  assert.match(editorSurfaceRules, /ticket-wallet-detail-info \{[\s\S]*?background: linear-gradient\(180deg, var\(--panel\) 0, var\(--ticket-wallet-editor-surface\) 26px\) !important/);
  assert.match(editorSurfaceRules, /ticket-wallet-detail-info \.ticket-wallet-notes-panel \{[\s\S]*?background: transparent !important/);
  assert.match(editorSurfaceRules, /ticket-wallet-detail-row :is\([\s\S]*?box-shadow: 0 2px 7px rgba\(0, 0, 0, \.12\) !important/);
  assert.match(editorSurfaceRules, /ticket-wallet-notes-compose \.ticket-wallet-notes-editor \{[\s\S]*?min-height: 88px !important/);
  assert.match(editorSurfaceRules, /ticket-wallet-notes-compose \.ticket-wallet-notes-attachment \{[\s\S]*?padding: 6px 12px 8px !important/);
  assert.match(surface, /ticket-wallet-detail-info \.ticket-wallet-notes-panel \{[\s\S]*?border-top: 0 !important/);
  assert.match(finalDetailRules, /ticket-wallet-detail-info \{\s*border-radius: 0 !important/);
  assert.match(finalDetailRules, /ticket-wallet-notes-compose \{[\s\S]*?border: 0 !important;[\s\S]*?border-radius: 0 !important/);
  assert.match(finalDetailRules, /ticket-wallet-detail-dragging > \.swipe-content \{\s*transition: none !important/);
  assert.match(finalDetailRules, /ticket-wallet-detail-delete-action button \{[\s\S]*?background: var\(--danger, #d95353\) !important;[\s\S]*?color: #fff !important/);
  assert.match(finalDetailRules, /ticket-wallet-notes-compose \.ticket-wallet-notes-attachment \{[\s\S]*?border-top: 0 !important/);
  assert.match(finalDetailRules, /ticket-wallet-inline-editor:focus-visible \{[\s\S]*?background-color: transparent !important/);
  assert.match(app, /function updateTicketWalletDetailPullGesture\([\s\S]*?sheet\.style\.transform = 'translate3d\(0,'/);
  assert.match(deletion, /window\.confirm\(t\('ticketWalletDeleteConfirm'\)\)/);
  assert.match(deletion, /state\.ticketWallet = state\.ticketWallet\.filter/);
});

test('ticket notes are always editable and save automatically while attachments stay available', () => {
  const app = read('dist/app.js');
  const markup = app.match(/function ticketWalletDetailInfoMarkup\([\s\S]*?\n\}/)?.[0] || '';
  const save = app.match(/function saveTicketWalletNotes\([\s\S]*?\n\}/)?.[0] || '';
  const autosave = app.match(/function queueTicketWalletNotesAutosave\([\s\S]*?\n\}/)?.[0] || '';

  assert.match(markup, /data-ticket-wallet-notes-editor="' \+ id/);
  assert.match(markup, /data-ticket-wallet-notes-attach/);
  assert.match(markup, /data-ticket-wallet-original/);
  assert.match(markup, /data-ticket-wallet-attachment-delete/);
  assert.match(markup, /ticket-wallet-notes-attachment-thumb-action" data-ticket-wallet-notes-attach/);
  assert.match(markup, /ticket-wallet-notes-attachment-replace" data-ticket-wallet-notes-attach/);
  assert.doesNotMatch(markup, /ticket-wallet-notes-attachment-open/);
  assert.doesNotMatch(markup, /ticket-wallet-notes-edit-actions/);
  assert.doesNotMatch(markup, /data-ticket-wallet-notes-save|data-ticket-wallet-notes-cancel|data-ticket-wallet-notes="/);
  assert.match(autosave, /window\.setTimeout\([\s\S]*?480\)/);
  assert.match(app, /workspace\.addEventListener\('input',[\s\S]*?queueTicketWalletNotesAutosave/);
  assert.match(app, /workspace\.addEventListener\('focusout',[\s\S]*?saveTicketWalletNotes/);
  assert.match(app, /window\.addEventListener\('pagehide'[\s\S]*?saveTicketWalletNotes/);
  assert.match(save, /saveTicketWallet\(\)/);
  assert.match(app, /function returnTicketWalletToPack\([\s\S]*?deferTicketWalletNotesSaveUntilAfterTransition\(selectedId\)/);
  assert.doesNotMatch(markup, /ticket-wallet-notes-heading/);
  const replaceButton = markup.match(/class="ticket-wallet-notes-attachment-replace"[\s\S]*?<\/button>/)?.[0] || '';
  assert.match(replaceButton, /aria-label="' \+ escapeHtml\(attachmentActionLabel\)/);
  assert.doesNotMatch(replaceButton, /<span>/);
});

test('original attachment preview controls have no visible outline', () => {
  const style = read('dist/style.css');
  const originalPreview = style.slice(style.indexOf('#ticketWalletOriginalDialog .ticket-wallet-original-dialog-head > div'), style.indexOf('#ticketWalletOriginalDialog .ticket-wallet-original-dialog-body'));

  assert.match(originalPreview, /ticket-wallet-original-dialog-head > div \{[\s\S]*?border: 0;/);
  assert.match(originalPreview, /ticket-wallet-original-dialog-head \.icon-btn \{[\s\S]*?border: 0;/);
  assert.doesNotMatch(originalPreview, /border:\s*1px solid rgba\(255, 255, 255/);
});

test('ticket editor left swipe reveals delete on the right and right swipe closes it', () => {
  const app = read('dist/app.js');
  const updateSource = app.match(/function updateTicketWalletDetailSwipeGesture\([\s\S]*?\n\}/)?.[0] || '';
  const finishSource = app.match(/function finishTicketWalletHorizontalGesture\([\s\S]*?\n\}/)?.[0] || '';
  const context = { Date, swipeSuppressClickUntil: 0 };
  vm.runInNewContext(updateSource + '\n' + finishSource, context);

  const makeRow = (open = false) => {
    const classes = new Set(open ? ['ticket-wallet-detail-delete-revealed'] : []);
    const properties = new Map();
    return {
      classes,
      hasAttribute: (name) => name === 'data-ticket-wallet-detail-swipe',
      classList: {
        add: (name) => classes.add(name),
        remove: (name) => classes.delete(name),
        contains: (name) => classes.has(name),
        toggle: (name, force) => {
          if (force) classes.add(name);
          else classes.delete(name);
          return Boolean(force);
        },
      },
      style: {
        setProperty: (name, value) => properties.set(name, value),
        removeProperty: (name) => properties.delete(name),
        properties,
      },
    };
  };

  const closedRow = makeRow();
  const leftDrag = { row: closedRow, dx: -46, dy: 0, detailSwipeWasOpen: false };
  assert.equal(context.updateTicketWalletDetailSwipeGesture(leftDrag), true);
  assert.equal(closedRow.style.properties.get('--ticket-wallet-detail-swipe-offset'), '-46.0px');
  assert.equal(context.finishTicketWalletHorizontalGesture(leftDrag), true);
  assert.equal(closedRow.classList.contains('ticket-wallet-detail-delete-revealed'), true);

  const openRow = makeRow(true);
  const rightDrag = { row: openRow, dx: 42, dy: 0, detailSwipeWasOpen: true };
  assert.equal(context.updateTicketWalletDetailSwipeGesture(rightDrag), true);
  assert.equal(openRow.style.properties.get('--ticket-wallet-detail-swipe-offset'), '-36.0px');
  assert.equal(context.finishTicketWalletHorizontalGesture(rightDrag), true);
  assert.equal(openRow.classList.contains('ticket-wallet-detail-delete-revealed'), false);
});

test('ticket transition reuses one measured source position without resetting the gesture transform', () => {
  const fn = read('dist/app.js').match(/function ticketWalletTransformOffset\([\s\S]*?\n\}/)[0];
  const offset = vm.runInNewContext('(' + fn + ')');
  assert.deepEqual(JSON.parse(JSON.stringify(offset('none'))), { x: 0, y: 0 });
  assert.deepEqual(JSON.parse(JSON.stringify(offset('matrix(1, 0, 0, 1, 18, 42)'))), { x: 18, y: 42 });
  assert.deepEqual(JSON.parse(JSON.stringify(offset('matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 6, 75, 0, 1)'))), { x: 6, y: 75 });
});
