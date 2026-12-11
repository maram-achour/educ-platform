# 🤖 Système RAG (Retrieval-Augmented Generation) 100% Local

## Vue d'ensemble

Le chatbot EduBot utilise maintenant un système RAG (Retrieval-Augmented Generation) 100% local, sans aucune API externe. Le système est basé sur :

- **@xenova/transformers** : Modèles d'embeddings et de traitement du langage naturel
- **Similarité cosinus** : Pour trouver les passages les plus pertinents
- **Tolérance aux fautes de frappe** : Normalisation et fuzzy matching
- **QA extractif** : Extraction de réponses à partir des chunks indexés

## Architecture

### 1. Indexation (Indexer)

**Fichier** : `backend/src/services/indexer.js`

- **Tokenisation** : Divise le texte en tokens (mots)
- **Création de chunks** : Divise le contenu en segments de 200-300 mots avec overlap
- **Génération d'embeddings** : Crée des vecteurs sémantiques pour chaque chunk et le document complet
- **Stockage** : Sauvegarde dans MongoDB avec le modèle `IndexedResource`

### 2. Recherche (Chatbot)

**Fichier** : `backend/src/services/chatbot.js`

- **Embedding de la requête** : Génère un vecteur pour la question de l'utilisateur
- **Recherche sémantique** : Compare avec tous les chunks indexés via similarité cosinus
- **Fuzzy matching** : Ajoute une tolérance aux fautes de frappe
- **Score hybride** : Combine similarité sémantique (70%) et fuzzy matching (30%)
- **QA extractif** : Extrait les meilleurs passages pour construire la réponse

### 3. Embeddings

**Fichier** : `backend/src/services/embeddings.js`

- **Modèle** : `Xenova/paraphrase-multilingual-MiniLM-L12-v2` (multilingue français/anglais)
- **Fallback** : `Xenova/all-MiniLM-L6-v2` si le modèle principal échoue
- **Fonctions** :
  - `generateEmbedding(text)` : Génère un vecteur pour un texte
  - `cosineSimilarity(vecA, vecB)` : Calcule la similarité cosinus
  - `normalizeText(text)` : Normalise un texte (tolérance aux fautes)
  - `fuzzyStringSimilarity(str1, str2)` : Calcule la similarité avec tolérance aux fautes

## Utilisation

### 1. Synchroniser les cours

```bash
cd backend
npm run sync
```

Cette commande :
- Charge les cours depuis la base de données
- Génère les embeddings pour chaque cours
- Crée des chunks avec leurs embeddings
- Stocke tout dans MongoDB

**Note** : Le premier lancement peut prendre du temps car le modèle d'embeddings doit être téléchargé (~100-200 MB).

### 2. Utiliser le chatbot

Le chatbot fonctionne automatiquement une fois les cours indexés. Il :
- Comprend les questions même avec des fautes de frappe
- Trouve les passages les plus pertinents dans les cours
- Génère des réponses basées sur le contenu indexé
- Cite les sources (cours/ressources)

### 3. Exemples de questions

Le chatbot comprend maintenant :
- "Qu'est-ce que HTML ?" ✅
- "Qu'est-ce que HTMl ?" ✅ (faute de frappe)
- "Qu'est-ce que htm ?" ✅ (faute de frappe)
- "Explique moi HTML" ✅
- "Comment créer une page HTML ?" ✅

## Tolérance aux fautes de frappe

Le système utilise plusieurs techniques :

1. **Normalisation Unicode** : Supprime les accents pour la comparaison
2. **Distance de Levenshtein** : Calcule la distance entre deux chaînes
3. **Fuzzy matching** : Score de similarité basé sur la distance
4. **Score hybride** : Combine similarité sémantique et fuzzy matching

## Performance

- **Premier chargement** : ~30-60 secondes (téléchargement du modèle)
- **Recherche** : ~100-500ms par requête
- **Indexation** : ~1-5 secondes par cours (selon la taille)

## Fallback

Si les embeddings ne sont pas disponibles ou échouent, le système utilise automatiquement BM25 (recherche textuelle classique) comme fallback.

## Modèle de données

### IndexedResource

```javascript
{
  type: 'course' | 'tp' | 'external',
  sourceId: ObjectId,
  contenu: String,
  tokens: [String],
  embedding: [Number], // Vecteur du document complet
  chunks: [{
    text: String,
    embedding: [Number], // Vecteur du chunk
    startIndex: Number,
    endIndex: Number
  }],
  metadata: {
    titre: String,
    langage: String,
    slug: String,
    url: String
  }
}
```

## Dépannage

### Le modèle ne se charge pas

1. Vérifiez votre connexion Internet (premier téléchargement)
2. Vérifiez l'espace disque (~200 MB nécessaire)
3. Le modèle est téléchargé dans `~/.cache/huggingface/`

### Les embeddings sont null

- Vérifiez que le texte n'est pas vide
- Vérifiez les logs pour les erreurs
- Le système utilisera BM25 en fallback

### La recherche est lente

- Réduisez le nombre de chunks par document
- Utilisez un modèle plus petit (all-MiniLM-L6-v2)
- Limitez le nombre de résultats retournés

## Améliorations futures

- [ ] Cache des embeddings pour éviter les recalculs
- [ ] Index vectoriel (FAISS) pour accélérer la recherche
- [ ] Modèle de génération local pour des réponses plus naturelles
- [ ] Fine-tuning du modèle sur le contenu des cours

