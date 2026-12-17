const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = (name) => fs.readFileSync(path.join(root, 'dist', name), 'utf8');

test('Mine About row exposes a theme-aware update button without changing its navigation action', () => {
  const app = read('app.js');
  const css = read('page-surface-flat.css');
  const renderStart = app.indexOf('function renderMine()');
  const renderEnd = app.indexOf('\nfunction mineSubpageFrame', renderStart);
  assert.ok(renderStart >= 0 && renderEnd > renderStart, 'Mine renderer must exist');
  const render = app.slice(renderStart, renderEnd);
  const start = app.indexOf('const aboutVersionRow =');
  const end = app.indexOf('\n  return \'<div class="section-page mine-page"', start);
  assert.ok(start >= 0 && end > start, 'About row markup must exist');
  const row = app.slice(start, end);

  assert.match(render, /const updateBusy = state\.updateChecking \|\| state\.updateApplying/);
  assert.match(row, /class="mine-about-version-action"[^]*\+ updateAction/);
  assert.match(row, /class="mine-about-update-icon' \+ \(updateBusy \? ' is-spinning' : ''\)/);
  assert.match(row, /class="mine-about-update-icon'[^]*\+ updateAction/);
  assert.equal((row.match(/\+ updateAction/g) || []).length, 2, 'version text and icon must share the update action');
  assert.doesNotMatch(row, /updateProgress|update-progress-dots/, 'the Mine row must not show progress dots');
  assert.match(row, /M21 2v6h-6/, 'update control uses the single-arrow rotate icon');
  const navigation = row.slice(row.indexOf('mine-about-version-arrow'));
  assert.match(navigation, /data-open-agreement-page/);
  assert.doesNotMatch(navigation, /data-check-update|data-apply-update/);

  assert.match(css, /\.mine-about-update-icon\s*\{[^}]*border:\s*0[^}]*background:\s*transparent/s);
  assert.doesNotMatch(css, /\.mine-about-update-icon\s*\{[^}]*border:\s*1px solid/);
  assert.doesNotMatch(css, /\.mine-about-update-icon\s*\{[^}]*transition:|\.mine-about-update-icon:active/);
  assert.match(css, /\.mine-about-update-icon svg\s*\{[^}]*stroke:\s*currentColor/s);
  assert.match(css, /\.mine-about-version-row \.mine-update-copy\s*\{[^}]*align-items:\s*center/);
  assert.match(css, /\.mine-about-update-icon\s*\{[^}]*width:\s*18px/);
  assert.match(css, /\.mine-about-update-icon svg\s*\{[^}]*width:\s*12px/);
  assert.match(css, /\.mine-about-update-icon\.is-spinning svg\s*\{[^}]*animation:\s*mine-about-update-spin \.8s linear infinite/);
  assert.match(css, /@keyframes mine-about-update-spin\s*\{\s*to\s*\{\s*transform:\s*rotate\(360deg\)/);
});
