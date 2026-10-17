# Tirage FC

Site React de démonstration pour générer trois tirages parmi les 22 entrées visibles dans les captures fournies. À chaque tirage, le programme choisit automatiquement la compétition, deux adversaires et une condition différente.

Les rencontres, scores et sélections sont **simulés**. Le projet ne reçoit pas encore de calendrier ou de résultats en temps réel.

## Lancer en local

```sh
npm install
npm run dev
```

## Vérifier

```sh
npm test
npm run build
```

Les compétitions et équipes d’exemple sont dans `src/competitions.js`. La logique des conditions et du tirage est dans `src/predictions.js`. La sélection des compétitions actives est conservée dans le navigateur.
