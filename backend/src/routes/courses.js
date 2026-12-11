const express = require('express');
const Course = require('../models/Course');

const router = express.Router();

// Obtenir tous les cours
router.get('/', async (req, res) => {
  try {
    const { langage, niveau, limit = 50, skip = 0 } = req.query;
    
    let filter = { estActif: true };
    
    if (langage) filter.langage = langage;
    if (niveau) filter.niveau = niveau;
    
    const courses = await Course.find(filter)
      .sort({ ordre: 1, dateCreation: -1 })
      .limit(parseInt(limit))
      .skip(parseInt(skip))
      .select('-contenu'); // Exclure le contenu complet de la liste
    
    const total = await Course.countDocuments(filter);
    
    res.json({
      courses,
      total
    });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
});

// Obtenir tous les langages disponibles
router.get('/langages', async (req, res) => {
  try {
    const langages = await Course.distinct('langage', { estActif: true });
    res.json({ langages: langages.sort() });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
});

// Obtenir un cours par slug
router.get('/:slug', async (req, res) => {
  try {
    const course = await Course.findOne({ slug: req.params.slug, estActif: true });
    if (!course) {
      return res.status(404).json({ message: 'Cours non trouvé' });
    }
    res.json(course);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
});

module.exports = router;