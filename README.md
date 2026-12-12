# API de réservation de créneaux

Binôme : Garance WISNIEWSKI et Kelian HAMMEDI

TP final du cours API REST et APP (M1 IA, IPSS).

API faite avec Express. Les données sont gardées en mémoire, donc tout est remis à zéro quand on relance le serveur.

## Lancer

```
npm install
npm run dev
```

Le serveur tourne sur http://localhost:3000

## Routes

- `POST /users` : créer un compte, avec `email` et `password` dans le corps (mot de passe de 6 caractères minimum)
- `POST /login` : se connecter, renvoie un jeton
- `GET /creneaux` : voir les créneaux et s'ils sont disponibles
- `POST /creneaux/:id/reservation` : réserver un créneau

Pour les deux routes des créneaux il faut envoyer le jeton dans l'en-tête `Authorization: Bearer <jeton>`.

## Organisation

- `routes/` : les routes
- `controllers/` : les contrôleurs
- `models/` : les données et les fonctions qui les manipulent
- `middlewares/` : la vérification du jeton
