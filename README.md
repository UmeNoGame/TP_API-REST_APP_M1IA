# API de réservation de créneaux

Binôme : Garance WISNIEWSKI et Kelian Hammedi 

TP du cours API REST et APP, M1IA de l'école IPSS;

L'objectif était de développer une API REST permettant à des utilisateurs de réserver des créneaux horaires.
Cette API doit permettre de :
• Créer un compte utilisateur.
• Se connecter et obtenir un jeton d'authentification (simplifié)
• Consulter la liste des créneaux et leur disponibilité, en étant authentifié
• Réserver un créneau disponible en étant authentifié.

L'architecture du projet devait respecter la séparation entre routeurs, contrôleurs, modèles et middlewares.

Les données seront exclusivement stockées en mémoire. Les créneaux seront prédéfinis dans le code. Aucune base de données ni interface graphique n'était attendue.


## Lancer le projet

```bash
npm install
npm run dev
```

Le serveur démarre sur http://localhost:3000.

## Routes

| Méthode | Route | Authentification | Rôle |
|---|---|---|---|
| POST | `/users` | non | Créer un compte |
| POST | `/login` | non | Se connecter et recevoir un jeton |
| GET | `/creneaux` | oui | Lister les créneaux et leur disponibilité |
| POST | `/creneaux/:id/reservation` | oui | Réserver un créneau |

Pour les routes authentifiées, le jeton reçu à la connexion est envoyé dans l'en-tête :
`Authorization: Bearer <jeton>`

### Exemples

Créer un compte (le mot de passe doit contenir au moins 6 caractères) :

```
POST /users
{ "email": "alice@exemple.fr", "password": "secret1" }
```

Se connecter :

```
POST /login
{ "email": "alice@exemple.fr", "password": "secret1" }
```

Réserver le créneau 1 :

```
POST /creneaux/1/reservation
Authorization: Bearer <jeton>
```

### Codes de réponse

| Code | Signification |
|---|---|
| 200 | Connexion réussie, liste des créneaux |
| 201 | Compte créé, créneau réservé |
| 400 | Données invalides (champ manquant, email mal formé, mot de passe trop court, id incorrect) |
| 401 | Jeton manquant ou invalide, identifiants incorrects |
| 404 | Créneau ou adresse introuvable |
| 409 | Email déjà utilisé, créneau déjà réservé |
