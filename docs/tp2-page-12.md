# Connexion et suppression authentifiée

Le formulaire envoie l'email et le mot de passe à `POST /api/Users/login`.
`AuthService` enregistre le champ `id` de la réponse sous la clé `token`
du `localStorage`, puis le composant ouvre `/cv`.

La validation locale vérifie le format, les champs obligatoires, la blacklist
et la longueur minimale du mot de passe. Elle ne prouve pas l'existence du compte.

La page de détail attend le succès du DELETE avant de revenir à la liste.
Les erreurs 401, 403 et réseau sont affichées, et les soumissions répétées
sont bloquées pendant la requête. L'intercepteur ajoute le jeton.

## Fichiers

- `src/app/services/auth.service.ts`
- `src/app/login/login.ts`
- `src/app/services/cv.service.ts`
- `src/app/cvLib/cv-details-page/cv-details-page.ts`

Exécuter `npm run test:logic` pour les vérifications simulées, et
`npm test -- --watch=false` pour les composants.
Le [guide TP2](TP2.md) donne les routes et les limites de la vérification réelle.
