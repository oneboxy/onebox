const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = (name) => fs.readFileSync(path.join(root, 'dist', name), 'utf8');

test('PC current-time control aligns with the date underline end', () => {
  const frame = read('timestamp-input-output-frame.js');

  assert.match(frame, /@media\(min-width:761px\)\{[\s\S]*?--dev-timestamp-input-width:220px;--dev-timestamp-input-indent:20px/);
  assert.match(frame, /\.dev-timestamp-title-row\{grid-column:1!important;grid-row:1!important;width:calc\(var\(--dev-timestamp-input-width\) \+ var\(--dev-timestamp-input-indent\)\)!important;max-width:calc\(var\(--dev-timestamp-input-width\) \+ var\(--dev-timestamp-input-indent\)\)!important\}/);
  assert.match(frame, /\.dev-timestamp-now-control\{margin-left:auto!important\}/);
  assert.match(frame, /\.dev-timestamp-bidirectional-fields\{[^}]*width:var\(--dev-timestamp-input-width\)!important;[^}]*margin:0 0 0 var\(--dev-timestamp-input-indent\)!important\}/);
});

test('current-time and seconds icons are distinct', () => {
  const frame = read('timestamp-input-output-frame.js');
  const unit = read('timestamp-date-time-control.js');
  const nowSvg = frame.match(/nowButton\.innerHTML = '([^']+)'/)?.[1];
  const unitSvg = unit.match(/unitIcon\.innerHTML = '([^']+)'/)?.[1];

  assert.ok(nowSvg);
  assert.ok(unitSvg);
  assert.notEqual(nowSvg, unitSvg);
  assert.match(nowSvg, /<circle cx="12" cy="12" r="3"\/>/);
  assert.match(unitSvg, /<circle cx="12" cy="12" r="8\.25"\/>/);
});

test('timestamp asset, app, and service-worker cache versions match', () => {
  const app = read('app.js');
  const index = read('index.html');
  const sw = read('sw.js');

  assert.match(app, /const APP_VERSION = '2\.18\.1195'/);
  assert.match(index, /app\.js\?v=2\.18\.1195/);
  assert.match(sw, /app\.js\?v=2\.18\.1195/);
  assert.match(index, /timestamp-input-output-frame\.js\?v=2\.18\.952/);
  assert.match(sw, /timestamp-input-output-frame\.js\?v=2\.18\.952/);
  assert.match(sw, /const CACHE = 'onebox-v1467'/);
});
