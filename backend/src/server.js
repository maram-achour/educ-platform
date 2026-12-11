// Chargement conditionnel de dotenv (utile en dev, pas nécessaire en Docker si variables injectées)
try {
  require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
} catch (e) {
  console.log('Info: Fichier .env non trouvé ou erreur dotenv (normal en Docker)');
}

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();


console.log('🔑 JWT_SECRET chargé:', process.env.JWT_SECRET ? 'OUI' : 'NON');

// Middleware
app.use(cors({
  origin: 'http://localhost:4200' // URL de l'application Angular
}));
app.use(express.json());

// Connexion MongoDB
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/edu-platform';
mongoose.connect(MONGODB_URI)
  .then(() => console.log('✅ MongoDB connecté avec succès'))
  .catch(err => console.log('❌ Erreur MongoDB:', err));

// Routes de base pour tester
app.get('/', (req, res) => {
  res.json({
    message: '🚀 API Plateforme Éducative en marche!',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth',
      courses: '/api/courses',
      chat: '/api/chat'
    }
  });
});

// Routes API
app.use('/api/auth', require('./routes/auth'));
app.use('/api/courses', require('./routes/courses'));
app.use('/api/chat', require('./routes/chat'));
app.use('/api/sync', require('./routes/sync-courses'));


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🎯 Serveur démarré sur le port ${PORT}`);
  console.log(`📚 API disponible sur: http://localhost:${PORT}`);
});

const chatbot = require('./services/chatbot');

// Au démarrage
chatbot.indexAllDataSources()
  .then(() => console.log('✅ Chatbot prêt !'))
  .catch(err => console.error('❌ Erreur indexation:', err));