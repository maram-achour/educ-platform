const IndexedResource = require('../models/IndexedResource');
const Course = require('../models/Course');
const natural = require('natural');
const stopword = require('stopword');
const { generateEmbedding } = require('./embeddings');

// Stop words en français
const frenchStopWords = stopword.fre || [];

/**
 * Tokenise et nettoie un texte
 */
function tokenize(text) {
  if (!text || typeof text !== 'string') return [];
  
  // Normalisation
  text = text.toLowerCase();
  text = text.replace(/[^\w\s\u00C0-\u017F]/g, ' '); // Garder les accents français
  
  // Tokenisation
  const tokenizer = new natural.WordTokenizer();
  let tokens = tokenizer.tokenize(text) || [];
  
  // Supprimer les stop words et les tokens trop courts
  tokens = tokens.filter(token => 
    token && token.length > 2 && !frenchStopWords.includes(token)
  );
  
  return tokens;
}

/**
 * Calcule le TF (Term Frequency) pour un document
 */
function calculateTF(tokens) {
  const tf = {};
  const totalTerms = tokens.length;
  
  if (totalTerms === 0) return tf;
  
  tokens.forEach(token => {
    tf[token] = (tf[token] || 0) + 1;
  });
  
  // Normalisation
  Object.keys(tf).forEach(term => {
    tf[term] = tf[term] / totalTerms;
  });
  
  return tf;
}

/**
 * Extrait le contenu textuel d'une ressource
 */
function extractText(resource) {
  let content = '';
  
  if (resource.contenu) {
    content += resource.contenu + ' ';
  }
  
  if (resource.description) {
    content += resource.description + ' ';
  }
  
  if (resource.titre) {
    content += resource.titre + ' ';
  }
  
  if (resource.enonce) {
    content += resource.enonce + ' ';
  }
  
  if (resource.blocsCode && Array.isArray(resource.blocsCode)) {
    resource.blocsCode.forEach(block => {
      if (block.description) {
        content += block.description + ' ';
      }
    });
  }
  
  if (resource.motsCles && Array.isArray(resource.motsCles)) {
    content += resource.motsCles.join(' ') + ' ';
  }
  
  return content.trim();
}

/**
 * Extrait les blocs de code d'un contenu markdown
 */
function extractCodeBlocks(content) {
  const codeBlockRegex = /```(\w+)?\n?([\s\S]*?)```/g;
  const blocks = [];
  let match;
  
  while ((match = codeBlockRegex.exec(content)) !== null) {
    blocks.push({
      langage: match[1] || 'text',
      code: match[2].trim(),
      description: extractDescriptionBeforeBlock(match.index, content)
    });
  }
  
  return blocks;
}

/**
 * Extrait la description avant un bloc de code
 */
function extractDescriptionBeforeBlock(index, content) {
  const beforeBlock = content.substring(Math.max(0, index - 200), index);
  const sentences = beforeBlock.split(/[.!?]\s+/);
  return sentences[sentences.length - 1].trim();
}

/**
 * Divise un texte en chunks pour le RAG
 * Chaque chunk fait environ 200-300 mots avec un overlap de 50 mots
 */
function createChunks(text, chunkSize = 300, overlap = 50) {
  if (!text || text.trim().length === 0) return [];
  
  // Nettoyer le HTML si présent
  const cleanText = text.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  
  // Diviser en phrases
  const sentences = cleanText.split(/[.!?]\s+/).filter(s => s.trim().length > 0);
  
  if (sentences.length === 0) {
    // Si pas de phrases, diviser par mots
    const words = cleanText.split(/\s+/);
    const chunks = [];
    for (let i = 0; i < words.length; i += chunkSize - overlap) {
      const chunk = words.slice(i, i + chunkSize).join(' ');
      if (chunk.trim().length > 0) {
        chunks.push({
          text: chunk,
          startIndex: i,
          endIndex: Math.min(i + chunkSize, words.length)
        });
      }
    }
    return chunks;
  }
  
  // Grouper les phrases en chunks
  const chunks = [];
  let currentChunk = [];
  let currentWordCount = 0;
  let startIndex = 0;
  
  for (let i = 0; i < sentences.length; i++) {
    const sentence = sentences[i];
    const wordCount = sentence.split(/\s+/).length;
    
    if (currentWordCount + wordCount > chunkSize && currentChunk.length > 0) {
      // Sauvegarder le chunk actuel
      chunks.push({
        text: currentChunk.join('. ') + '.',
        startIndex: startIndex,
        endIndex: i
      });
      
      // Commencer un nouveau chunk avec overlap
      const overlapSentences = Math.floor(overlap / (wordCount / currentChunk.length));
      currentChunk = currentChunk.slice(-overlapSentences);
      currentWordCount = currentChunk.reduce((sum, s) => sum + s.split(/\s+/).length, 0);
      startIndex = i - overlapSentences;
    }
    
    currentChunk.push(sentence);
    currentWordCount += wordCount;
  }
  
  // Ajouter le dernier chunk
  if (currentChunk.length > 0) {
    chunks.push({
      text: currentChunk.join('. ') + '.',
      startIndex: startIndex,
      endIndex: sentences.length
    });
  }
  
  return chunks;
}

/**
 * Indexe une ressource (Course ou TP)
 */
async function indexResource(resource, type) {
  try {
    // Vérifier si déjà indexé
    const existing = await IndexedResource.findOne({
      type: type,
      sourceId: resource._id
    });
    
    // Extraire le contenu textuel
    const content = extractText(resource);
    
    if (!content || content.trim().length === 0) {
      console.log(`⚠️ Ressource ${resource._id} n'a pas de contenu à indexer`);
      return null;
    }
    
    // Tokeniser
    const tokens = tokenize(content);
    
    if (tokens.length === 0) {
      console.log(`⚠️ Aucun token extrait de la ressource ${resource._id}`);
      return null;
    }
    
    // Calculer TF
    const tf = calculateTF(tokens);
    
    // Préparer les métadonnées
    const metadata = {
      titre: resource.titre || '',
      langage: resource.langage || null,
      slug: resource.slug || null,
      url: resource.url || null,
      dateIndexation: new Date()
    };
    
    // Générer l'embedding pour le contenu complet
    console.log(`🔄 Génération de l'embedding pour ${resource._id}...`);
    const embedding = await generateEmbedding(content);
    
    // Créer des chunks pour le RAG
    console.log(`🔄 Création des chunks pour ${resource._id}...`);
    const chunks = createChunks(content);
    
    // Générer les embeddings pour chaque chunk
    const chunksWithEmbeddings = [];
    for (let i = 0; i < chunks.length; i++) {
      const chunk = chunks[i];
      console.log(`🔄 Génération embedding chunk ${i + 1}/${chunks.length}...`);
      const chunkEmbedding = await generateEmbedding(chunk.text);
      if (chunkEmbedding) {
        chunksWithEmbeddings.push({
          text: chunk.text,
          embedding: chunkEmbedding,
          startIndex: chunk.startIndex,
          endIndex: chunk.endIndex
        });
      }
    }
    
    console.log(`✅ ${chunksWithEmbeddings.length} chunks créés avec embeddings`);
    
    // Créer ou mettre à jour l'index
    const indexedData = {
      type: type,
      sourceId: resource._id,
      contenu: content,
      tokens: tokens,
      vecteurTF: tf,
      embedding: embedding,
      chunks: chunksWithEmbeddings,
      metadata: metadata,
      dateIndexation: new Date()
    };
    
    if (existing) {
      await IndexedResource.updateOne(
        { _id: existing._id },
        { $set: indexedData }
      );
      console.log(`✅ Ressource ${resource._id} réindexée avec embeddings`);
      return await IndexedResource.findById(existing._id);
    } else {
      const indexed = new IndexedResource(indexedData);
      await indexed.save();
      console.log(`✅ Ressource ${resource._id} indexée avec embeddings`);
      return indexed;
    }
  } catch (error) {
    console.error(`❌ Erreur lors de l'indexation de ${resource._id}:`, error);
    throw error;
  }
}

/**
 * Indexe tous les cours
 */
async function indexAllCourses() {
  try {
    const courses = await Course.find({ estActif: true });
    console.log(`📚 Indexation de ${courses.length} cours...`);
    
    for (const course of courses) {
      await indexResource(course, 'course');
    }
    
    console.log('✅ Tous les cours ont été indexés');
  } catch (error) {
    console.error('❌ Erreur lors de l\'indexation des cours:', error);
    throw error;
  }
}

/**
 * Réindexe toutes les ressources
 */
async function reindexAll() {
  console.log('🔄 Début de la réindexation complète...');
  await indexAllCourses();
  console.log('✅ Réindexation complète terminée');
}

module.exports = {
  tokenize,
  calculateTF,
  extractText,
  extractCodeBlocks,
  indexResource,
  indexAllCourses,
  reindexAll
};

