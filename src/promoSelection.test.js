import assert from 'node:assert/strict';
import test from 'node:test';
import { DEFAULT_PROMO_ID, PROMOS } from './promos.js';
import { getPromoFromUrl } from './promoSelection.js';

test('chaque lien promo choisit son code et ses couleurs', () => {
  for (const [id, promo] of Object.entries(PROMOS)) {
    const selected = getPromoFromUrl(`http://localhost:5173/?promo=${id}`);
    assert.equal(selected.code, promo.code);
    assert.equal(selected.colors.primary, promo.colors.primary);
    assert.equal(selected.affiliateLink, promo.affiliateLink);
  }
  assert.equal(getPromoFromUrl('http://localhost:5173/?code=ENJ55').code, 'ENJ55');
  assert.equal(getPromoFromUrl('http://localhost:5173/vert-b2c3d4e5-f6a7-8901-bcde-f12345678901').code, '8A30');
  assert.equal(getPromoFromUrl('http://localhost:5173/#promo=PROMAX').code, 'PROMAX');
  assert.equal(getPromoFromUrl('http://localhost:5173/?promo=inconnu').id, DEFAULT_PROMO_ID);
});
