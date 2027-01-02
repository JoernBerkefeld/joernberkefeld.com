'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

test('CMS project card says what the tool is not and names no version', () => {
    const page = fs.readFileSync(path.join(__dirname, '..', 'index.md'), 'utf8');
    const card = page.split('sf-plugin-cms</div>')[1]?.split('<div class="project-tags">')[0];
    assert.ok(card, 'the page has a card for sf-plugin-cms');
    assert.match(card, /not a (?:complete )?(?:CMS )?backup or migration tool/i);
    assert.doesNotMatch(card, /\d+\.\d+\.\d+|unreleased/i);
});
