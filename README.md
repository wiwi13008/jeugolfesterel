# Jeu Golf Estérel – jeu enfants

Jeu de golf en plein écran pour téléphone, sur les **trous 1 à 3** du Golf de
l'Estérel (Saint-Raphaël).

L'enfant joue contre **Roger Pucci**, capitaine de l'équipe Senior du club, qui
fait le par à chaque trou. Le capitaine donne ses conseils en tutoyant le joueur.
Le drive est réglé à **140 m**, les autres clubs suivent proportionnellement.

## Contenu

- `index.html` : écran d'accueil et interface de jeu.
- `config.js` : textes, clubs, trous et choix du départ.
- `game.js` : moteur de jeu (physique, vent, putting sur le relief réel).
- `data/` : plans des trous, relief LiDAR et zones (fairway, green, bunkers…).
- `manifest.json`, `sw.js`, `pwa-install.js` : installation plein écran et
  fonctionnement hors ligne.
- `tools/generate_web_data.py` (dans le projet source) : régénère les données
  à partir de `course.geojson`, `elevation.bin` et des plans `hole_N.jpg`.

## Installation sur téléphone

Ouvrir le jeu dans Chrome, puis **menu ⋮ → Installer l'application** (ou
« Ajouter à l'écran d'accueil »). Le jeu s'ouvre ensuite en plein écran, même
sans réseau.

Jeu offert par l'équipe Senior du Jeu Golf Estérel – capitaine Roger Pucci.
