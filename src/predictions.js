import { conditionTypes } from './competitions.js';

const randomIndex = (length, rng) => Math.floor(rng() * length);
const shuffle = (items, rng) => {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const other = randomIndex(index + 1, rng);
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
};

const simulatedGoals = (rng) => {
  const roll = rng();
  if (roll < 0.14) return 0;
  if (roll < 0.42) return 1;
  if (roll < 0.72) return 2;
  if (roll < 0.89) return 3;
  if (roll < 0.97) return 4;
  return 5;
};

export function describeCondition(type, homeGoals, awayGoals, rng = Math.random) {
  const total = homeGoals + awayGoals;
  switch (type) {
    case 'result':
      return {
        condition: 'Résultat du match',
        selection: homeGoals > awayGoals ? 'V1 · Équipe 1' : homeGoals < awayGoals ? 'V2 · Équipe 2' : 'X · Match nul',
        short: '1X2',
      };
    case 'both-score':
      return {
        condition: 'Les deux équipes marquent',
        selection: homeGoals > 0 && awayGoals > 0 ? 'Oui' : 'Non',
        short: 'BTTS',
      };
    case 'both-score-n': {
      const threshold = 1 + randomIndex(4, rng);
      return {
        condition: `Chaque équipe marque ${threshold} but${threshold > 1 ? 's' : ''} ou plus`,
        selection: homeGoals >= threshold && awayGoals >= threshold ? 'Oui' : 'Non',
        short: 'BTTS N+',
      };
    }
    case 'total':
    case 'team-one':
    case 'team-two': {
      const threshold = randomIndex(type === 'total' ? 7 : 5, rng) + 0.5;
      const observed = type === 'total' ? total : type === 'team-one' ? homeGoals : awayGoals;
      return {
        condition: type === 'total' ? 'Total de buts du match' : `Total de buts · équipe ${type === 'team-one' ? '1' : '2'}`,
        selection: `${observed > threshold ? 'Plus de' : 'Moins de'} ${String(threshold).replace('.', ',')}`,
        short: type === 'total' ? 'TOTAL' : type === 'team-one' ? 'ÉQUIPE 1' : 'ÉQUIPE 2',
      };
    }
    case 'exact-score':
      return { condition: 'Score exact', selection: `${homeGoals} – ${awayGoals}`, short: 'SCORE' };
    case 'parity':
      return { condition: 'Total de buts · pair ou impair', selection: total % 2 === 0 ? 'Pair' : 'Impair', short: 'PAIR / IMPAIR' };
    default:
      throw new Error(`Condition inconnue : ${type}`);
  }
}

export function generateDraws(activeCompetitions, rng = Math.random) {
  if (!activeCompetitions.length) return [];
  const competitionOrder = shuffle(activeCompetitions, rng);
  const conditionOrder = shuffle(conditionTypes, rng);

  return Array.from({ length: 3 }, (_, index) => {
    const competition = competitionOrder[index % competitionOrder.length];
    const [home, away] = shuffle(competition.teams, rng);
    const homeGoals = simulatedGoals(rng);
    const awayGoals = simulatedGoals(rng);
    const type = conditionOrder[index].id;
    return {
      id: `${Date.now()}-${index}-${Math.round(rng() * 99999)}`,
      competition,
      home,
      away,
      projectedScore: `${homeGoals} – ${awayGoals}`,
      ...describeCondition(type, homeGoals, awayGoals, rng),
    };
  });
}

export function formatDrawsForCopy(draws) {
  return ['TIRAGE FC · Simulation', ...draws.map((draw, index) =>
    `${index + 1}. ${draw.competition.name}${draw.competition.variant ? ` (${draw.competition.variant})` : ''} | ${draw.home} – ${draw.away} | ${draw.condition} : ${draw.selection} | Projection ${draw.projectedScore}`,
  ), 'Rencontres et scores simulés.'].join('\n');
}
