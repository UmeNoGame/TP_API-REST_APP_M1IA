// Contrôleur des créneaux
import { findAllCreneaux, reserveCreneauById } from '../models/creneauxModel.js';

// renvoie la liste de tous les créneaux avec leur disponibilité
export function getAllCreneaux(req, res) {
  const liste = [];

  // on indique seulement si le créneau est libre, sans montrer qui l'a réservé
  for (const creneau of findAllCreneaux()) {
    liste.push({
      id: creneau.id,
      debut: creneau.debut,
      fin: creneau.fin,
      disponible: creneau.reservePar === null
    });
  }

  return res.status(200).json(liste);
}

// réserve un créneau pour l'utilisateur connecté
export function reserveCreneau(req, res) {
  const id = Number(req.params.id);   // l'id de l'URL est du texte → on le transforme en nombre

  // l'id doit être un nombre entier (refuse "abc" ou "1.5")
  if (!Number.isInteger(id)) {
    return res.status(400).json({ message: "L'id doit être un nombre entier" });
  }

  // req.user a été ajouté par le middleware controlToken
  const result = reserveCreneauById(id, req.user.id);

  // null = le créneau n'existe pas
  if (result === null) {
    return res.status(404).json({ message: "Créneau introuvable" });
  }

  // false = le créneau est déjà pris
  if (result === false) {
    return res.status(409).json({ message: "Créneau déjà réservé" });
  }

  // sinon : réservation réussie, on renvoie le créneau
  return res.status(201).json(result);
}