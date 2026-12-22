'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const css = fs.readFileSync(path.join(root, 'dist/mine-top-spacing.css'), 'utf8');
const index = fs.readFileSync(path.join(root, 'dist/index.html'), 'utf8');
const serviceWorker = fs.readFileSync(path.join(root, 'dist/sw.js'), 'utf8');
const app = fs.readFileSync(path.join(root, 'dist/app.js'), 'utf8');

test('Mine route measures the header and syncs top spacing after viewport changes', () => {
  assert.ok(app.includes('function syncMineTopSpacing() {'));
  assert.ok(app.includes('appHeader?.getBoundingClientRect().height'));
  assert.ok(app.includes("state.section !== 'mine'"));
  assert.ok(app.includes("pageMain.style.removeProperty('padding-top')"));
  assert.ok(app.includes("window.addEventListener('resize', syncMineTopSpacing"));
  assert.ok(app.includes("window.visualViewport?.addEventListener('resize', syncMineTopSpacing"));
  assert.ok(app.includes('new ResizeObserver(syncMineTopSpacing)'));
  assert.ok(app.includes("const APP_VERSION = '2.18.1262';"));
});

test('Mine top spacing reserves only the fixed app header', () => {
  assert.ok(css.includes('main:has(#workspace[data-tool="mine"]) {\n  padding-top: var(--app-header-height) !important;\n}'));
  assert.ok(css.includes('#workspace[data-tool="mine"] {\n  padding-top: 0 !important;\n}'));
});

test('the spacing override loads last and is included in the service worker shell', () => {
  const hrefs = [...index.matchAll(/<link rel="stylesheet" href="([^"]+)">/g)].map((match) => match[1]);
  assert.equal(hrefs.at(-1), 'mine-top-spacing.css?v=1.0.1');
  assert.ok(serviceWorker.includes("const CACHE = 'onebox-v1574'"));
  assert.ok(index.includes('app.js?v=2.18.1262'));
  assert.ok(serviceWorker.includes('app.js?v=2.18.1262'));
  assert.ok(serviceWorker.includes("'mine-top-spacing.css?v=1.0.1'"));
  assert.ok(serviceWorker.includes("'pet-account-levels.css?v=1.0.3', 'mine-top-spacing.css?v=1.0.1'"));
});
