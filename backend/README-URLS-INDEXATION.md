# 🌐 Indexation des URLs pour le Chatbot

Ce guide explique comment configurer et utiliser l'indexation d'URLs externes pour enrichir les réponses du chatbot.

## 📋 Vue d'ensemble

Le chatbot peut maintenant charger et indexer du contenu depuis des URLs externes (comme W3Schools, MDN, etc.) pour enrichir ses réponses avec du contenu réel et à jour.

## ⚙️ Configuration

### URLs par défaut (W3Schools)

Par défaut, le chatbot est configuré avec 4 URLs W3Schools :
- **HTML** : https://www.w3schools.com/html/default.asp
- **CSS** : https://www.w3schools.com/css/default.asp
- **JavaScript** : https://www.w3schools.com/js/default.asp
- **Python** : https://www.w3schools.com/python/default.asp

Ces URLs sont automatiquement utilisées si aucune configuration n'est fournie.

### Configuration personnalisée

Pour ajouter vos propres URLs, créez ou modifiez votre fichier `.env` :

```env
CHATBOT_URLS=[
  {"url":"https://www.w3schools.com/html/default.asp","titre":"Tutoriel HTML W3Schools","langage":"HTML"},
  {"url":"https://developer.mozilla.org/fr/docs/Web/HTML","titre":"Documentation HTML MDN","langage":"HTML"},
  {"url":"https://www.w3schools.com/css/default.asp","titre":"Tutoriel CSS W3Schools","langage":"CSS"}
]
```

**Format JSON** : Tableau d'objets avec :
- `url` (requis) : L'URL à indexer
- `titre` (optionnel) : Titre de la ressource
- `langage` (optionnel) : Langage de programmation (HTML, CSS, JavaScript, etc.)

## 🚀 Indexation

### Méthode 1 : Script npm (Recommandé)

```bash
cd backend
npm run index-urls
```

Ce script va :
1. Se connecter à MongoDB
2. Charger le contenu de chaque URL
3. Extraire le texte principal
4. Générer les embeddings
5. Créer des chunks pour le RAG
6. Sauvegarder dans MongoDB

**Durée** : ~2-5 minutes par URL (selon la taille et la connexion)

### Méthode 2 : Via l'API

**Indexer une URL spécifique :**
```bash
POST /api/chat/index-url
Authorization: Bearer YOUR_TOKEN
Content-Type: application/json

{
  "url": "https://www.w3schools.com/html/default.asp",
  "titre": "Tutoriel HTML W3Schools",
  "langage": "HTML"
}
```

**Indexer toutes les URLs configurées :**
```bash
POST /api/chat/index-all-urls
Authorization: Bearer YOUR_TOKEN
```

## 🔍 Comment ça fonctionne

1. **Chargement** : Le système charge le contenu HTML de l'URL
2. **Extraction** : Utilise Cheerio pour extraire le texte principal (retire scripts, styles, navigation)
3. **Indexation** : 
   - Génère un embedding pour le contenu complet
   - Crée des chunks de ~500 caractères
   - Génère un embedding pour chaque chunk
4. **Stockage** : Sauvegarde dans MongoDB avec le type `external`

## 💬 Utilisation dans le Chatbot

Une fois indexées, les URLs sont automatiquement utilisées par le chatbot :

1. **Recherche** : Quand un utilisateur pose une question, le chatbot recherche dans :
   - Les URLs indexées
   - Les cours indexés
   - Les TPs indexés

2. **Enrichissement** : Les meilleurs extraits trouvés sont ajoutés au contexte de la réponse

3. **Sources** : Les sources utilisées sont retournées dans la réponse

### Exemple

**Question** : "comment faire un formulaire en html"

**Réponse** : Le chatbot va :
1. Rechercher dans les ressources indexées
2. Trouver des extraits pertinents de W3Schools HTML
3. Enrichir sa réponse avec ce contenu
4. Retourner les sources utilisées

## 📊 Vérification

Pour vérifier que les URLs sont bien indexées :

```javascript
// Dans MongoDB Compass ou mongo shell
use edu-platform
db.indexedresources.find({ type: "external" })
```

Vous devriez voir les ressources avec :
- `type: "external"`
- `metadata.url`: l'URL indexée
- `chunks`: tableau de chunks avec embeddings

## 🔄 Réindexation

Les URLs sont indexées une seule fois. Pour réindexer (si le contenu a changé) :

1. Supprimer l'ancienne indexation :
```javascript
db.indexedresources.deleteMany({ 
  type: "external", 
  "metadata.url": "https://www.w3schools.com/html/default.asp" 
})
```

2. Réindexer :
```bash
npm run index-urls
```

## ⚠️ Limitations

- **Taille** : Les très grandes pages peuvent prendre du temps à indexer
- **Contenu dynamique** : Seul le contenu HTML statique est indexé (pas le JavaScript)
- **Rate limiting** : Certains sites peuvent bloquer les requêtes automatiques
- **Premier chargement** : Le modèle d'embeddings doit être téléchargé (~100-200 MB) au premier lancement

## 🎯 Bonnes pratiques

1. **URLs pertinentes** : Indexez uniquement des URLs avec du contenu pédagogique pertinent
2. **Langage** : Spécifiez le `langage` pour améliorer la recherche contextuelle
3. **Titres descriptifs** : Utilisez des titres clairs pour identifier les sources
4. **Mise à jour** : Réindexez périodiquement si le contenu change

## 📝 Exemples d'URLs utiles

- **W3Schools** : https://www.w3schools.com/html/default.asp
- **MDN** : https://developer.mozilla.org/fr/docs/Web/HTML
- **Stack Overflow** : (limité, beaucoup de navigation)
- **Documentation officielle** : Python, Node.js, etc.

## 🆘 Dépannage

### L'indexation échoue

- Vérifiez votre connexion Internet
- Vérifiez que l'URL est accessible
- Vérifiez les logs pour les erreurs spécifiques

### Le chatbot ne trouve rien

- Vérifiez que les URLs sont bien indexées dans MongoDB
- Vérifiez que les embeddings sont générés (`embedding` non null)
- Vérifiez que les chunks existent

### Erreur "No embedding model"

- Le modèle d'embeddings doit être téléchargé au premier lancement
- Vérifiez votre connexion Internet
- Le téléchargement peut prendre 1-2 minutes

## 📚 Ressources

- [Documentation RAG](./README-RAG.md)
- [Documentation Embeddings](./src/services/embeddings.js)

