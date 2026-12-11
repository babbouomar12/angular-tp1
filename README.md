# TP2 Angular — HTTP et authentification

Travail du groupe 9. Cette branche conserve les exercices du
[TP1](https://github.com/babbouomar12/angular-tp1/tree/tp1-final) et ajoute la
consultation de CV par HTTP, une page de détail, la connexion, les guards
et la suppression authentifiée.

## Installation

Utiliser Node.js 24 LTS (24.15 ou plus récent) et npm.

```bash
npm ci
npm start
```

L'application est disponible sur `http://localhost:4200`. Elle utilise
l'API du cours `https://apilb.tridevs.net/api`. Un compte existant sur ce
service est nécessaire pour une connexion réelle ; aucun identifiant
n'est fourni dans le dépôt.

## Parcours disponibles

- Exercices locaux : `/color`, `/ttc`, `/miniword`, `/rainbow`,
  `/todo` et `/week-todo`.
- `/cv` : liste publique, sélection et embauche.
- `/cv/:id` : détail et suppression, protégés par un guard.
- `/login` : formulaire validé, connexion et stockage du jeton.

L'intercepteur joint le jeton aux requêtes de l'API du cours. En cas d'échec
de lecture, les CV de démonstration restent consultables. Une suppression
échouée n'est jamais présentée comme réussie.

Le [guide TP2](docs/TP2.md) décrit le contrat HTTP, les règles d'accès,
les limites et les vérifications manuelles. Le [guide TP1](docs/TP1.md)
présente les exercices conservés.

## Vérifications

```bash
npm run build
npm test -- --watch=false
npm run test:logic
```

Le build est placé dans `dist/rt4-tp1`. Les tests de composants et de logique
utilisent des réponses simulées ; ils ne modifient aucune donnée distante.
Une validation complète de la connexion réelle nécessite un compte de l'API.

Le guard vérifie la présence du jeton, pas son expiration. Aucun écran de
déconnexion n'est implémenté ; les détails figurent dans le guide.
