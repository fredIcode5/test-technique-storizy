# Frontend

Application Angular 21 qui utilise l'API de la bibliothèque.

## Lancer l'application

Il faut Node.js 24 et le backend démarré (voir le README à la racine).

```bash
cd frontend
npm install
npm start
```

L'application est disponible sur http://localhost:4200.

## Fonctionnalités

- Ajouter et modifier un livre
- Chercher un livre par id, le dernier livre ajouté, ou les livres d'un auteur à partir d'une date
- Supprimer tous les livres d'un auteur
- Tableau avec pagination (10 livres par page) et tri par titre et par date
- Graphique du nombre de livres par auteur (tous les livres de la base)
- Affichage des erreurs, avec un bouton qui appelle un endpoint inexistant (404)

## Organisation

- `models` : les types de données
- `services` : les appels à l'API
- `components` : le formulaire, la recherche, le tableau et le graphique
- `app.ts` : le composant principal, qui garde les données et les donne aux autres composants
