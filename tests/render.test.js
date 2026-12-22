import assert from 'node:assert/strict';
import { test } from 'node:test';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server.js';
import { createServer } from 'vite';

test('renders every page', async () => {
  const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
  try {
    const { default: App } = await server.ssrLoadModule('/src/App.jsx');
    for (const [path, text] of [
      ['/', 'The future'],
      ['/courses', 'Frontend Development'],
      ['/teachers', 'Oleksandr Koval'],
      ['/about', 'A place for'],
      ['/contacts', 'Khreshchatyk'],
      ['/missing', '404'],
    ]) {
      const html = renderToString(React.createElement(StaticRouter, { location: path }, React.createElement(App)));
      assert.ok(html.includes(text), `${path} should contain ${text}`);
    }
  } finally {
    await server.close();
  }
});