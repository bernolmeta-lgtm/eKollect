// server.js
const express = require('express');
const path = require('path');
const multer = require('multer'); // si tu utilises upload
const app = express();

// Port pour Render ou local
const PORT = process.env.PORT || 5000;

// Middleware pour JSON et URL-encoded
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Middleware pour servir les fichiers statiques (CSS, JS, images)
app.use(express.static(path.join(__dirname, 'client')));

// Exemple d'upload si tu utilises multer
/*
const upload = multer({ dest: 'uploads/' });
app.post('/upload', upload.single('file'), (req, res) => {
  res.send('Fichier uploadé !');
});
*/

// Route principale
app.get('/', (req, res) => {
  // Chemin relatif, compatible Windows et Linux (Render)
  res.sendFile(path.join(__dirname, 'client', 'index.html'));
});

// Autres routes si besoin
// app.get('/autre', ...)

// Démarrage du serveur
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
