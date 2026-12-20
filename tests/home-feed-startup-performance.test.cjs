const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const app = fs.readFileSync(path.join(root, 'dist/app.js'), 'utf8');
const html = fs.readFileSync(path.join(root, 'dist/index.html'), 'utf8');
const read = (name) => fs.readFileSync(path.join(root, name), 'utf8');

test('startup uses the same route-neutral splash on every route', () => {
  assert.match(html, /class="app-boot-splash"/);
  assert.doesNotMatch(html, /app-boot-home|is-home-placeholder/);
  assert.doesNotMatch(html, /initialRoute/);
});

test('new users start on a visible feed and selecting a tab does not force-refresh it', () => {
  assert.match(app, /const initialHomeFeedDefaultSource = initialHomeFeedOrder\.find\(\(id\) => initialHomeFeedVisible\.includes\(id\)\)/);
  const selectSource = app.match(/function selectHomeFeedSource\(sourceId\) \{[\s\S]*?\n\}\nfunction setHomeTabVisibility/);
  assert.ok(selectSource, 'home feed tab handler should exist');
  assert.match(selectSource[0], /loadHomeFeeds\(false, sourceId, \{ foreground: true, retry: true \}\)/);
  assert.doesNotMatch(selectSource[0], /loadHomeFeeds\(true/);
});

test('fresh feed data survives app version changes and background prefetch stays serialized', () => {
  const sourceRefresh = app.match(/function homeFeedSourceNeedsRefresh\(source, now, force = false\) \{[\s\S]*?\n\}\nasync function fetchITHomeCategory/);
  assert.ok(sourceRefresh, 'feed freshness check should exist');
  const freshnessFunction = sourceRefresh[0].replace(/\nasync function fetchITHomeCategory[\s\S]*$/, '');
  const context = {
    RSS_REFRESH_INTERVAL: 120000,
    state: { homeFeed: { sources: { sample: { items: [{ id: 'cached' }], updatedAt: Date.now() - 1000 } } } },
    ithomeCategoriesForView: () => [{ id: 'latest' }],
  };
  vm.createContext(context);
  vm.runInContext(freshnessFunction, context);
  assert.equal(context.homeFeedSourceNeedsRefresh({ id: 'sample' }, Date.now()), false);
  assert.equal(context.homeFeedSourceNeedsRefresh({ id: 'sample' }, Date.now(), true), true);
  assert.match(app, /const HOME_FEED_PREFETCH_CONCURRENCY = 1/);
  assert.match(app, /homeFeedSources\(\);[\s\S]*?Math\.min\(HOME_FEED_PREFETCH_CONCURRENCY, sources\.length\)/);
  assert.match(app, /homeFeedRequestPromises\.set\('ithome', requestPromise\)/);
});

test('Journey view click handler no longer shadows the browser history binding', () => {
  assert.match(app, /const historyExpressionButton = event\.target\.closest\('\[data-history-expression\]'\)/);
});

test('updated app bundle passes JavaScript syntax checking', () => {
  assert.doesNotThrow(() => new vm.Script(app, { filename: 'app.js' }));
  assert.match(read('dist/sw.js'), /onebox-v1555/);
});
