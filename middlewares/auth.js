// Middleware : vérifie le jeton avant d'appeler le contrôleur
import { findUserByToken } from '../models/usersModel.js';

export function controlToken(req, res, next) {
  const header = req.headers.authorization;   // ex : "Bearer a1b2c3..."

  // pas d'en-tête = pas de jeton
  if (!header) {
    return res.status(401).json({ message: "Jeton manquant" });
  }

  const token = header.split(" ")[1];   // on garde ce qui est après "Bearer "
  const user = findUserByToken(token);

  // jeton inconnu (inventé, ou serveur redémarré)
  if (!user) {
    return res.status(401).json({ message: "Jeton invalide" });
  }

  req.user = user;   // le contrôleur pourra lire req.user
  next();            // on passe au contrôleur
}