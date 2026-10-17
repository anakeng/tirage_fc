const england = ['Manchester City', 'Arsenal', 'Liverpool', 'Chelsea', 'Manchester United', 'Tottenham', 'Newcastle', 'Aston Villa'];
const spain = ['Real Madrid', 'FC Barcelone', 'Atlético Madrid', 'Séville', 'Real Sociedad', 'Villarreal', 'Athletic Bilbao', 'Betis'];
const italy = ['Inter Milan', 'AC Milan', 'Juventus', 'Naples', 'AS Rome', 'Atalanta', 'Lazio', 'Fiorentina'];
const germany = ['Bayern Munich', 'Borussia Dortmund', 'Bayer Leverkusen', 'RB Leipzig', 'Stuttgart', 'Francfort', 'Wolfsburg', 'Fribourg'];
const france = ['Paris SG', 'Marseille', 'Lyon', 'Monaco', 'Lille', 'Lens', 'Nice', 'Rennes'];
const africa = ['Cameroun', 'Maroc', 'Sénégal', 'Nigeria', 'Côte d’Ivoire', 'Algérie', 'Égypte', 'Ghana'];
const europe = ['Real Madrid', 'Manchester City', 'Bayern Munich', 'Inter Milan', 'Paris SG', 'Arsenal', 'FC Barcelone', 'Liverpool'];
const world = ['France', 'Argentine', 'Brésil', 'Espagne', 'Angleterre', 'Portugal', 'Maroc', 'Cameroun'];
const mixed = ['Real Madrid', 'Manchester City', 'Paris SG', 'Bayern Munich', 'Inter Milan', 'FC Barcelone', 'Arsenal', 'Liverpool'];

// Les noms proviennent des deux captures. Les adversaires sont des exemples locaux,
// sans prétendre représenter le calendrier réel de ces compétitions virtuelles.
export const competitions = [
  { id: 'fc24-eng-4x4', name: "FC 24. 4x4. Championnat d’Angleterre", category: 'Championnat', emblem: '🏴', teams: england },
  { id: 'fc24-esp-4x4', name: "FC 24. 4x4. Championnat d’Espagne", category: 'Championnat', emblem: '🇪🇸', teams: spain },
  { id: 'fc25-ita', name: 'FC 25. Italy Championship', category: 'Championnat', emblem: '🇮🇹', teams: italy },
  { id: 'fc24-ger-4x4', name: "FC 24. 4x4. Championnat d’Allemagne", category: 'Championnat', emblem: '🇩🇪', teams: germany },
  { id: 'fc24-fra-4x4', name: 'FC 24. 4x4. Championnat de France', category: 'Championnat', emblem: '🇫🇷', teams: france },
  { id: 'africa-qualifiers', name: 'Qualifications africaines', category: 'International', emblem: '🌍', teams: africa },
  { id: 'fc25-conference-3x3', name: 'FC 25. 3x3. Ligue de conférence', category: 'Coupe', emblem: '🏆', teams: mixed },
  { id: 'fc26-champions-league', name: 'FC 26. Champions League', category: 'Coupe', emblem: '⭐', teams: europe },
  { id: 'fc25-europa', name: 'FC 25. Ligue européenne', category: 'Coupe', emblem: '🏆', teams: mixed },
  { id: 'fc26-rush', name: 'FC 26. 5x5 Rush. Superligue', category: 'Rush', emblem: '⚡', teams: mixed },
  { id: 'fc26-world-5', name: 'FC 26. Championnat du monde', category: 'International', emblem: '🌍', variant: 'Groupe 1', teams: world },
  { id: 'fc26-eng', name: 'FC 26. England Championship', category: 'Championnat', emblem: '🏴', teams: england },
  { id: 'fc26-ger', name: 'FC 26. Germany Championship', category: 'Championnat', emblem: '🇩🇪', teams: germany },
  { id: 'fc26-esp', name: 'FC 26. Spain Championship', category: 'Championnat', emblem: '🇪🇸', teams: spain },
  { id: 'fc24-penalty', name: 'FC24. Penalty', category: 'Penalty', emblem: '🥅', teams: mixed },
  { id: 'fc25-penalty', name: 'FC25. Penalty', category: 'Penalty', emblem: '🥅', teams: mixed },
  { id: 'fc26-penalty', name: 'FC26. Penalty', category: 'Penalty', emblem: '🥅', teams: mixed },
  { id: 'fifa23-penalty', name: 'FIFA23. Penalty', category: 'Penalty', emblem: '🥅', teams: world },
  { id: 'penalty-a', name: 'Penalty', category: 'Penalty', emblem: '🥅', variant: 'Groupe 1', teams: mixed },
  { id: 'penalty-b', name: 'Penalty', category: 'Penalty', emblem: '🥅', variant: 'Groupe 2', teams: world },
  { id: 'fifa-fc24-club-world', name: 'FIFA. FC 24. Club World cup', category: 'Coupe', emblem: '🌐', teams: mixed },
  { id: 'fc26-world-6', name: 'FC 26. Championnat du monde', category: 'International', emblem: '🌍', variant: 'Groupe 2', teams: world },
];

export const conditionTypes = [
  { id: 'result', label: 'Résultat 1X2' },
  { id: 'both-score', label: 'Les deux équipes marquent' },
  { id: 'both-score-n', label: 'Chaque équipe marque 1 à 4+ buts' },
  { id: 'total', label: 'Total de buts' },
  { id: 'team-one', label: 'Total équipe 1' },
  { id: 'team-two', label: 'Total équipe 2' },
  { id: 'exact-score', label: 'Score exact' },
  { id: 'parity', label: 'Pair ou impair' },
];
