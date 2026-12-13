# Mon Arcade

Une page d’accueil qui regroupe tous tes jeux. Chaque jeu est un dossier indépendant.

## Structure

```
index.html                  ← l’accueil (liste des jeux)
games/
  code-route/index.html     ← Code Route Quiz
  plus-ou-moins/index.html  ← jeu d’exemple (sert de modèle)
```

## Ajouter un jeu

1. Crée un dossier `games/mon-jeu/` avec un fichier `index.html` dedans (une page web complète, avec son CSS et son JavaScript).
2. Ouvre `index.html` à la racine, et ajoute une ligne dans la liste `GAMES` :

```js
{id:'mon-jeu',title:'Mon jeu',icon:'🧩',desc:'Une phrase de description.',tag:'Puzzle',color:'#e5484d'},
```

L’`id` doit être le nom du dossier (minuscules, chiffres et tirets). Le jeu est alors accessible à l’adresse `ton-site/#mon-jeu`.

## Règles pour que les jeux cohabitent

- Préfixe chaque clé `localStorage` avec le nom du jeu (`mon-jeu:score`), sinon deux jeux peuvent s’écraser.
- Un jeu doit fonctionner seul : l’accueil ne fait que l’afficher dans un cadre.
- Les images ou fichiers d’un jeu se placent dans son propre dossier.

## Installer l’application

Mon Arcade est une application web installable (PWA) : elle marche sur Chromebook, Windows, Mac, Linux, Android, iPhone et iPad, sans passer par un magasin d’applications. Elle fonctionne aussi hors connexion après la première visite.

- Chromebook, Windows, Mac, Linux (Chrome ou Edge) : bouton « 📲 Installer » de l’accueil, ou icône d’installation dans la barre d’adresse.
- Android (Chrome) : menu ⋮ puis « Installer l’application ».
- iPhone et iPad (Safari) : bouton Partager puis « Sur l’écran d’accueil ».

L’installation demande que le site soit en https (c’est le cas sur GitHub Pages).

## Mettre à jour l’application

Après chaque modification (nouveau jeu, correction…), ouvre `sw.js` et augmente le numéro de version (`arcade-v1` devient `arcade-v2`), pour que les appareils récupèrent la nouvelle version. Pour qu’un nouveau jeu fonctionne hors connexion dès la première visite, ajoute aussi son fichier à la liste `CORE` de `sw.js`.

## Mettre en ligne (GitHub Pages)

Dépose `index.html` et le dossier `games` dans ton dépôt GitHub (Add file → Upload files), puis valide avec Commit changes. Le site se met à jour en 1 à 2 minutes.
