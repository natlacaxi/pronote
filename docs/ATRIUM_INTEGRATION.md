# Intégration ATRIUM → Pronote — établissement identifié

## Configuration non secrète
- Fournisseur ENT : ATRIUM (Région Sud)
- Serveur Pronote : `https://0060031b.index-education.net/pronote/`
- Espace ciblé : `eleve`
- Portail ENT : `https://www.atrium-sud.fr`

## Authentification
La documentation officielle Index Éducation décrit la délégation CAS avec ATRIUM. Le parcours de connexion doit être effectué par le fournisseur ENT et le serveur Pronote. MyPronote ne fabrique pas de ticket CAS, ne collecte pas les mots de passe ENT et ne réutilise pas un paramètre `identifiant` provenant d'une URL de session.

## État de cette version
- Serveur et profil élève configurés.
- Endpoint de lecture de configuration ajouté.
- Lien vers le portail officiel conservé dans le frontend.
- Aucune session authentifiée et aucune donnée Pronote synchronisée.
- L'intégration SSO réelle reste conditionnée à un mécanisme autorisé/documenté et aux règles du fournisseur.

## Test API
Lancer FastAPI puis ouvrir :
`http://127.0.0.1:8000/api/v1/connection/config`

La réponse doit afficher le fournisseur ATRIUM, l'URL de base Pronote et `authenticated: false`.
