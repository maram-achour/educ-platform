const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  nom: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  motDePasse: { type: String, required: true },
  dateInscription: { type: Date, default: Date.now },
  role: { type: String, enum: ['visiteur', 'etudiant', 'admin'], default: 'etudiant' },
  estActif: { type: Boolean, default: true },
  preferences: {
    theme: { type: String, enum: ['light', 'dark'], default: 'light' },
    notifications: { type: Boolean, default: true }
  }
});

userSchema.index({ email: 1 });

module.exports = mongoose.model('User', userSchema);