const mongoose = require('mongoose');

const conversationSchema = new mongoose.Schema({
  utilisateur: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  titre: {
    type: String,
    default: 'Nouvelle conversation'
  },
  premierMessage: {
    type: String,
    default: ''
  },
  dateCreation: {
    type: Date,
    default: Date.now
  },
  dateModification: {
    type: Date,
    default: Date.now
  },
  nbMessages: {
    type: Number,
    default: 0
  },
  estActive: {
    type: Boolean,
    default: true
  }
});

// Index pour améliorer les performances
conversationSchema.index({ utilisateur: 1, dateModification: -1 });
conversationSchema.index({ utilisateur: 1, estActive: 1 });

// Mettre à jour la date de modification avant de sauvegarder
conversationSchema.pre('save', function(next) {
  this.dateModification = new Date();
  next();
});

module.exports = mongoose.model('Conversation', conversationSchema);

