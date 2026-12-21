# MyPronote — v0.5.0

Prototype personnel Apple-inspired, responsive et installable en PWA.

## Fonctionnalités
- Interface responsive PC / tablette / mobile.
- Thèmes clair, sombre et système.
- Profils visuels : Nuit, Minimaliste, Bleu Apple et Lycée.
- Personnalisation manuelle : couleur, rayon des cartes et densité.
- Espace personnel local : notes, objectifs et favoris.
- Sauvegarde des données personnelles dans IndexedDB.
- Export et import JSON des données personnelles.
- Cache PWA de l'interface pour ouvrir l'application hors connexion.
- API FastAPI de statut/configuration non sensible.

## Lancer le frontend
Depuis le dossier `frontend/` :
```bash
python -m http.server 5500
```
Puis ouvrir `http://localhost:5500`.

## Lancer le backend
Depuis `backend/` :
```bash
pip install -r requirements.txt
uvicorn app.main:app --reload
```

## Limites importantes
- Le tableau de bord contient encore des exemples fictifs.
- Aucun compte ATRIUM/Pronote n'est connecté.
- Le connecteur SSO et la synchronisation réelle ne sont pas implémentés.
- Les notes, objectifs et favoris créés dans « Mon espace » sont stockés localement dans le navigateur. Ils ne sont pas chiffrés et ne sont pas synchronisés entre appareils.
- Le Service Worker ne met en cache que les fichiers statiques de l'application, jamais les réponses API.
- Les données personnelles locales peuvent être exportées en JSON ; conserve le fichier exporté dans un endroit sûr.

## Arborescence
- `frontend/` : application web et PWA.
- `backend/` : API FastAPI et frontière du futur connecteur ATRIUM.
- `docs/` : architecture, intégration et stockage local.

## Version 0.6.0
- `site/` : la PWA publiée (ne pas éditer `index.html` ni `assets.js`, ils sont générés)
- `src/html/` : les morceaux de la page
- `tools/` : `make build`, `make serve`, `make c` ; calcul de moyenne en C, Kotlin et MATLAB
- GitHub : Settings > Pages > Source : **GitHub Actions**
