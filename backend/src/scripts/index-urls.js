/**
 * Script pour indexer les URLs configurées dans le chatbot
 * 
 * Usage:
 *   node src/scripts/index-urls.js
 * 
 * Ce script va charger et indexer toutes les URLs configurées
 * dans CHATBOT_URLS (ou les URLs par défaut W3Schools)
 */

require('dotenv').config();
const mongoose = require('mongoose');
const { indexAllDataSources } = require('../services/chatbot');

// Configuration MongoDB
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/edu-platform';

async function main() {
  try {
    console.log('🔌 Connexion à MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connecté à MongoDB');

    console.log('\n📚 Démarrage de l\'indexation des URLs...\n');

    // Indexer toutes les URLs configurées

    await indexAllDataSources();

    console.log('\n✅ Indexation terminée avec succès!');
    console.log('\n💡 Les URLs sont maintenant disponibles pour le chatbot.');
    console.log('   Le chatbot utilisera automatiquement ce contenu pour enrichir ses réponses.\n');

  } catch (error) {
    console.error('❌ Erreur lors de l\'indexation:', error);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Déconnecté de MongoDB');
  }
}

// Exécuter le script
if (require.main === module) {
  main();
}

module.exports = { main };

