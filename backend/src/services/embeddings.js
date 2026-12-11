const { pipeline } = require('@xenova/transformers');

// Cache pour le modèle d'embeddings
let embeddingModel = null;
let qaModel = null;

/**
 * Initialise le modèle d'embeddings
 */
async function initializeEmbeddingModel() {
  if (embeddingModel) {
    return embeddingModel;
  }

  try {
    console.log('🔄 Chargement du modèle d\'embeddings...');
    // Utiliser un modèle multilingue français/anglais
    // sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2 est un bon choix
    // Si ce modèle ne fonctionne pas, on peut utiliser un modèle plus simple
    try {
      embeddingModel = await pipeline(
        'feature-extraction',
        'Xenova/paraphrase-multilingual-MiniLM-L12-v2',
        { 
          quantized: true,
          progress_callback: (progress) => {
            if (progress.status === 'downloading') {
              console.log(`📥 Téléchargement du modèle: ${Math.round(progress.progress * 100)}%`);
            }
          }
        }
      );
      console.log('✅ Modèle d\'embeddings chargé (paraphrase-multilingual-MiniLM-L12-v2)');
    } catch (modelError) {
      console.warn('⚠️ Erreur avec le modèle multilingue, tentative avec un modèle plus simple...');
      // Fallback sur un modèle plus simple
      embeddingModel = await pipeline(
        'feature-extraction',
        'Xenova/all-MiniLM-L6-v2',
        { quantized: true }
      );
      console.log('✅ Modèle d\'embeddings chargé (all-MiniLM-L6-v2)');
    }
    return embeddingModel;
  } catch (error) {
    console.error('❌ Erreur lors du chargement du modèle d\'embeddings:', error);
    console.error('💡 Le modèle sera téléchargé automatiquement au premier usage');
    throw error;
  }
}

/**
 * Génère un embedding pour un texte
 */
async function generateEmbedding(text) {
  try {
    if (!text || typeof text !== 'string' || text.trim().length === 0) {
      return null;
    }

    const model = await initializeEmbeddingModel();
    
    // Nettoyer le texte (supprimer HTML, normaliser)
    let cleanText = text.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    
    // Limiter la longueur du texte (les modèles ont des limites)
    // Pour les modèles de transformers, on compte en tokens, mais on peut approximer avec les caractères
    const maxLength = 500; // Limite approximative en caractères
    const truncatedText = cleanText.length > maxLength 
      ? cleanText.substring(0, maxLength) 
      : cleanText;

    if (truncatedText.trim().length === 0) {
      return null;
    }

    const output = await model(truncatedText, {
      pooling: 'mean', // Pooling moyen pour obtenir un vecteur fixe
      normalize: true  // Normaliser pour la similarité cosinus
    });

    // Convertir le tensor en array JavaScript
    // Le modèle retourne un tensor, on doit extraire les données
    let embedding;
    if (output && output.data) {
      embedding = Array.from(output.data);
    } else if (Array.isArray(output)) {
      embedding = output;
    } else if (output && typeof output.then === 'function') {
      // Si c'est une promesse
      const resolved = await output;
      embedding = Array.isArray(resolved) ? resolved : Array.from(resolved.data || []);
    } else {
      // Essayer d'extraire les données du tensor
      embedding = Array.from(output);
    }
    
    // Vérifier que l'embedding est valide
    if (!embedding || embedding.length === 0) {
      console.warn('⚠️ Embedding vide généré pour le texte:', truncatedText.substring(0, 50));
      return null;
    }
    
    return embedding;
  } catch (error) {
    console.error('❌ Erreur lors de la génération d\'embedding:', error.message);
    // Ne pas bloquer si l'embedding échoue, retourner null pour fallback
    return null;
  }
}

/**
 * Génère des embeddings pour plusieurs textes (batch)
 */
async function generateEmbeddings(texts) {
  try {
    const model = await initializeEmbeddingModel();
    const embeddings = [];

    for (const text of texts) {
      const embedding = await generateEmbedding(text);
      if (embedding) {
        embeddings.push(embedding);
      } else {
        embeddings.push(null);
      }
    }

    return embeddings;
  } catch (error) {
    console.error('❌ Erreur lors de la génération d\'embeddings batch:', error);
    return texts.map(() => null);
  }
}

/**
 * Calcule la similarité cosinus entre deux vecteurs
 */
function cosineSimilarity(vecA, vecB) {
  if (!vecA || !vecB || vecA.length !== vecB.length) {
    return 0;
  }

  let dotProduct = 0;
  let normA = 0;
  let normB = 0;

  for (let i = 0; i < vecA.length; i++) {
    dotProduct += vecA[i] * vecB[i];
    normA += vecA[i] * vecA[i];
    normB += vecB[i] * vecB[i];
  }

  normA = Math.sqrt(normA);
  normB = Math.sqrt(normB);

  if (normA === 0 || normB === 0) {
    return 0;
  }

  return dotProduct / (normA * normB);
}

/**
 * Normalise un texte pour améliorer la tolérance aux fautes de frappe
 */
function normalizeText(text) {
  if (!text || typeof text !== 'string') return '';

  // Normalisation Unicode (NFD -> NFC)
  text = text.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  
  // Minuscules
  text = text.toLowerCase();
  
  // Normaliser les variations communes (htm -> html, js -> javascript, etc.)
  text = text.replace(/\bhtm\b/g, 'html');
  text = text.replace(/\bjs\b/g, 'javascript');
  text = text.replace(/\bcss\b/g, 'css');
  text = text.replace(/\bpy\b/g, 'python');
  
  // Supprimer les caractères spéciaux mais garder les espaces
  text = text.replace(/[^\w\s]/g, ' ');
  
  // Normaliser les espaces multiples
  text = text.replace(/\s+/g, ' ').trim();
  
  return text;
}

/**
 * Calcule la distance de Levenshtein entre deux chaînes
 */
function levenshteinDistance(str1, str2) {
  const m = str1.length;
  const n = str2.length;
  const dp = Array(m + 1).fill(null).map(() => Array(n + 1).fill(0));

  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (str1[i - 1] === str2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      } else {
        dp[i][j] = Math.min(
          dp[i - 1][j] + 1,     // Suppression
          dp[i][j - 1] + 1,     // Insertion
          dp[i - 1][j - 1] + 1  // Substitution
        );
      }
    }
  }

  return dp[m][n];
}

/**
 * Calcule la similarité de chaînes avec tolérance aux fautes de frappe
 */
function fuzzyStringSimilarity(str1, str2) {
  const normalized1 = normalizeText(str1);
  const normalized2 = normalizeText(str2);

  if (normalized1 === normalized2) return 1.0;

  const maxLen = Math.max(normalized1.length, normalized2.length);
  if (maxLen === 0) return 1.0;

  const distance = levenshteinDistance(normalized1, normalized2);
  return 1 - (distance / maxLen);
}

/**
 * Recherche hybride : combine similarité cosinus (embeddings) et fuzzy matching
 */
function hybridSimilarity(queryEmbedding, docEmbedding, queryText, docText, weightEmbedding = 0.7) {
  // Similarité cosinus des embeddings
  const embeddingSim = cosineSimilarity(queryEmbedding, docEmbedding);
  
  // Similarité fuzzy du texte
  const fuzzySim = fuzzyStringSimilarity(queryText, docText);
  
  // Combinaison pondérée
  return (weightEmbedding * embeddingSim) + ((1 - weightEmbedding) * fuzzySim);
}

module.exports = {
  generateEmbedding,
  generateEmbeddings,
  cosineSimilarity,
  normalizeText,
  fuzzyStringSimilarity,
  hybridSimilarity,
  initializeEmbeddingModel
};

