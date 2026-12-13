const express = require('express');
const cors = require('cors');
const usersRoutes = require('./routes/users.routes.js');

const app = express();
const port = 3000;

app.use(cors());

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.use('/api/users', usersRoutes); //route pour les utilisateurs
// Toute route non définie renvoie une erreur 404 en JSON
app.use((req, res) => {
  res.status(404).json({ message: 'Route introuvable' });
});

app.listen(port, () => {
  console.log(`[Index] App listening at http://localhost:${port}`);
});
