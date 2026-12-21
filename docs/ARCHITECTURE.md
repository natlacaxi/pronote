# Architecture MyPronote

```text
Navigateur / PWA
      |
      +---- Supabase Auth + PostgreSQL (profil, préférences, données personnelles)
      |
      +---- API FastAPI privée
                    |
                    +---- Connecteur Pronote interchangeable
                    |
                    +---- Normalisation vers le modèle MyPronote
```

## Principes
1. Le navigateur ne contacte jamais directement Pronote avec des identifiants.
2. Les secrets et jetons Pronote ne sont jamais commités dans Git.
3. Chaque utilisateur ne lit que ses propres données (RLS Supabase).
4. Le connecteur Pronote est isolé derrière une interface `PronoteConnector`.
5. Les données affichées sont étiquetées comme synchronisées ou personnelles.

## Étapes
- V1 : interface et données de démonstration.
- V2 : authentification Supabase et tables avec RLS.
- V3 : connecteur Pronote de test, d'abord sur compte de démonstration si disponible.
- V4 : synchronisation réelle, gestion des erreurs et renouvellement sécurisé des sessions.
- V5 : PWA, notifications et finitions.
