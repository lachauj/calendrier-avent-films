# Calendrier de l’avent du cinéma 🎬

24 films incontournables, un par jour du 1er au 24 décembre. Chaque case s’ouvre à sa date,
affiche une fiche sans spoiler (histoire, pourquoi le voir, liens pour le trouver) et peut être
marquée comme « vu ».

Site statique (HTML, CSS, JavaScript, aucune dépendance), hébergé avec GitHub Pages.

## Modifier le contenu

Tout se passe dans [`data.js`](data.js) : l’année, le nom de la personne (`recipient`, affiché « Pour … » sous le titre), le petit mot du bas de page (`dedication`)
et la liste des films. Pour remplacer un film, il suffit de changer son bloc (titre, année,
réalisateur, durée, synopsis…). Le site se met à jour tout seul quelques minutes après un push
sur `main`.

## Tester à une autre date

Ajouter `?date=AAAA-MM-JJ` à l’adresse, par exemple :

- `…/?date=2026-12-12` : les cases 1 à 12 sont ouvertes
- `…/?date=2026-12-24` : tout est ouvert
- `…/?date=2026-11-30` : tout est verrouillé

La progression d’un test est stockée à part : elle ne touche pas à la vraie.

## En local

```bash
python3 -m http.server 8000
# puis http://localhost:8000
```

## Musique

Le bouton 🎵 en bas à droite lance « Jingle Bells » (James Lord Pierpont, 1857, domaine public)
jouée par un petit synthé de boîte à musique. Les navigateurs interdisent le son tant que la
personne n'a pas touché la page : la musique démarre donc au premier toucher, et le bouton la
coupe (le choix est mémorisé).

Le fichier `noel.wav` est généré par [`make-music.py`](make-music.py), sans aucune dépendance :

```bash
python3 make-music.py
```

Pour une autre musique, remplacer `noel.wav` (même nom) par un fichier dont on a les droits.

## Notes

- La progression (cases ouvertes, films vus) est enregistrée dans le navigateur de la personne
  (`localStorage`) : pas de compte, pas de serveur. Elle est propre à chaque appareil.
- Les cases futures sont verrouillées côté affichage uniquement : le contenu reste lisible dans
  le code source du site, c’est un calendrier amical, pas un coffre-fort.
- Les liens « Où le regarder » (JustWatch) et « Bande-annonce » (YouTube) ouvrent une recherche,
  ils ne chargent rien tant qu’on ne clique pas.
