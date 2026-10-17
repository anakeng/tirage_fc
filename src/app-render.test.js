import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

test('la page React affiche le titre et les trois cartes', async () => {
  const previousWindow = globalThis.window;
  globalThis.window = { localStorage: { getItem: () => null } };
  const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' });

  try {
    const { default: App } = await server.ssrLoadModule('/src/App.jsx');
    const html = renderToString(React.createElement(App));
    assert.match(html, /Trois tirages\./);
    assert.match(html, /COMMENT ACTIVER SON COMPTE/);
    assert.doesNotMatch(html, /Prédictions de démonstration · aucun résultat garanti/);
    assert.match(html, /Emblème bleu avec une coche blanche/);
    assert.doesNotMatch(html, /MODE DÉMO/);
    assert.equal((html.match(/class="draw-card /g) || []).length, 3);
  } finally {
    await server.close();
    globalThis.window = previousWindow;
  }
});
