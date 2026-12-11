# TP2 — HTTP, authentification et navigation

Le TP2 conserve les exercices du [TP1](TP1.md) et ajoute les appels à l'API
du cours. Les todos et les embauches restent des états locaux en mémoire.

## Installation

Node.js 24 LTS, version 24.15 ou supérieure, et npm sont nécessaires.

```bash
npm ci
npm start
```

Ouvrir `http://localhost:4200`. L'URL de l'API est définie dans `AuthService`,
`CvService` et la restriction d'origine de l'intercepteur. Aucun secret n'est
inclus dans le projet. Une connexion réelle exige un compte existant sur l'API.

## Contrat HTTP utilisé

| Opération | Requête |
| --- | --- |
| Connexion | `POST https://apilb.tridevs.net/api/Users/login` |
| Liste des CV | `GET https://apilb.tridevs.net/api/Personnes` |
| Détail d'un CV | `GET https://apilb.tridevs.net/api/Personnes/:id` |
| Suppression d'un CV | `DELETE https://apilb.tridevs.net/api/Personnes/:id` |

La connexion envoie `{ "email": "...", "password": "..." }`. Le jeton attendu
est le champ `id` de la réponse, pas `userId`. Il est enregistré dans la clé
`token` du `localStorage`.

L'intercepteur ajoute `access_token` aux requêtes visant exactement l'origine
`https://apilb.tridevs.net` et le préfixe `/api/`, à l'exception de la connexion.
Il ne joint rien aux URL relatives ou à un autre domaine.

## Parcours

- `/cv` reste accessible sans jeton. Un échec de lecture affiche une notification
  et utilise les quatre profils locaux de démonstration.
- `/cv/:id` exige la présence d'un jeton non vide ; sinon le guard redirige vers
  `/login`.
- `/login` est réservé aux visiteurs sans jeton. Le formulaire reprend la
  validation du TP1 et affiche les erreurs de connexion.
- La suppression exige un jeton et attend la confirmation du serveur avant
  de retirer le profil local et de revenir à `/cv`. Un échec reste visible sur
  la page de détail.

Les autres routes du TP1 restent disponibles : `/color`, `/ttc`, `/miniword`,
`/rainbow`, `/todo` et `/week-todo`.

## Limites

La présence locale du jeton ne prouve ni sa validité ni sa durée de vie : le
serveur décide de l'accès. Aucun écran de déconnexion n'est implémenté. Pour
revenir à un état visiteur pendant une démonstration, retirer uniquement la clé
`token` du stockage de cette application, puis recharger la page.

Le repli sur les profils locaux concerne les lectures, jamais une suppression
distante échouée. La disponibilité du service, ses comptes et ses droits sont
gérés par l'API du cours.

## Vérifications

```bash
npm run build
npm test -- --watch=false
npm run test:logic
```

Les tests de composants utilisent un DOM simulé. Les tests de logique exécutent
les services et gestionnaires avec un client HTTP et un stockage simulés :
validation, connexion, guards, intercepteur et suppression. Ils ne se connectent
pas à l'API et ne suppriment aucune donnée distante.

Pour une vérification manuelle réelle, utiliser son compte et uniquement un CV
de test que l'on est autorisé à supprimer. Les résultats simulés ne prouvent
pas que l'API distante accepte un compte donné.
