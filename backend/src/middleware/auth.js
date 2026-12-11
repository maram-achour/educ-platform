const jwt = require('jsonwebtoken');
const User = require('../models/User');

// CLÉ SECRÈTE PAR DÉFAUT - MÊME QUE DANS auth.js
const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) throw new Error('JWT_SECRET manquant : définissez-le dans backend/.env (voir .env.example)');

const auth = async (req, res, next) => {
  try {
    const authHeader = req.header('Authorization');
    console.log('🔐 Authorization header:', authHeader ? 'Présent' : 'Manquant');

    if (!authHeader) {
      return res.status(401).json({ message: 'Accès refusé. Token manquant.' });
    }

    const token = authHeader.replace('Bearer ', '').trim();

    if (!token) {
      console.log('❌ Token vide après extraction');
      return res.status(401).json({ message: 'Accès refusé. Token manquant.' });
    }

    console.log('🔑 Token reçu (premiers caractères):', token.substring(0, 20) + '...');
    console.log('🔑 JWT_SECRET utilisé:', JWT_SECRET ? 'OUI' : 'NON');

    let decoded;
    try {
      decoded = jwt.verify(token, JWT_SECRET);
      console.log('✅ Token décodé avec succès. userId:', decoded.userId);
    } catch (jwtError) {
      console.error('❌ Erreur vérification JWT:', jwtError.message);
      return res.status(401).json({
        message: 'Token invalide ou expiré.',
        error: jwtError.message
      });
    }

    const user = await User.findById(decoded.userId);

    if (!user) {
      console.error('❌ Utilisateur non trouvé avec userId:', decoded.userId);
      return res.status(401).json({ message: 'Utilisateur non trouvé.' });
    }

    console.log('✅ Utilisateur trouvé:', user.email);
    req.user = user;
    next();
  } catch (error) {
    console.error('❌ Erreur auth middleware:', error.message);
    console.error('Stack:', error.stack);
    res.status(401).json({
      message: 'Erreur d\'authentification.',
      error: error.message
    });
  }
};

module.exports = auth;