const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const read = (name) => fs.readFileSync(path.join(root, 'dist', name), 'utf8');
const app = read('app.js');
const styles = read('dev-json-workbench-clean.css');
const index = read('index.html');
const sw = read('sw.js');

test('floating dock bounds include the visible viewport and device safe areas', () => {
  const start = app.indexOf('function getDevToolFloatingBounds');
  const end = app.indexOf('function readDevToolFloatingSafeInsets', start);
  assert.ok(start >= 0 && end > start);

  const context = {
    window: {
      innerWidth: 320,
      innerHeight: 480,
      visualViewport: { offsetLeft: 5, offsetTop: 30, width: 300, height: 500 },
      matchMedia: () => ({ matches: true }),
    },
  };
  vm.runInNewContext(app.slice(start, end) + '\nglobalThis.boundsForTest = getDevToolFloatingBounds; globalThis.clampForTest = clampDevToolFloatingPosition;', context);
  const bounds = context.boundsForTest({ width: 44, height: 80 }, { top: 10, right: 5, bottom: 20, left: 3 });

  assert.deepEqual({ ...bounds }, { minLeft: 22, maxLeft: 242, minTop: 52, maxTop: 406 });
  assert.deepEqual({ ...context.clampForTest(-100, -100, bounds) }, { left: 22, top: 52 });
  assert.deepEqual({ ...context.clampForTest(1000, 1000, bounds) }, { left: 242, top: 406 });
});

test('floating dock drag coalesces pointer updates and flushes the final position', () => {
  const scheduleStart = app.indexOf('function scheduleDevToolFloatingDragPosition');
  const pointerMoveStart = app.indexOf("document.addEventListener('pointermove', (event) => {", scheduleStart);
  const pointerMoveEnd = app.indexOf('function finishDevToolFloatingDrag', pointerMoveStart);
  const finishEnd = app.indexOf("document.addEventListener('pointerup', finishDevToolFloatingDrag)", pointerMoveEnd);
  assert.ok(scheduleStart >= 0 && pointerMoveStart > scheduleStart && pointerMoveEnd > pointerMoveStart && finishEnd > pointerMoveEnd);

  const scheduling = app.slice(scheduleStart, pointerMoveStart);
  const pointerMove = app.slice(pointerMoveStart, pointerMoveEnd);
  const finish = app.slice(pointerMoveEnd, finishEnd);
  assert.match(scheduling, /requestAnimationFrame/);
  assert.match(pointerMove, /scheduleDevToolFloatingDragPosition\(drag\)/);
  assert.doesNotMatch(pointerMove, /getBoundingClientRect/);
  assert.match(finish, /cancelAnimationFrame/);
  assert.match(finish, /applyDevToolFloatingDragPosition\(drag\)/);
  assert.match(finish, /saveDevToolFloatingPosition\(drag\.nav\)/);
  assert.match(app, /visualViewport\?\.addEventListener\('resize', scheduleDevToolFloatingNavSync/);
});

test('JSON compare, JSON format, and text stats editors use the page theme surface', () => {
  assert.match(styles, /\.dev-workbench\.dev-json-format \.dev-format-editor,[\s\S]*?\.dev-workbench\.dev-json-compare \.dev-code-editor\.dev-compare-editor,[\s\S]*?\.dev-workbench\.dev-text-stats \.dev-text-editor\s*\{[^}]*background:\s*var\(--bg\) !important/s);
  assert.match(styles, /\.dev-workbench\.dev-json-format \.dev-format-editor \.dev-code-input\s*\{[^}]*background:\s*var\(--bg\) !important/s);
  assert.match(styles, /\.dev-json-format \.dev-code-input::placeholder,[\s\S]*?\.dev-json-compare \.dev-code-input::placeholder,[\s\S]*?\.dev-text-stats \.dev-text-editor::placeholder\s*\{[^}]*color:\s*var\(--muted\) !important/s);
});

test('developer asset and service worker versions are updated together', () => {
  assert.match(app, /const APP_VERSION = '2\.18\.1194'/);
  assert.match(index, /dev-json-workbench-clean\.css\?v=1\.0\.7/);
  assert.match(index, /app\.js\?v=2\.18\.1194/);
  assert.match(sw, /const CACHE = 'onebox-v1466'/);
  assert.match(sw, /dev-json-workbench-clean\.css\?v=1\.0\.7/);
  assert.match(sw, /app\.js\?v=2\.18\.1194/);
});
