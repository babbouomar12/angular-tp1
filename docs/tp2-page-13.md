# Guards de navigation

- `/cv` reste public.
- `/cv/:id` redirige vers `/login` si aucun jeton non vide n'est stocké.
- `/login` redirige vers `/cv` si un jeton non vide est présent.

Les fonctions `authGuard` et `guestGuard` renvoient un `UrlTree` lorsqu'une
redirection est nécessaire. Elles sont enregistrées dans `app.routes.ts`.

La présence du jeton ne garantit pas sa validité côté serveur. Les guards
s'exécutent lors de la navigation ; ils ne constituent pas une validation
continue de la session. Aucun écran de déconnexion n'est implémenté.

Les décisions des guards sont couvertes par `npm run test:logic`.
Voir [le guide TP2](TP2.md) pour les limites et les essais manuels.
