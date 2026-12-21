# Connecteurs

Tout connecteur doit respecter `PronoteConnector` dans `base.py`.
Ne jamais faire d'appel Pronote depuis le frontend. Ne jamais écrire les identifiants ou jetons dans les logs.
Le connecteur concret sera choisi après test de compatibilité avec l'ENT et le compte élève de l'établissement.
