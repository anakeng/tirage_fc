// Pools de démonstration basés sur les clubs des saisons correspondant aux éditions FC.
// Sources officielles : premierleague.com, laliga.com, bundesliga.com,
// ligue1.com et legaseriea.it. Ils ne sont pas les rencontres virtuelles en direct.
const england24 = [
  'Arsenal', 'Aston Villa', 'Bournemouth', 'Brentford', 'Brighton', 'Burnley', 'Chelsea',
  'Crystal Palace', 'Everton', 'Fulham', 'Liverpool', 'Luton Town', 'Manchester City',
  'Manchester United', 'Newcastle', 'Nottingham Forest', 'Sheffield United',
  'Tottenham', 'West Ham', 'Wolverhampton',
];
const spain24 = [
  'Deportivo Alavés', 'Almería', 'Athletic Bilbao', 'Atlético Madrid', 'FC Barcelone',
  'Cadix', 'Celta Vigo', 'Getafe', 'Girona', 'Grenade', 'Las Palmas', 'Majorque',
  'Osasuna', 'Rayo Vallecano', 'Real Betis', 'Real Madrid', 'Real Sociedad',
  'Séville', 'Valence', 'Villarreal',
];
const italy25 = [
  'Naples', 'Inter Milan', 'Atalanta', 'Juventus', 'AS Rome', 'Fiorentina', 'Lazio',
  'AC Milan', 'Bologne', 'Côme', 'Torino', 'Udinese', 'Genoa', 'Hellas Vérone',
  'Cagliari', 'Parme', 'Lecce', 'Empoli', 'Venezia', 'Monza',
];
const germany24 = [
  'Bayer Leverkusen', 'Stuttgart', 'Bayern Munich', 'RB Leipzig', 'Borussia Dortmund',
  'Francfort', 'Hoffenheim', 'Heidenheim', 'Werder Brême', 'Fribourg', 'Augsbourg',
  'Wolfsburg', 'Mayence', 'Borussia Mönchengladbach', 'Union Berlin', 'Bochum',
  'Cologne', 'Darmstadt',
];
const france24 = [
  'Paris SG', 'Monaco', 'Brest', 'Lille', 'Nice', 'Lyon', 'Lens', 'Marseille',
  'Reims', 'Rennes', 'Toulouse', 'Montpellier', 'Strasbourg', 'Nantes',
  'Le Havre', 'Metz', 'Lorient', 'Clermont Foot',
];
const england26 = [
  'Arsenal', 'Aston Villa', 'Bournemouth', 'Brentford', 'Brighton', 'Burnley',
  'Chelsea', 'Crystal Palace', 'Everton', 'Fulham', 'Leeds United', 'Liverpool',
  'Manchester City', 'Manchester United', 'Newcastle', 'Nottingham Forest',
  'Sunderland', 'Tottenham', 'West Ham', 'Wolverhampton',
];
const germany26 = [
  'Bayern Munich', 'Borussia Dortmund', 'RB Leipzig', 'Stuttgart', 'Hoffenheim',
  'Bayer Leverkusen', 'Fribourg', 'Francfort', 'Augsbourg', 'Mayence',
  'Union Berlin', 'Borussia Mönchengladbach', 'Hambourg', 'Cologne',
  'Werder Brême', 'Wolfsburg', 'Heidenheim', 'St. Pauli',
];
const spain26 = [
  'Deportivo Alavés', 'Athletic Bilbao', 'Atlético Madrid', 'FC Barcelone',
  'Real Betis', 'Celta Vigo', 'Elche', 'Espanyol', 'Getafe', 'Girona', 'Levante',
  'Majorque', 'Osasuna', 'Real Oviedo', 'Rayo Vallecano', 'Real Madrid',
  'Real Sociedad', 'Séville', 'Valence', 'Villarreal',
];
const africa = [
  'Cameroun', 'Maroc', 'Sénégal', 'Nigeria', 'Côte d’Ivoire', 'Algérie', 'Égypte',
  'Ghana', 'Tunisie', 'Afrique du Sud', 'Mali', 'Burkina Faso', 'RD Congo',
  'Guinée', 'Cap-Vert', 'Zambie',
];
const europe = [
  'Real Madrid', 'Manchester City', 'Bayern Munich', 'Inter Milan', 'Paris SG',
  'Arsenal', 'FC Barcelone', 'Liverpool', 'Borussia Dortmund', 'Atlético Madrid',
  'Juventus', 'AC Milan', 'Bayer Leverkusen', 'Chelsea', 'Naples', 'RB Leipzig',
  'Atalanta', 'Sporting CP', 'Benfica', 'PSV Eindhoven',
];
const world = [
  'France', 'Argentine', 'Brésil', 'Espagne', 'Angleterre', 'Portugal', 'Maroc',
  'Cameroun', 'Allemagne', 'Italie', 'Pays-Bas', 'Belgique', 'Croatie', 'Uruguay',
  'Colombie', 'Sénégal', 'Nigeria', 'États-Unis', 'Mexique', 'Japon', 'Corée du Sud',
  'Australie', 'Suisse', 'Danemark',
];
const mixed = [...new Set([
  ...england26.slice(0, 8), ...spain26.slice(0, 8), ...italy25.slice(0, 8),
  ...germany26.slice(0, 8), ...france24.slice(0, 8),
])];

// Les noms proviennent des deux captures. Les adversaires sont des exemples locaux,
// sans prétendre représenter le calendrier réel de ces compétitions virtuelles.
export const competitions = [
  { id: 'fc24-eng-4x4', name: "FC 24. 4x4. Championnat d’Angleterre", category: 'Championnat', emblem: '🏴', season: '2023/24', teams: england24 },
  { id: 'fc24-esp-4x4', name: "FC 24. 4x4. Championnat d’Espagne", category: 'Championnat', emblem: '🇪🇸', season: '2023/24', teams: spain24 },
  { id: 'fc25-ita', name: 'FC 25. Italy Championship', category: 'Championnat', emblem: '🇮🇹', season: '2024/25', teams: italy25 },
  { id: 'fc24-ger-4x4', name: "FC 24. 4x4. Championnat d’Allemagne", category: 'Championnat', emblem: '🇩🇪', season: '2023/24', teams: germany24 },
  { id: 'fc24-fra-4x4', name: 'FC 24. 4x4. Championnat de France', category: 'Championnat', emblem: '🇫🇷', season: '2023/24', teams: france24 },
  { id: 'africa-qualifiers', name: 'Qualifications africaines', category: 'International', emblem: '🌍', teams: africa },
  { id: 'fc25-conference-3x3', name: 'FC 25. 3x3. Ligue de conférence', category: 'Coupe', emblem: '🏆', teams: mixed },
  { id: 'fc26-champions-league', name: 'FC 26. Champions League', category: 'Coupe', emblem: '⭐', teams: europe },
  { id: 'fc25-europa', name: 'FC 25. Ligue européenne', category: 'Coupe', emblem: '🏆', teams: mixed },
  { id: 'fc26-rush', name: 'FC 26. 5x5 Rush. Superligue', category: 'Rush', emblem: '⚡', teams: mixed },
  { id: 'fc26-world-5', name: 'FC 26. Championnat du monde', category: 'International', emblem: '🌍', variant: 'Groupe 1', teams: world },
  { id: 'fc26-eng', name: 'FC 26. England Championship', category: 'Championnat', emblem: '🏴', season: '2025/26', teams: england26 },
  { id: 'fc26-ger', name: 'FC 26. Germany Championship', category: 'Championnat', emblem: '🇩🇪', season: '2025/26', teams: germany26 },
  { id: 'fc26-esp', name: 'FC 26. Spain Championship', category: 'Championnat', emblem: '🇪🇸', season: '2025/26', teams: spain26 },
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
