# TP1 Angular — Exercices du groupe 9

Application Angular regroupant les exercices de composants, liaison de données,
directives, services et formulaires. Cette branche fonctionne avec des données
en mémoire, sans serveur applicatif.

Le [TP2](https://github.com/babbouomar12/angular-tp1/tree/tp2-final) ajoute les appels HTTP,
la connexion à l'API du cours, les guards et un intercepteur.

## Installation

Utiliser Node.js 24 LTS, version 24.15 ou supérieure, et npm.

```bash
npm ci
npm start
```

Ouvrir `http://localhost:4200`. Aucun compte, secret ou fichier `.env` n'est requis.

## Exercices et routes

| Route | Exercice |
| --- | --- |
| `/color` | Couleur d'un bloc et remise à zéro |
| `/ttc` | Calcul TTC et remise selon la quantité |
| `/cv` | Liste et détail des CV, sélection, embauche et notification de budget |
| `/miniword` | Texte, police, couleur et taille |
| `/rainbow` | Directive de changement de couleur à la saisie |
| `/todo` | Ajout et suppression de tâches via un service partagé |
| `/week-todo` | Affichage des tâches du lundi au vendredi |
| `/login` | Formulaire réactif et validateur de blacklist, sans connexion serveur |

Les données saisies et les embauches disparaissent au rechargement de la page.
Les particularités des exercices sont décrites dans [docs/TP1.md](docs/TP1.md).

## Vérifications

```bash
npm run build
npm test -- --watch=false
```

Le build est placé dans `dist/rt4-tp1`. Les tests utilisent Vitest et un DOM
simulé ; ils n'appellent aucun service distant. `npm test` peut aussi être lancé
en mode interactif pour relancer les tests après modification.
