const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  titre: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  contenu: { type: String, required: true },
  langage: { type: String, required: true },
  niveau: { type: String, enum: ['débutant', 'intermédiaire', 'avancé'], default: 'débutant' },
  duree: String,
  dateCreation: { type: Date, default: Date.now },
  dateModification: { type: Date, default: Date.now },
  estActif: { type: Boolean, default: true },
  ordre: { type: Number, default: 0 },
  blocsCode: [{
    code: String,
    langage: String,
    description: String
  }],
  motsCles: [String],
  auteur: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
});

courseSchema.index({ slug: 1 });
courseSchema.index({ langage: 1 });
courseSchema.index({ niveau: 1 });
courseSchema.index({ estActif: 1 });

module.exports = mongoose.model('Course', courseSchema);