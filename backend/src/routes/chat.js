const express = require('express');
const ChatMessage = require('../models/ChatMessage');
const Conversation = require('../models/Conversation');
const auth = require('../middleware/auth');
const {
  generateResponse,
  generateSessionId,
  indexDataSource,
  indexAllDataSources
} = require('../services/chatbot');

const router = express.Router();

// === 💬 Route : Envoyer un message ===
router.post('/message', auth, async (req, res) => {
  try {
    const { message, contexte, conversationId, sessionId, currentUrl } = req.body;
    const finalConversationId = conversationId || sessionId;

    // ✅ Vérification message
    if (!message || message.trim() === '') {
      return res.status(400).json({ error: "Message vide." });
    }

    // ✅ Gérer la conversation
    let conversation;
    if (finalConversationId) {
      conversation = await Conversation.findOne({ _id: finalConversationId, utilisateur: req.user._id });
      if (!conversation) {
        return res.status(404).json({ error: "Conversation non trouvée." });
      }
    } else {
      conversation = new Conversation({
        utilisateur: req.user._id,
        titre: message.trim().substring(0, 50) || 'Nouvelle conversation',
        premierMessage: message.trim(),
        nbMessages: 0,
        estActive: true
      });
      await conversation.save();
    }

    // ✅ Construire le contexte
    let finalContexte = {
      ...contexte,
      currentUrl: currentUrl || contexte?.pageCourante || contexte?.currentUrl
    };

    // ✅ Compléter contexte avec coursSlug
    if (finalContexte.coursSlug && !finalContexte.langage) {
      const Course = require('../models/Course');
      const course = await Course.findOne({ slug: finalContexte.coursSlug });
      if (course) {
        finalContexte.langage = course.langage;
        finalContexte.coursId = course._id.toString();
      }
    }

    // ✅ Définir currentUrl si manquant
    if (!finalContexte.currentUrl && finalContexte.coursSlug) {
      finalContexte.currentUrl = `http://localhost:4200/course/${finalContexte.coursSlug}`;
    }

    console.log('📝 Contexte envoyé au chatbot:', {
      message: message.substring(0, 50),
      currentUrl: finalContexte.currentUrl,
      coursSlug: finalContexte.coursSlug,
      langage: finalContexte.langage
    });

    // ✅ Générer la réponse
    const { reponse, sources, language } = await generateResponse(message, finalContexte);

    // ✅ Sauvegarder le message
    const chat = new ChatMessage({
      utilisateur: req.user._id,
      message: message.trim(),
      reponse,
      contexte: { ...finalContexte, languageDetecte: language },
      sources: sources || [],
      sessionId: conversation._id.toString(),
      date: new Date()
    });
    await chat.save();

    // ✅ Mettre à jour la conversation
    conversation.nbMessages += 1;
    conversation.dateModification = new Date();
    if (!conversation.titre || conversation.titre === 'Nouvelle conversation') {
      conversation.titre = message.trim().substring(0, 50);
    }
    await conversation.save();

    res.json({
      reponse,
      sources,
      language,
      conversationId: conversation._id,
      timestamp: new Date()
    });
  } catch (error) {
    console.error("❌ Erreur backend chat :", error);
    res.status(500).json({
      error: error.message || "Une erreur est survenue lors du traitement de votre message",
      details: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
});

// === 🕒 Route : Historique ===
router.get('/history', auth, async (req, res) => {
  try {
    const { limit = 50, conversationId } = req.query;
    const query = { utilisateur: req.user._id };
    if (conversationId) query.sessionId = conversationId;

    const messages = await ChatMessage.find(query)
      .sort({ date: 1 })
      .limit(parseInt(limit))
      .populate('contexte.coursId', 'titre slug');

    res.json({ messages, total: messages.length });
  } catch (error) {
    console.error("❌ Erreur historique :", error.message);
    res.status(500).json({ error: error.message });
  }
});

// === 📋 Route : Liste des conversations ===
router.get('/conversations', auth, async (req, res) => {
  try {
    const conversations = await Conversation.find({ utilisateur: req.user._id, estActive: true })
      .sort({ dateModification: -1 })
      .limit(50)
      .select('_id titre premierMessage dateCreation dateModification nbMessages');

    res.json({
      conversations: conversations.map(c => ({
        id: c._id,
        titre: c.titre,
        premierMessage: c.premierMessage,
        dateCreation: c.dateCreation,
        dateModification: c.dateModification,
        nbMessages: c.nbMessages
      }))
    });
  } catch (error) {
    console.error("❌ Erreur conversations :", error.message);
    res.status(500).json({ error: error.message });
  }
});

// === 🗑️ Route : Supprimer conversation ===
router.delete('/conversation/:conversationId', auth, async (req, res) => {
  try {
    const { conversationId } = req.params;
    const conversation = await Conversation.findOneAndUpdate(
      { _id: conversationId, utilisateur: req.user._id },
      { estActive: false }
    );
    if (!conversation) return res.status(404).json({ error: "Conversation non trouvée." });

    res.json({ message: "Conversation supprimée avec succès", conversationId });
  } catch (error) {
    console.error("❌ Erreur suppression conversation :", error.message);
    res.status(500).json({ error: error.message });
  }
});

// === 🌐 Route : Indexer une source ===
router.post('/index-source', auth, async (req, res) => {
  try {
    const { url, titre, langage, description } = req.body;
    if (!url) return res.status(400).json({ error: "URL requise." });

    const source = { url, titre, langage, description };
    const indexed = await indexDataSource(source);
    if (!indexed) return res.status(500).json({ error: "Erreur lors de l'indexation de la source." });

    res.json({
      message: "Source indexée avec succès",
      resource: {
        id: indexed._id,
        url: indexed.metadata.url,
        titre: indexed.metadata.titre,
        langage: indexed.metadata.langage,
        chunks: indexed.chunks.length
      }
    });
  } catch (error) {
    console.error("❌ Erreur indexation source :", error.message);
    res.status(500).json({ error: error.message });
  }
});

// === 🌐 Route : Indexer toutes les sources ===
router.post('/index-all-sources', auth, async (req, res) => {
  try {
    indexAllDataSources().catch(err => console.error("Erreur lors de l'indexation des sources:", err));
    res.json({ message: "Indexation des sources démarrée en arrière-plan" });
  } catch (error) {
    console.error("❌ Erreur démarrage indexation :", error.message);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;