import express from 'express';
import usersRoutes from './routes/users.js';
import creneauxRoutes from './routes/creneaux.js';

const app = express();
const PORT = 3000;


app.use(express.json());

// 📘 On appelle chaque fonction de routes en lui donnant l'app :
// elle y ajoute ses app.get / app.post.
usersRoutes(app);
creneauxRoutes(app);

// 404 pour toutes les URL inconnues (doit être APRÈS les routes)
app.use((req, res) => {
  res.status(404).json({ message: "Adresse introuvable" });
});

app.listen(PORT, () => {
  console.log(`Serveur lancé sur http://localhost:${PORT}`);
});