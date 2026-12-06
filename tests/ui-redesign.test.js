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

test('mobile navigation has five primary positions and retains all 15 routes', () => {
  const html = read('index.html');
  const navStart = html.indexOf('<nav class="bottom-nav"');
  const navEnd = html.indexOf('</nav>', navStart);
  assert.ok(navStart >= 0 && navEnd > navStart, 'mobile navigation exists');
  const navMarkup = html.slice(navStart, navEnd);
  const moreIndex = navMarkup.indexOf('<details class="nav-more">');
  assert.ok(moreIndex > 0, 'More menu exists');
  const primaryNav = navMarkup.slice(0, moreIndex);
  const directLinks = [...primaryNav.matchAll(/<a\s+href=/g)];
  assert.equal(directLinks.length, 4, 'four direct destinations plus the More menu make five positions');
  const routes = [...html.matchAll(/data-route="([^"]+)"/g)].map(match => match[1]);
  const unique = new Set(routes);
  for (const route of ['overview','agents','projects','virtual-office','outputs','business-intelligence','approvals','knowledge','notifications','activity','automation','ceo-control','agent-memory','backup','settings']) {
    assert.ok(unique.has(route), 'missing route: ' + route);
  }
});

test('redesign markup and service worker contain no escaped newline artifacts', () => {
  const html = read('index.html');
  const worker = read('sw.js');
  const escapedNewline = String.fromCharCode(92) + 'n';
  assert.ok(!html.includes(escapedNewline));
  assert.ok(!worker.includes(escapedNewline));
  assert.ok(worker.includes('adc-hq-shell-v05-liquid-glass-resort'));
});
