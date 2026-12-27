'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.md'), 'utf8');

const intros = {
  'SFMC Language for VS Code': 'uxhDgfQoBLk',
  'SFMC DevTools Pipeline Builder': 'gUvLH2na0rU',
  'SFMC Data Loader for VS Code': 'AUb4JDuerQo',
  'SFMC Data Loader App': 'I2UjbzWN8Mo',
};

for (const [title, id] of Object.entries(intros)) {
  test(`${title} links its own intro video`, () => {
    const card = html
      .split('<div class="project-card">')
      .find((part) => part.includes(`<div class="project-title">${title}</div>`));
    assert.deepEqual(card.match(/youtu\.be\/[\w-]{11}/g), [`youtu.be/${id}`]);
  });
}
