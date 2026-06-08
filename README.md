# MEGARAM — Microservices Demo

Résumé
- Projet composé de 4 services : une API Gateway (Node/Express) et trois microservices (Films, Projections, Reservations).
- Communication asynchrone : RabbitMQ (queue `films_queue`) entre `microservice-films` (producer) et `microservice-projections` (consumer).

Architecture
- `api-gateway` : proxy vers les microservices (routes : `/films`, `/projects`, `/reservations`).
- `microservice-films` : publie des films dans RabbitMQ (`films_queue`). Endpoint HTTP : `POST /api/films`.
- `microservice-projections` : consomme la queue, stocke localement les films consommés et expose des endpoints de consultation (`GET /api/projects/films`, `GET /api/projects/planning`).
- `microservice-reservations` : service PHP (Slim) gérant les réservations (`POST /api/reservations`, `GET /api/reservations`).

Prérequis
- Node.js (v16+ recommandé) et `npm` pour les services Node.
- PHP 8+ et `composer` pour `microservice-reservations`.
- RabbitMQ accessible sur `amqp://localhost` (par défaut dans le code).

Observations importantes
- Les cibles de l'API Gateway sont configurées ainsi :
  - `/films` -> `http://localhost:3001`
  - `/projects` -> `http://localhost:3002`
  - `/reservations` -> `http://localhost:3003`
- Valeurs par défaut observées dans les services :
  - `microservice-films` écoute sur `process.env.PORT || 3000` (donc par défaut 3000).
  - `microservice-projections` a `const PORT = 5000` (hardcodé).
  - `microservice-reservations` : démarrage via PHP (aucun port hardcodé dans le code, à lancer avec le serveur PHP intégré ou via un hôte web).

Remarque : il y a des divergences entre les ports attendus par l'API Gateway et les ports par défaut des services. Deux options :
- lancer chaque service en définissant la variable d'environnement `PORT` pour correspondre aux cibles du Gateway (ou modifier le `target` dans `api-gateway/app.js`).
- modifier `microservice-projections/src/app.js` pour utiliser `process.env.PORT || 3002` au lieu de `5000`.

Lancer le projet (exemples)

1) Démarrer RabbitMQ
- Assurez-vous que RabbitMQ est lancé localement (par ex. via Docker) :

```bash
docker run -d --hostname rabbit --name rabbitmq -p 5672:5672 rabbitmq:3-management
```

2) API Gateway
```bash
cd api-gateway
npm install
NODE_ENV=development PORT=3000 npm start # ou `node app.js`
```

3) Microservice Films
```bash
cd microservice-films
npm install
# Pour correspondre au gateway qui attend 3001 :
PORT=3001 node src/app.js
```

4) Microservice Projections
```bash
cd microservice-projections
npm install
# Si vous ne modifiez pas le code, le service écoute sur 5000.
# Pour que la gateway (/projects -> localhost:3002) fonctionne, changez `src/app.js` ou démarrez en modifiant le code.
node src/app.js
```

5) Microservice Reservations (PHP)
```bash
cd microservice-reservations/src/public
composer install
# Démarrer serveur PHP intégré sur le port 3003 (pour correspondre à l'API Gateway):
php -S localhost:3003 -t .
```

Endpoints clés
- API Gateway (proxy)
  - GET/POST proxys vers les services ci-dessous via `/films`, `/projects`, `/reservations`.
- microservice-films
  - POST `/api/films` — body JSON attendu : `{ id_film, titre, duree, lienTelechargement, date_projection }`. Publie sur la queue `films_queue`.
- microservice-projections
  - GET `/api/projects/films` — retourne les films consommés depuis la queue (en mémoire).
  - GET `/api/projects/planning` — retourne le planning des projections pour la semaine à venir.
- microservice-reservations
  - POST `/api/reservations` — créer une réservation : `{ id_film, id_user }`.
  - GET `/api/reservations` — liste des réservations (stockées en mémoire statique pendant l'exécution).

Notes de développement
- Les stockages sont en mémoire : `microservice-projections` accumule les films consommés dans une variable `films` et `microservice-reservations` garde les réservations dans un tableau statique. Ils ne persistent pas entre redémarrages.
- La queue RabbitMQ utilisée est `films_queue` (durable) ; le consumer acquitte (`ack`) les messages après lecture.

Suggestions rapides
- Harmoniser les ports : décider si l'API Gateway doit pointer vers les ports existants (3000, 5000, etc.) ou standardiser les services pour utiliser les ports 3001/3002/3003.
- Ajouter des scripts `start` dans les `package.json` des services Node pour faciliter le démarrage (`npm start`).
- Ajouter des tests et une persistance (ex. MongoDB ou SQLite) pour production.

Contact
- Auteur(s) référencés dans `microservice-reservations/composer.json`.

---
Fichier généré automatiquement : résumé et instructions basés sur l'analyse du code source.
