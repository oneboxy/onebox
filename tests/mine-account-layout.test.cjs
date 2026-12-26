const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = (name) => fs.readFileSync(path.join(root, 'dist', name), 'utf8');

test('Mine Account aligns profile details and keeps sync and logout controls restrained', () => {
  const app = read('app.js');
  const css = read('page-surface-flat.css');
  const start = app.indexOf('function renderAccountCloudSection(');
  const end = app.indexOf('\nfunction renderPetDialog(', start);
  assert.ok(start >= 0 && end > start, 'account renderer must exist');
  const renderer = app.slice(start, end);
  const finalAccountRules = css.slice(css.lastIndexOf('/* Account profile: keep identity on one baseline'));

  assert.match(renderer, /const currentLevelSummary = '<span class="account-cloud-current-points">'/);
  assert.match(renderer, /account-cloud-avatar-wrap[\s\S]*accountLevelBadge/);
  assert.match(renderer, /account-cloud-identity-details[\s\S]*account-cloud-username[\s\S]*currentLevelSummary/);
  assert.match(renderer, /account-cloud-actions[\s\S]*data-github-upload[\s\S]*data-github-download/);
  assert.doesNotMatch(renderer, /account-cloud-provider-row/);
  assert.match(finalAccountRules, /account-cloud-identity-details\s*\{[^}]*align-items: baseline;[^}]*gap: 8px/s);
  assert.match(finalAccountRules, /account-cloud-actions button\s*\{[^}]*background: transparent;[^}]*box-shadow: none/s);
  assert.match(finalAccountRules, /account-cloud-logout\s*\{[^}]*background: transparent;[^}]*color: var\(--muted\)/s);
});
