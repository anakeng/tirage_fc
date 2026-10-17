import assert from 'node:assert/strict';
import test from 'node:test';
import { competitions } from './competitions.js';
import { describeCondition, formatDrawsForCopy, generateDraws } from './predictions.js';

test('un tirage crée trois affiches distinctes avec des équipes différentes', () => {
  const draws = generateDraws(competitions);
  assert.equal(draws.length, 3);
  assert.equal(new Set(draws.map((draw) => draw.competition.id)).size, 3);
  assert.equal(new Set(draws.map((draw) => draw.short)).size, 3);
  draws.forEach((draw) => {
    assert.notEqual(draw.home, draw.away);
    assert.ok(draw.competition.teams.includes(draw.home));
    assert.ok(draw.competition.teams.includes(draw.away));
  });
  assert.doesNotMatch(formatDrawsForCopy(draws), /Projection|Rencontres et scores simulés/);
});

test('les conditions suivent le score simulé', () => {
  assert.match(describeCondition('result', 2, 1).selection, /^V1/);
  assert.match(describeCondition('result', 1, 2).selection, /^V2/);
  assert.match(describeCondition('result', 1, 1).selection, /^X/);
  assert.equal(describeCondition('both-score', 1, 1).selection, 'Oui');
  assert.equal(describeCondition('both-score', 0, 3).selection, 'Non');
  assert.equal(describeCondition('both-score-n', 2, 2, () => .3).selection, 'Oui');
  assert.equal(describeCondition('both-score-n', 1, 2, () => .3).selection, 'Non');
  assert.equal(describeCondition('total', 2, 1, () => .3).selection, 'Plus de 2,5');
  assert.equal(describeCondition('team-one', 0, 3, () => .3).selection, 'Moins de 1,5');
  assert.equal(describeCondition('team-two', 0, 3, () => .3).selection, 'Plus de 1,5');
  assert.equal(describeCondition('exact-score', 2, 3).selection, '2 – 3');
  assert.equal(describeCondition('parity', 2, 2).selection, 'Pair');
  assert.equal(describeCondition('parity', 2, 1).selection, 'Impair');
});
