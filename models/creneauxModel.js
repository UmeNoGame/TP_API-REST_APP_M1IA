// Modèle des créneaux
// Créer les listes de créneaux disponibles :
const creneaux = [
  { id: 1, debut: "2026-12-15T09:00", fin: "2026-12-15T10:00", reservePar: null },
  { id: 2, debut: "2026-12-15T10:00", fin: "2026-12-15T11:00", reservePar: null },
  { id: 3, debut: "2026-12-16T11:00", fin: "2026-12-15T12:00", reservePar: null },
  { id: 4, debut: "2026-12-16T14:00", fin: "2026-12-15T12:00", reservePar: null }
];

// Renvoie tous les créneaux.
// 📘 "export" rend la fonction utilisable ailleurs, avec import { nom } from '...'.
export function findAllCreneaux() {
  return creneaux;
}

// fonction pour renvoyer le créneau par id-utilisateur.
export function findCreneauById(id) {
    for (const creneau of creneaux) {   
    if (creneau.id === id) {          
      return creneau;                 
    }
  }
  return undefined;                  
}

export function reserveCreneauById(id, idUtilisateur) {
  const creneau = findCreneauById(id);
  if (!creneau) {
    return null
  }
  if (creneau.reservePar) {
    return false
  }
  creneau.reservePar = idUtilisateur
    return creneau
  };

