# HoussemLahmar.github.io

Portfolio bilingue (FR/EN) · HTML/CSS/JS statique, sans build.

## Publier
1. Copier tous les fichiers à la racine du dépôt `HoussemLahmar.github.io`, branche `main`.
2. GitHub → Settings → Pages → Source : **GitHub Actions** (ou « Deploy from a branch », `main` / root).
3. `git add . && git commit -m "Portfolio" && git push`

## Mettre à jour
Tout le contenu est dans `data/content.json` : `projects`, `skills`, `experience`, `education`, `leadership`, `certs`, `ui` (textes FR/EN).
- Email : renseigner `links.email`. CV : déposer `assets/cv.pdf` puis mettre `"cv": "assets/cv.pdf"`. Les boutons n'apparaissent que si ces champs sont remplis.
- Test local : `python -m http.server` puis http://localhost:8000 (le `fetch` exige un serveur).

## Règle de contenu
Aucun résultat, publication ni compétence sans preuve. Ajouter les métriques d'un projet seulement si elles sont documentées dans son README.
