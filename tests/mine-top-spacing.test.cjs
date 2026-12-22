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

test('Mine route applies the header-only top reserve directly at runtime', () => {
  assert.ok(app.includes("const pageMain = workspace.closest('main');"));
  assert.ok(app.includes("pageMain.style.setProperty('padding-top', 'var(--app-header-height)', 'important')"));
  assert.ok(app.includes("else pageMain.style.removeProperty('padding-top')"));
  assert.ok(app.includes("const APP_VERSION = '2.18.1261';"));
});

test('Mine top spacing reserves only the fixed app header', () => {
  assert.ok(css.includes('main:has(#workspace[data-tool="mine"]) {\n  padding-top: var(--app-header-height) !important;\n}'));
  assert.ok(css.includes('#workspace[data-tool="mine"] {\n  padding-top: 0 !important;\n}'));
});

test('the spacing override loads last and is included in the service worker shell', () => {
  const hrefs = [...index.matchAll(/<link rel="stylesheet" href="([^"]+)">/g)].map((match) => match[1]);
  assert.equal(hrefs.at(-1), 'mine-top-spacing.css?v=1.0.1');
  assert.ok(serviceWorker.includes("const CACHE = 'onebox-v1573'"));
  assert.ok(index.includes('app.js?v=2.18.1261'));
  assert.ok(serviceWorker.includes('app.js?v=2.18.1261'));
  assert.ok(serviceWorker.includes("'mine-top-spacing.css?v=1.0.1'"));
  assert.ok(serviceWorker.includes("'pet-account-levels.css?v=1.0.3', 'mine-top-spacing.css?v=1.0.1'"));
});
