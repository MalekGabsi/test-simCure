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


app.listen(port, () => {
  console.log(`[Index] App listening at http://localhost:${port}`);
});
