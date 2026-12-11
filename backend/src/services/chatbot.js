const fetch = require("node-fetch");
const axios = require('axios');
const cheerio = require('cheerio');
const IndexedResource = require('../models/IndexedResource');
const { generateEmbedding, cosineSimilarity, normalizeText, fuzzyStringSimilarity } = require('./embeddings');
const mongoose = require('mongoose');

// ===============================
// ⚙️ CONFIGURATION OLLAMA
// ===============================
const OLLAMA_URL = process.env.OLLAMA_URL || "http://localhost:11434";
const OLLAMA_MODEL = process.env.OLLAMA_MODEL || "llama3.2";

// ===============================
// 🌐 SOURCES DE DONNÉES
// ===============================
const DATA_SOURCES = [
  { url: "https://developer.mozilla.org/fr/docs/Web/HTML", titre: "Documentation HTML MDN", langage: "HTML", description: "Documentation officielle HTML" },
  { url: "https://www.w3schools.com/html/default.asp", titre: "Tutoriel HTML W3Schools", langage: "HTML", description: "Tutoriels pratiques HTML" },
  { url: "https://developer.mozilla.org/fr/docs/Web/CSS", titre: "Documentation CSS MDN", langage: "CSS", description: "Documentation officielle CSS" },
  { url: "https://www.w3schools.com/css/default.asp", titre: "Tutoriel CSS W3Schools", langage: "CSS", description: "Tutoriels pratiques CSS" },
  { url: "https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide", titre: "Guide JavaScript MDN", langage: "JavaScript", description: "Documentation officielle JavaScript" },
  { url: "https://www.w3schools.com/js/default.asp", titre: "Tutoriel JavaScript W3Schools", langage: "JavaScript", description: "Tutoriels pratiques JavaScript" },
  { url: "https://www.w3schools.com/python/default.asp", titre: "Tutoriel Python W3Schools", langage: "Python", description: "Tutoriels pratiques Python" }
];

const LANGUAGE_DETECTION = {
  'html': 'HTML',
  'css': 'CSS',
  'javascript': 'JavaScript',
  'js': 'JavaScript',
  'python': 'Python',
  'php': 'PHP',
  'java': 'Java',
  'react': 'React',
  'angular': 'Angular',
  'vue': 'Vue.js',
  'node': 'Node.js',
  'nodejs': 'Node.js',
  'typescript': 'TypeScript',
  'ts': 'TypeScript'
};

const SEARCH_PARAMS = {
  topResults: 5,
  chunkSize: 500,
  minSimilarity: 0.15,
  embeddingWeight: 0.6,
  textWeight: 0.4
};

// ===============================
// 🧠 INTELLIGENCE DU CHATBOT
// ===============================
async function generateResponse(message, contexte = {}) {
  let detectedLanguage = null; // ✅ Correction
  try {
    console.log('\n🤖 === NOUVELLE REQUÊTE CHATBOT ===');
    console.log(`📝 Message: "${message}"`);
    console.log(`🌍 URL de la page: ${contexte.currentUrl}`);

    detectedLanguage = detectLanguageFromURL(contexte.currentUrl);
    console.log(`🎯 Langage détecté: ${detectedLanguage || 'Aucun'}`);

    const sources = await searchInDataSources(message, detectedLanguage);
    console.log(`📚 Sources trouvées: ${sources.length}`);

    let contextText = '';
    if (sources && sources.length > 0) {
      contextText = sources
        .slice(0, 3)
        .map(s => `Source: ${s.titre}\n${s.extrait}`)
        .join('\n\n');
    }

    const prompt = buildPrompt(message, detectedLanguage, contextText);
    console.log(`🤖 Appel à Ollama (${OLLAMA_MODEL})...`);

    const response = await callOllama(prompt);
    console.log(`✅ Réponse générée avec succès`);

    return { reponse: response, sources: sources || [], language: detectedLanguage };
  } catch (error) {
    console.error("❌ Erreur:", error.message);
    return { reponse: generateSmartFallback(message, detectedLanguage), sources: [], language: detectedLanguage };
  }
}

// ===============================
// 🔗 APPEL OLLAMA API
// ===============================
async function callOllama(prompt, retries = 3) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const response = await fetch(`${OLLAMA_URL}/api/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model: OLLAMA_MODEL, prompt, stream: false, options: { temperature: 0.7, top_p: 0.9, top_k: 40, num_predict: 512 } }),
        timeout: 60000
      });

      if (!response.ok) throw new Error(`Ollama erreur HTTP: ${response.status} ${response.statusText}`);
      const data = await response.json();
      if (data.response) return data.response.trim();
      throw new Error("Réponse Ollama invalide");
    } catch (error) {
      console.error(`⚠️ Erreur Ollama (tentative ${attempt}):`, error.message);
      if (attempt < retries) await new Promise(resolve => setTimeout(resolve, 2000 * attempt));
    }
  }
  throw new Error("Toutes les tentatives Ollama ont échoué");
}

// ===============================
// 🔍 RECHERCHE DANS LES DONNÉES
// ===============================
function detectLanguageFromURL(url) {
  if (!url) return null;
  const match = url.toLowerCase().match(/\/course\/([^\/\?#]+)/);
  if (!match) return null;
  const courseSlug = match[1];
  for (const [keyword, language] of Object.entries(LANGUAGE_DETECTION)) {
    if (courseSlug.includes(keyword)) return language;
  }
  return null;
}

async function searchInDataSources(query, language = null) {
  const enrichedQuery = enrichQuery(query);
  const queryEmbedding = await generateEmbedding(enrichedQuery);
  if (!queryEmbedding) return [];

  let resources = await IndexedResource.find({ type: 'external' }).lean();
  if (language) resources = resources.filter(r => r.metadata.langage === language);

  const results = [];
  const normalizedQuery = normalizeText(query);
  for (const resource of resources) {
    if (!resource.chunks) continue;
    for (const chunk of resource.chunks) {
      if (!chunk.embedding) continue;
      const score = (SEARCH_PARAMS.embeddingWeight * cosineSimilarity(queryEmbedding, chunk.embedding)) +
                    (SEARCH_PARAMS.textWeight * fuzzyStringSimilarity(normalizedQuery, normalizeText(chunk.text)));
      if (score > SEARCH_PARAMS.minSimilarity) {
        results.push({ titre: resource.metadata.titre, url: resource.metadata.url, langage: resource.metadata.langage, score, extrait: chunk.text.substring(0, 300) });
      }
    }
  }
  return results.sort((a, b) => b.score - a.score).slice(0, SEARCH_PARAMS.topResults);
}

// ===============================
// 📦 INDEXATION
// ===============================
async function loadContentFromURL(url) {
  const response = await axios.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' }, timeout: 30000 });
  const $ = cheerio.load(response.data);
  $('script, style, nav, footer, header, aside').remove();
  const content = $('body').text().replace(/\s+/g, ' ').trim();
  return { titre: $('title').text() || '', contenu: content };
}

async function indexDataSource(source) {
  const { url, titre, langage, description } = source;
  const existing = await IndexedResource.findOne({ type: 'external', 'metadata.url': url });
  if (existing) return existing;

  const { contenu } = await loadContentFromURL(url);
  if (!contenu || contenu.length < 100) return null;

  const embedding = await generateEmbedding(contenu);
  const chunks = [];
  for (let i = 0; i < contenu.length; i += SEARCH_PARAMS.chunkSize) {
    const chunkText = contenu.substring(i, i + SEARCH_PARAMS.chunkSize);
    const chunkEmbedding = await generateEmbedding(chunkText);
    if (chunkEmbedding) chunks.push({ text: chunkText, embedding: chunkEmbedding });
  }

  const indexedResource = new IndexedResource({
    type: 'external',
    sourceId: new mongoose.Types.ObjectId(),
    contenu,
    embedding,
    chunks,
    metadata: { titre, langage, description, url, dateIndexation: new Date() }
  });
  await indexedResource.save();
  return indexedResource;
}

async function indexAllDataSources() {
  for (const source of DATA_SOURCES) {
    await indexDataSource(source);
    await new Promise(resolve => setTimeout(resolve, 2000));
  }
}

// ===============================
// 🛠 UTILITAIRES
// ===============================
function buildPrompt(message, language, contextText) {
  let prompt = `Tu es un assistant pédagogique expert en programmation. Tu réponds TOUJOURS en français.`;
  if (language) prompt += ` Tu réponds à une question sur ${language}.`;
  prompt += `\n\nRègles importantes:\n1. Réponds en français avec les termes techniques en anglais\n2. Donne des exemples de code\n3. Utilise Markdown pour le code\n4. Sois clair et pédagogique\n5. Structure avec des titres\n6. Ne répète pas la question`;
  if (contextText) prompt += `\n\nContexte:\n${contextText}`;
  prompt += `\n\nQuestion: ${message}\nRéponds:`;
  return prompt;
}

function enrichQuery(query) {
  const termMapping = { 'formulaire': ['form', '<form>', 'input'], 'lien': ['link', 'href', '<a>'] };
  let enriched = query;
  for (const [french, english] of Object.entries(termMapping)) {
    if (query.toLowerCase().includes(french)) enriched += ' ' + english.join(' ');
  }
  return enriched;
}

function generateSessionId() {
  return Math.random().toString(36).substring(2, 15);
}

// ===============================
// 📦 EXPORTS
// ===============================
module.exports = {
  generateResponse,
  indexAllDataSources,
  indexDataSource,
  loadContentFromURL,
  searchInDataSources,
  detectLanguageFromURL,
  generateSessionId,
  DATA_SOURCES,
  LANGUAGE_DETECTION,
  SEARCH_PARAMS
};