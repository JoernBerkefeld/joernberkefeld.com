'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.md'), 'utf8');

const intros = {
  'SFMC UX Tools': 'LCsn408UYbo',
  'SFMC Language for VS Code': 'uxhDgfQoBLk',
  'SFMC DevTools for VS Code': 'YQCxPBjdqgU',
  'SFMC DevTools Pipeline Builder': 'BqrYGxUM00A',
  'SFMC Data Loader for VS Code': 'AUb4JDuerQo',
  'SFMC Data Loader App': 'I2UjbzWN8Mo',
  'MCP Server for mcdev': 'q44tv3qcRAg',
  'MCP Server for SFMC': 'V54HeK2t0sQ',
  'eslint-plugin-mcdev': '7lgQRQnp7oE',
  'eslint-plugin-sfmc': '540jJuzC0Zo',
  'prettier-plugin-sfmc': 'R1bzY8N77xI',
  'MSO Conditionals': 'YI4Pvj_IZFo',
};

for (const [title, id] of Object.entries(intros)) {
  test(`${title} shows its own intro video`, () => {
    const card = html
      .split('<div class="project-card"')
      .find((part) => part.split('</div>')[0].endsWith(`>${title}`));
    const covers = [...card.matchAll(/video-cover\.html id="([\w-]{11})" title="[^"]+" image="([^"]+)"/g)];
    assert.deepEqual(covers.map((cover) => cover[1]), [id]);
    assert.ok(fs.existsSync(path.join(__dirname, '..', 'assets', 'img', 'videos', covers[0][2])));
  });
}

test('the buttons at the top link the YouTube channel', () => {
  const buttons = html.split('<div class="hero-cta">')[1].split('</div>')[0];
  assert.match(buttons, /href="https:\/\/www\.youtube\.com\/@JoernBerkefeld"/);
});

test('the header links the YouTube channel, left of GitHub and LinkedIn', () => {
  const header = fs.readFileSync(path.join(__dirname, '..', '_includes', 'header.html'), 'utf8');
  const icons = [...header.matchAll(/href="([^"]+)" class="[^"]*--icon"[^>]*aria-label="([^"]+)"/g)];
  assert.deepEqual(icons.map((icon) => icon[2]), ['YouTube', 'GitHub', 'LinkedIn']);
  assert.equal(icons[0][1], 'https://www.youtube.com/@JoernBerkefeld');
});

test('YouTube is only loaded by the click handler', () => {
  const root = path.join(__dirname, '..');
  const include = fs.readFileSync(path.join(root, '_includes', 'video-cover.html'), 'utf8');
  assert.doesNotMatch(include + html, /<iframe|ytimg|youtube-nocookie/);
  assert.match(fs.readFileSync(path.join(root, 'assets', 'js', 'video.js'), 'utf8'), /youtube-nocookie\.com\/embed/);
});
