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

test('home feed category progress updates do not rerender the whole workspace', () => {
  const progress = app.match(/function updateHomeFeedProgress\([\s\S]*?\n\}/);
  assert.ok(progress, 'category progress updater should exist');
  assert.doesNotMatch(progress[0], /\brender\(/);
  assert.match(progress[0], /queueHomeFeedCachePersistence\(\)/);
});

test('home rerenders reuse media nodes for the same article and thumbnail', () => {
  const helper = app.match(/function renderWorkspaceMarkup\(markup, preserveHomeFeedImages = false\) \{[\s\S]*?\n\}/);
  assert.ok(helper, 'workspace renderer should exist');

  const makeArticle = (id, imageUrl) => {
    const article = { dataset: { feedId: id }, media: null };
    const image = { dataset: { fallback: imageUrl } };
    const media = {
      querySelector(selector) { return selector === '.feed-item-image' ? image : null; },
      replaceWith(replacement) { article.media = replacement; },
    };
    article.media = media;
    article.querySelector = (selector) => selector === '.feed-item-media' ? article.media : null;
    return article;
  };

  const stableMedia = makeArticle('stable', 'https://img.example/stable.jpg').media;
  const changedMedia = makeArticle('changed', 'https://img.example/old.jpg').media;
  const nextArticles = [
    makeArticle('stable', 'https://img.example/stable.jpg'),
    makeArticle('changed', 'https://img.example/new.jpg'),
    makeArticle('new', 'https://img.example/new-item.jpg'),
  ];
  const template = { content: { articles: nextArticles, querySelectorAll() { return this.articles; } } };
  Object.defineProperty(template, 'innerHTML', { set() {} });
  const workspace = {
    articles: [makeArticle('stable', 'https://img.example/stable.jpg'), makeArticle('changed', 'https://img.example/old.jpg')],
    querySelectorAll() { return this.articles; },
    replaceChildren(content) { this.articles = content.articles; },
  };
  workspace.articles[0].media = stableMedia;
  workspace.articles[1].media = changedMedia;

  const context = vm.createContext({ workspace, document: { createElement: () => template } });
  vm.runInContext(helper[0] + '\nrenderWorkspaceMarkup("next", true);', context);

  assert.equal(workspace.articles[0].media, stableMedia, 'unchanged thumbnail node should survive rerender');
  assert.notEqual(workspace.articles[1].media, changedMedia, 'changed thumbnail should get a new node');
  assert.equal(workspace.articles.length, 3, 'new feed items should still be rendered');
});

test('Journey view click handler no longer shadows the browser history binding', () => {
  assert.match(app, /const historyExpressionButton = event\.target\.closest\('\[data-history-expression\]'\)/);
});

test('updated app bundle passes JavaScript syntax checking', () => {
  assert.doesNotThrow(() => new vm.Script(app, { filename: 'app.js' }));
  const serviceWorker = read('dist/sw.js');
  const appAsset = html.match(/app\.js\?v=([\d.]+)/)?.[1];
  assert.match(serviceWorker, /const CACHE = 'onebox-v\d+'/);
  assert.ok(appAsset, 'index should reference a versioned app bundle');
  assert.match(serviceWorker, new RegExp('app\\.js\\?v=' + appAsset));
});
