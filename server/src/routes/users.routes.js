const express = require('express');
const database = require('../database');

const router = express.Router();

// GET /api/users : renvoie la liste des utilisateurs
router.get('/', (req, res) => {
  res.json(database.users);
});

module.exports = router;
