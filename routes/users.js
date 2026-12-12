import { register, login } from '../controllers/usersController.js';

export default function usersRoutes(app) {

  // POST /users = chemin pour créer un compte utilisateur
  app.post("/users", register);

  // POST /login = chemin pour se connecter et recevoir un jeton
  app.post("/login", login);
}