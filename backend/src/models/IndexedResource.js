const mongoose = require('mongoose');

const indexedResourceSchema = new mongoose.Schema({
  type: { type: String, required: true, enum: ['course', 'tp', 'external'] },
  sourceId: { type: mongoose.Schema.Types.ObjectId, required: true },
  contenu: { type: String, required: true },
  tokens: [String],
  metadata: {
    titre: String,
    langage: String,
    slug: String,
    url: String,
    dateIndexation: { type: Date, default: Date.now }
  },
  vecteurTF: { type: Map, of: Number, default: new Map() },
  // Embedding vector pour la recherche sémantique
  embedding: {
    type: [Number],
    default: null,
    index: false // Pas d'index MongoDB car les vecteurs sont trop grands
  },
  // Chunks pour RAG (segments du contenu avec leurs embeddings)
  chunks: [{
    text: String,
    embedding: [Number],
    startIndex: Number,
    endIndex: Number
  }],
  dateIndexation: { type: Date, default: Date.now }
});

indexedResourceSchema.index({ type: 1 });
indexedResourceSchema.index({ sourceId: 1 });
indexedResourceSchema.index({ 'metadata.langage': 1 });

module.exports = mongoose.model('IndexedResource', indexedResourceSchema);

