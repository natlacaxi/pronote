# Hors connexion, profils et données locales

## Interface hors connexion
Le Service Worker met en cache uniquement l'app shell : HTML, CSS, JavaScript et manifeste PWA. Les appels API et les autres origines sont exclus du cache.

## Profils visuels
- Nuit : sombre, violet, cartes arrondies.
- Minimaliste : clair, gris, cartes compactes et sobres.
- Bleu Apple : thème système, bleu et espacement confortable.
- Lycée : clair, vert et cartes légèrement arrondies.

Un profil peut être ensuite ajusté manuellement ; toute modification manuelle désactive le statut de profil prédéfini.

## Espace personnel
Notes, objectifs et favoris sont stockés dans IndexedDB sur l'appareil courant. L'export/import JSON permet une sauvegarde manuelle.

Ce stockage n'est pas chiffré et ne doit pas être considéré comme un coffre-fort. Ne pas y enregistrer de mot de passe, identifiant ENT ou information très sensible. Une future synchronisation devra être authentifiée, isolée par compte et conçue avec une stratégie de suppression à la déconnexion.
