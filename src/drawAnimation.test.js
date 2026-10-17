import assert from 'node:assert/strict';
import test from 'node:test';
import { competitions } from './competitions.js';
import { DRAW_LOCK_MS, DRAW_PHASES, makeStagePreview, startSequentialDraw } from './drawAnimation.js';
import { generateDraws } from './predictions.js';

test('chaque événement dure au moins 10 secondes avant sa révélation', () => {
  const revealDelay = DRAW_PHASES.reduce((total, phase) => total + phase.duration + DRAW_LOCK_MS, 0);
  assert.ok(revealDelay >= 10000, `Révélation après ${revealDelay} ms`);
});

test('chaque championnat a son effectif complet et aucun club répété', () => {
  const expectedSizes = new Map([
    ['fc24-eng-4x4', 20], ['fc24-esp-4x4', 20], ['fc25-ita', 20],
    ['fc24-ger-4x4', 18], ['fc24-fra-4x4', 18],
    ['fc26-eng', 20], ['fc26-ger', 18], ['fc26-esp', 20],
  ]);
  for (const [id, size] of expectedSizes) {
    const competition = competitions.find((item) => item.id === id);
    assert.ok(competition, `Compétition manquante : ${id}`);
    assert.equal(competition.teams.length, size, id);
    assert.equal(new Set(competition.teams).size, size, id);
  }
});

test('les adversaires en rotation sont distincts et les valeurs verrouillées sont finales', () => {
  const draw = generateDraws(competitions)[0];
  for (let index = 0; index < 50; index += 1) {
    const preview = makeStagePreview(draw, competitions, 1);
    assert.notEqual(preview.home, preview.away);
    assert.ok(draw.competition.teams.includes(preview.home));
    assert.ok(draw.competition.teams.includes(preview.away));
  }
  assert.equal(makeStagePreview(draw, competitions, 0, true).competition.id, draw.competition.id);
  assert.equal(makeStagePreview(draw, competitions, 1, true).home, draw.home);
  assert.equal(makeStagePreview(draw, competitions, 2, true).condition, draw.condition);
});

test('le tirage finit les trois étapes du premier événement avant le deuxième', async () => {
  const events = [];
  const draws = generateDraws(competitions);
  let cancel;
  await new Promise((resolve, reject) => {
    const guard = setTimeout(() => reject(new Error('Tirage trop long')), 2000);
    cancel = startSequentialDraw({
      draws,
      activeCompetitions: competitions,
      timings: { phaseDurations: [2, 2, 2], tickMs: 100, lockMs: 2, gapMs: 2 },
      onStep: ({ cardIndex, phaseIndex, locked }) => { if (locked) events.push(`${cardIndex}:${phaseIndex}`); },
      onReveal: (index) => events.push(`révélé:${index}`),
      onFinish: () => { clearTimeout(guard); events.push('terminé'); resolve(); },
    });
  });
  cancel();
  assert.deepEqual(events, [
    '0:0', '0:1', '0:2', 'révélé:0',
    '1:0', '1:1', '1:2', 'révélé:1',
    '2:0', '2:1', '2:2', 'révélé:2', 'terminé',
  ]);
});
