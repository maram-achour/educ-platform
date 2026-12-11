const mongoose = require('mongoose');

// Sous-schéma pour les sources
const sourceSchema = new mongoose.Schema({
  resourceType: { type: String }, // Renommé de 'type' pour éviter le conflit avec Mongoose
  id: { type: mongoose.Schema.Types.ObjectId },
  score: { type: Number },
  extrait: { type: String }
}, { _id: false });

const chatMessageSchema = new mongoose.Schema({
  utilisateur: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  message: { type: String, required: true },
  reponse: String,
  contexte: {
    pageCourante: String,
    coursId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course' },
    tpId: { type: mongoose.Schema.Types.ObjectId, ref: 'TP' }
  },
  sources: [sourceSchema],
  date: { type: Date, default: Date.now },
  sessionId: String
});

chatMessageSchema.index({ utilisateur: 1 });
chatMessageSchema.index({ date: -1 });
chatMessageSchema.index({ sessionId: 1 });

module.exports = mongoose.model('ChatMessage', chatMessageSchema);