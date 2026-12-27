# Bibliothèque

Test technique fullstack : une API REST Spring Boot pour gérer des livres, et une application Angular 21 pour les afficher.

## Technologies

- **Backend** : Java 21, Spring Boot 3.5, Maven, MongoDB
- **Frontend** : Angular 21, Angular Material, amCharts 5, Bootstrap 5
- **Docker** : MongoDB et le backend

## Lancer le backend

Il faut seulement Docker. Depuis la racine du projet :

```bash
docker compose -f docker_compose.yml up -d --build
```

Cette commande lance MongoDB, compile le jar et démarre l'API sur http://localhost:8081.

L'option `-f` est nécessaire car le fichier s'appelle `docker_compose.yml` (Docker cherche `docker-compose.yml` par défaut).

Pour tout arrêter :

```bash
docker compose -f docker_compose.yml down
```

### Sans Docker pour l'API

Il faut Java 21. MongoDB reste dans Docker :

```bash
docker compose -f docker_compose.yml up -d mongodb
cd backend
./mvnw spring-boot:run
```

Pour créer le jar : `./mvnw package`. Il se trouve ensuite dans `backend/target/library.jar`.

## Lancer le frontend

Voir [frontend/README.md](frontend/README.md).

## Endpoints

| Méthode | Adresse | Rôle |
|---|---|---|
| GET | `/book/{id}` | Renvoie un livre à partir de son id |
| GET | `/book/latest` | Renvoie le dernier livre ajouté |
| PUT | `/books` | Ajoute ou met à jour une liste de livres |
| POST | `/books/authors` | Renvoie les livres d'un auteur ajoutés à partir d'une date (incluse) |
| DELETE | `/book/{author}` | Supprime tous les livres d'un auteur |
| GET | `/books` | Renvoie tous les livres |

`GET /books` n'est pas dans l'énoncé. Je l'ai ajouté car le tableau et le graphique ont besoin de la liste complète des livres.

### Exemples

`PUT /books`

```json
[
  { "title": "Good Omens", "authors": ["Terry Pratchett", "Neil Gaiman"] }
]
```

`POST /books/authors`

```json
{ "author": "Neil Gaiman", "date": "2026-12-01" }
```

## Choix

- Un livre peut avoir plusieurs auteurs.
- Un livre est « déjà présent » si son `id` existe en base. Sans `id`, un nouveau livre est créé.
- La date d'ajout est remplie par le serveur et ne change pas lors d'une mise à jour.
- `DELETE /book/{author}` supprime aussi les livres que l'auteur a écrits avec d'autres auteurs.
- Le nom de l'auteur doit être exact (majuscules comprises).
- Les erreurs sont renvoyées en JSON : 404 si rien n'est trouvé, 400 si les données sont invalides.
