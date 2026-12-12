// Contrôleur des utilisateurs
import { findUserByEmail, createUser, createToken } from '../models/usersModel.js';

// crée un compte utilisateur
export function register(req, res) {
  const { email, password } = req.body ?? {};   // ?? {} évite un crash si la requête n'a pas de corps

  // les deux champs doivent exister et être du texte
  if (typeof email !== "string" || typeof password !== "string") {
    return res.status(400).json({ message: "email et password sont obligatoires" });
  }

  // l'email doit ressembler à un email : quelquechose@domaine.extension
  if (!/^\S+@\S+\.\S+$/.test(email)) {
    return res.status(400).json({ message: "Le format de l'email est invalide" });
  }

  // le mot de passe doit faire au moins 6 caractères
  if (password.length < 6) {
    return res.status(400).json({ message: "Le mot de passe doit contenir au moins 6 caractères" });
  }

  // un email ne peut être utilisé qu'une fois
  if (findUserByEmail(email)) {
    return res.status(409).json({ message: "Cet email est déjà utilisé" });
  }

  const user = createUser(email, password);

  // on renvoie l'utilisateur SANS son mot de passe
  return res.status(201).json({ id: user.id, email: user.email });
}

// connecte un utilisateur et lui donne un jeton
export function login(req, res) {
  const { email, password } = req.body ?? {};

  // même vérification que pour l'inscription
  if (typeof email !== "string" || typeof password !== "string") {
    return res.status(400).json({ message: "email et password sont obligatoires" });
  }

  const user = findUserByEmail(email);

  // même message si l'email est inconnu OU si le mot de passe est faux (sécurité)
  if (!user || user.password !== password) {
    return res.status(401).json({ message: "Email ou mot de passe incorrect" });
  }

  const token = createToken(user.id);
  return res.status(200).json({ token });
}