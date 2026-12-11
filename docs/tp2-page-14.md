# Intercepteur d'authentification

`authInterceptor` est enregistré par
`provideHttpClient(withInterceptors([authInterceptor]))` dans `app.config.ts`.

Il ajoute le paramètre `access_token` seulement si :

1. L'origine est exactement `https://apilb.tridevs.net`.
2. Le chemin commence par `/api/` et n'est pas `/api/Users/login`.
3. Le stockage contient un jeton non vide.

La requête est clonée avec `setParams` ; son corps, ses en-têtes et ses autres
paramètres sont conservés. Les URL relatives et les autres domaines restent
inchangés.

`npm run test:logic` vérifie ces règles et la relecture du jeton à chaque requête,
avec un client HTTP simulé. Il n'effectue aucun appel distant.
Voir [le guide TP2](TP2.md) pour le parcours complet.
