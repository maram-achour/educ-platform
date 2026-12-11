const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();

// CLÉ SECRÈTE PAR DÉFAUT - À UTILISER POUR LE DÉVELOPPEMENT
const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) throw new Error('JWT_SECRET manquant : définissez-le dans backend/.env (voir .env.example)');

// Inscription étudiant
router.post('/register', async (req, res) => {
  try {
    const { nom, email, motDePasse } = req.body;
    
    console.log('📝 Tentative d\'inscription:', email);
    
    // Vérifier si l'utilisateur existe déjà
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'Un utilisateur avec cet email existe déjà.' });
    }
    
    // Hasher le mot de passe
    const hashedPassword = await bcrypt.hash(motDePasse, 12);
    
    // Créer l'utilisateur
    const user = new User({
      nom,
      email,
      motDePasse: hashedPassword,
      role: 'etudiant'
    });
    
    await user.save();
    
    // Générer le token JWT
    const token = jwt.sign(
      { userId: user._id }, 
      JWT_SECRET,
      { expiresIn: '30d' }
    );
    
    console.log('✅ Utilisateur créé avec succès:', email);
    
    res.status(201).json({
      message: 'Utilisateur créé avec succès',
      token,
      user: {
        _id: user._id,
        nom: user.nom,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error('❌ Erreur inscription:', error);
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
});

// Connexion
router.post('/login', async (req, res) => {
  try {
    const { email, motDePasse } = req.body;
    
    console.log('🔐 Tentative de connexion:', email);
    
    // Trouver l'utilisateur
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Email ou mot de passe incorrect.' });
    }
    
    // Vérifier le mot de passe
    const isPasswordValid = await bcrypt.compare(motDePasse, user.motDePasse);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Email ou mot de passe incorrect.' });
    }
    
    // Générer le token JWT
    const token = jwt.sign(
      { userId: user._id }, 
      JWT_SECRET,
      { expiresIn: '30d' }
    );
    
    console.log('✅ Connexion réussie:', email);
    
    res.json({
      token,
      user: {
        _id: user._id,
        nom: user.nom,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error('❌ Erreur connexion:', error);
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
});

// Profil utilisateur
router.get('/profile', async (req, res) => {
  try {
    // Pour l'instant, retourner un message simple
    res.json({ message: 'Endpoint profile - à implémenter avec middleware auth' });
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
});

module.exports = router;