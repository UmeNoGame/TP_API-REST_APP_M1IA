import { controlToken } from '../middlewares/auth.js';
import { getAllCreneaux, reserveCreneau } from '../controllers/creneauxController.js';


export default function creneauxRoutes(app) {

  // GET /creneaux = chemin pour obtenir la liste des créneaux
  app.get("/creneaux", controlToken, getAllCreneaux);

  // POST /creneaux/:id/reservation = chemin pour réserver un créneau
  app.post("/creneaux/:id/reservation", controlToken, reserveCreneau);
}

