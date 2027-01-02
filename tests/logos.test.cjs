'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');

const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.md'), 'utf8');

const logos = {
  'eslint-plugin-mcdev': 'eslint-plugin-mcdev.svg',
  'MCP Server for mcdev': 'mcp-server-mcdev.svg',
  'MCP Server for SFMC': 'mcp-server-sfmc.svg',
  'MSO Conditionals': 'mso-conditionals.svg',
  'eslint-plugin-mso-email': 'eslint-plugin-mso-email.svg',
  'eslint-plugin-sfmc': 'eslint-plugin-sfmc.svg',
  'prettier-plugin-sfmc': 'prettier-plugin-sfmc.svg',
  'SFMC DevTools Pipeline Builder': 'pipeline-builder.svg',
  'SQL Converter': 'sql-converter.svg',
  'SFMC UX Tools': 'sfmc-ux-tools.svg',
  mcdev: 'mcdev.png',
  'SFMC DevTools for VS Code': 'mcdev.png',
  'sfmc-dataloader': 'data-loader.svg',
  'SFMC Data Loader for VS Code': 'data-loader.svg',
  'SFMC Data Loader App': 'data-loader.svg',
  'SFMC Language for VS Code': 'language-service.svg',
  'SFMC Extension Pack': 'sfmc-extension-pack.png',
  'SFMC Extension Pack (Expanded)': 'sfmc-extension-pack-expanded.png',
};

for (const [title, file] of Object.entries(logos)) {
  test(`${title} shows its own logo`, () => {
    const line = html.split('\n').find((one) => one.includes(`>${title}</div>`));
    assert.match(line, new RegExp(`class="project-logo" src="[^"]*/assets/img/logos/${file.replace('.', '\\.')}'`));
    assert.ok(fs.existsSync(path.join(root, 'assets', 'img', 'logos', file)));
  });
}
