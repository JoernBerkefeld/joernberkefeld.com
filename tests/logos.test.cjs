'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');

const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.md'), 'utf8');

const logos = {
  'eslint-plugin-mcdev': 'eslint-plugin-mcdev',
  'MCP Server for mcdev': 'mcp-server-mcdev',
  'MCP Server for SFMC': 'mcp-server-sfmc',
  'MSO Conditionals': 'mso-conditionals',
  'eslint-plugin-sfmc': 'eslint-plugin-sfmc',
  'prettier-plugin-sfmc': 'prettier-plugin-sfmc',
  'SFMC DevTools Pipeline Builder': 'pipeline-builder',
  'SQL Converter': 'sql-converter',
};

for (const [title, name] of Object.entries(logos)) {
  test(`${title} shows its own logo`, () => {
    const line = html.split('\n').find((one) => one.includes(`>${title}</div>`));
    assert.match(line, new RegExp(`class="project-logo" src="[^"]*/assets/img/logos/${name}\\.svg`));
    assert.ok(fs.existsSync(path.join(root, 'assets', 'img', 'logos', `${name}.svg`)));
  });
}
