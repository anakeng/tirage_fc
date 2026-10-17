# Tirage FC

Projet React local de démonstration. Il génère trois tirages parmi les 22 entrées visibles dans les captures fournies. À chaque tirage, le programme choisit automatiquement la compétition, deux adversaires et une condition différente.

Les rencontres, scores et sélections sont **simulés**. Le projet ne reçoit pas encore de calendrier ou de résultats en temps réel.

## Démarrer sur Windows

Double-clique sur `demarrer-local.cmd`, puis ouvre l’adresse affichée dans le terminal. Par défaut : <http://127.0.0.1:5173/>.

Dans PowerShell, tu peux aussi faire :

```powershell
cd 'C:\Users\USER\Desktop\Nouveau dossier\tirage-fc'
npm.cmd run dev
```

Si les dépendances manquent, lance d’abord `npm.cmd install`.

## Liens avec code promo

Le bouton « COMMENT ACTIVER SON COMPTE » ouvre les étapes d’inscription et affiche le code promo correspondant au lien utilisé. Les codes, couleurs et liens d’inscription sont configurés dans `src/promos.js`.

Exemples en local :

- `http://127.0.0.1:5173/?promo=enj55-a1b2c3d4-e5f6-7890-abcd-ef1234567890` → ENJ55, thème bleu ;
- `http://127.0.0.1:5173/?promo=vert-b2c3d4e5-f6a7-8901-bcde-f12345678901` → 8A30, thème vert ;
- `http://127.0.0.1:5173/?code=PROMAX` → PROMAX, thème rouge.

Le paramètre `promo` accepte un identifiant du fichier ou un code promo. Sans paramètre reconnu, le profil défini par `DEFAULT_PROMO_ID` est utilisé. Un dépôt ou une inscription ne sont pas vérifiés par ce site local.

## Vérifier

```powershell
node --test
npm.cmd run build
```

Les compétitions et équipes d’exemple sont dans `src/competitions.js`. Les conditions sont dans `src/predictions.js` et la séquence animée dans `src/drawAnimation.js`. La sélection des compétitions actives est conservée dans le navigateur.

Les huit championnats ont des groupes complets de 18 ou 20 clubs selon leur saison de référence : FC 24 → 2023/24, FC 25 Italie → 2024/25, FC 26 → 2025/26. Les coupes, modes Penalty et sélections internationales restent des groupes d’exemple. Ces listes ne représentent pas un calendrier de matchs virtuels en direct.

Sources des groupes de clubs : [Premier League 2023/24](https://www.premierleague.com/en/news/4028389), [Premier League 2025/26](https://www.premierleague.com/en/news/4373817/get-to-know-all-the-2025-26-premier-league-clubs-with-video-guides), [LaLiga 2023/24](https://www.laliga.com/en-GB/laliga-easports/results/2023-24/gameweek-20), [LaLiga 2025/26](https://www.laliga.com/calendar-2025-2026/laliga-easports), [Bundesliga 2023/24](https://www.bundesliga.com/en/bundesliga/matchday/2023-2024/10/sv-darmstadt-98-vs-vfl-bochum-1848/table), [Bundesliga 2025/26](https://www.bundesliga.com/en/bundesliga/matchday/2025-2026/29/fc-st-pauli-vs-fc-bayern-muenchen/table), [Ligue 1 2023/24](https://ligue1.com/fr/articles/l1_article_107-), [Serie A 2024/25](https://img.legaseriea.it/vimages/68347c5e/247%20-%20classifica%20Serie%20A%20Enilive%202024-2025.pdf).
