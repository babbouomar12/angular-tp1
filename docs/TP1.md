# TP1 — Exercices et comportements

## Calcul TTC

Le total tient compte du prix HT, de la quantité et du taux de TVA. Le code
applique une remise de 20 % entre 10 et 15 articles inclus, puis de 30 % au-delà
de 15. En dessous de 10 articles, aucune remise n'est appliquée.

## CV et directives

La bibliothèque contient quatre profils de démonstration. La sélection affiche
une carte de détail. Une directive alterne la couleur de fond de la liste.
Le service d'embauche partage la sélection, évite les doublons et permet de
retirer un profil. Au-delà de trois embauches, une notification de budget
apparaît pendant quatre secondes ; elle n'empêche pas l'ajout.

Miniword modifie le texte, la police, la couleur et la taille. Rainbow change
la couleur du texte et de la bordure à chaque frappe.

## Todos

Les vues simple et hebdomadaire utilisent le même service. Le nom et le contenu
doivent être renseignés. Après ajout, les champs sont vidés et la liste est
affichée dans la console. Le bouton de journalisation reste disponible.

La vue hebdomadaire filtre par jour ; la vue simple affiche toutes les tâches.
Une tâche créée dans la vue simple n'a pas de jour et ne figure donc pas dans
les colonnes hebdomadaires. Toutes les données restent en mémoire.

## Formulaire

L'email est obligatoire, doit avoir un format valide et ne peut pas appartenir
à la blacklist de démonstration (`spam@test.com`, `fake@fake.com`). La comparaison
ignore la casse et les espaces de bord. Le mot de passe contient au moins
quatre caractères. La soumission du TP1 ne fait aucun appel HTTP et ne journalise
pas les identifiants saisis.

## Organisation

- `src/app/features` : ColorBox, calcul TTC et todos.
- `src/app/cvLib` : composants CV et embauche.
- `src/app/services` : données et états partagés.
- `src/app/login` et `src/app/validators` : formulaire et validation.
- `src/app/app.routes.ts` : routes exposées par le menu.
- `public/images` : illustrations utilisées par les CV.

Installer avec `npm ci`, lancer avec `npm start`, compiler avec `npm run build`
et vérifier avec `npm test -- --watch=false`.
