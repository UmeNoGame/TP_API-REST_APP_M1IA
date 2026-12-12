// Modèle des utilisateurs et des jetons
import { randomUUID } from 'crypto';

const users = [];   
const tokens = {}; 

// renvoyer l'utilisateur qui a cet email (ou undefined)
export function findUserByEmail(email) {
  for (const user of users) {
    if (user.email === email) {         
      return user;
    }
  }
  return undefined;
}

// créer un utilisateur, l'ajouter à la liste et le renvoyer
export function createUser(email, password) {
  const id = randomUUID();             
  const user = { id, email, password };
  users.push(user); 
  return user;
}

// créer un jeton pour cet utilisateur et le renvoyer
export function createToken(userId) {
  const token = randomUUID();
  tokens[token] = userId;
  return token;
}

// retrouve si un utilisateur existe à partir d'un jeton 
export function findUserByToken(token) {
  const userId = tokens[token];

  if (!userId) {
    return undefined;
  }

  for (const user of users) {
    if (user.id === userId) {
      return user;
    }
  }
  return undefined;
}