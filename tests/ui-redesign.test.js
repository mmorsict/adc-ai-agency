const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');

test('clear liquid glass stylesheet is loaded and precached', () => {
  const html = read('index.html');
  const worker = read('sw.js');
  const css = read('ui-redesign.css');
  assert.ok(html.includes('href="./ui-redesign.css"'));
  assert.ok(worker.includes("'./ui-redesign.css'"));
  for (const token of ['#101820', '#354B60', '#7394AC', '#B8D0DE', '#F0F5F7', '"Helvetica Neue"', 'backdrop-filter:blur']) {
    assert.ok(css.includes(token), 'missing design token: ' + token);
  }
});

test('mobile navigation exposes exactly five groups and keeps Profile inside Settings', () => {
  const html = read('index.html');
  const navStart = html.indexOf('<nav class="bottom-nav"');
  const navEnd = html.indexOf('</nav>', navStart);
  assert.ok(navStart >= 0 && navEnd > navStart, 'mobile navigation exists');
  const navMarkup = html.slice(navStart, navEnd);
  const categories = [...navMarkup.matchAll(/data-category="([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(categories, ['home','projects','business','agents','settings']);
  assert.equal((navMarkup.match(/<a\s/g) || []).length, 5, 'exactly five primary navigation links');
  const sidebarStart = html.indexOf('<nav id="sideNav"');
  const sidebarEnd = html.indexOf('</nav>', sidebarStart);
  const sidebar = html.slice(sidebarStart, sidebarEnd);
  const profileIndex = sidebar.indexOf('data-route="profile"');
  const settingsIndex = sidebar.indexOf('SETTINGS');
  assert.ok(profileIndex > settingsIndex, 'Profile is nested in Settings group');
  assert.equal((sidebar.match(/data-route="profile"/g) || []).length, 1, 'Profile appears once');
  assert.ok(!navMarkup.includes('Profile'), 'Profile is not a top-level category');
  const routes = [...html.matchAll(/data-route="([^"]+)"/g)].map(match => match[1]);
  for (const route of ['overview','agents','projects','virtual-office','outputs','business-intelligence','approvals','knowledge','notifications','activity','automation','ceo-control','agent-memory','backup','settings','profile']) {
    assert.ok(routes.includes(route), 'missing route: ' + route);
  }
});

test('each category keeps its module destinations accessible through compact subnavigation', () => {
  const app = read('app.js');
  const css = read('ui-redesign.css');
  assert.ok(app.includes('function renderCategorySubnav(route)'));
  assert.ok(app.includes('renderCategorySubnav(route) + renderer()'));
  for (const group of ['home','projects','business','agents','settings']) {
    assert.ok(app.includes(group + ': [['), 'missing subnavigation group: ' + group);
  }
  assert.ok(css.includes('.category-subnav'));
  assert.ok(css.includes('overflow-x:auto'));
});

test('redesign markup and service worker contain no escaped newline artifacts', () => {
  const html = read('index.html');
  const worker = read('sw.js');
  const escapedNewline = String.fromCharCode(92) + 'n';
  assert.ok(!html.includes(escapedNewline));
  assert.ok(!worker.includes(escapedNewline));
  assert.ok(worker.includes('adc-hq-shell-v06-five-groups-profile-settings'));
});
