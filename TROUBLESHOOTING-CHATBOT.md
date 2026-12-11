# 🔧 Guide de dépannage du Chatbot

## Problème : Le chatbot ne trouve pas de réponses

Si le chatbot répond "Je n'ai pas trouvé d'information pertinente", voici les étapes pour résoudre le problème :

### 1. Vérifier que MongoDB est démarré

```bash
# Windows (PowerShell)
Get-Service MongoDB

# Linux/Mac
sudo systemctl status mongod
```

Si MongoDB n'est pas démarré, démarrez-le :
```bash
# Windows
net start MongoDB

# Linux/Mac
sudo systemctl start mongod
```

### 2. Synchroniser les cours avec le contenu complet

```bash
cd backend
npm run sync
```

Cette commande va :
- Synchroniser les cours complets dans MongoDB
- Générer les embeddings pour chaque cours
- Indexer le contenu pour la recherche

**Important** : Le premier lancement peut prendre 1-2 minutes car le modèle d'embeddings doit être téléchargé (~100-200 MB).

### 3. Vérifier que les cours sont indexés

Connectez-vous à MongoDB et vérifiez :

```javascript
// Dans MongoDB Compass ou mongo shell
use edu-platform
db.indexedresources.countDocuments({})
```

Si le résultat est 0, les cours ne sont pas indexés. Relancez `npm run sync`.

### 4. Vérifier les logs du backend

Quand vous posez une question au chatbot, vérifiez les logs du backend. Vous devriez voir :

```
🔍 Recherche sémantique dans X ressources indexées
✅ X résultats trouvés pour: "votre question"
```

Si vous voyez :
```
⚠️ Aucune ressource indexée trouvée
```
→ Les cours ne sont pas synchronisés. Exécutez `npm run sync`.

Si vous voyez :
```
⚠️ Aucune ressource avec embeddings trouvée. Utilisation de BM25...
```
→ Les embeddings ne sont pas générés. Vérifiez les erreurs dans les logs lors de `npm run sync`.

### 5. Tester avec BM25 (fallback)

Le système utilise automatiquement BM25 si les embeddings échouent. Si BM25 ne trouve rien non plus, c'est que :
- Les cours ne sont pas dans MongoDB
- Le contenu des cours est vide
- La recherche ne fonctionne pas

## Problème : Le bouton "Nouvelle conversation" ne fonctionne pas

### Solution

Le problème a été corrigé. Le bouton "Nouvelle conversation" :
1. Réinitialise `currentConversationId` à `null`
2. Affiche le message de bienvenue
3. Ne charge pas automatiquement une conversation existante

Quand vous envoyez le premier message dans une nouvelle conversation, le backend créera automatiquement une nouvelle conversation.

## Problème : Le chatbot reste en "typing"

### Solution

Un timeout de 30 secondes a été ajouté. Si le chatbot reste bloqué :
1. Attendez 30 secondes maximum
2. Le système utilisera automatiquement BM25 en fallback
3. Vérifiez les logs du backend pour voir l'erreur

## Questions fréquentes

### Q: Pourquoi "Comment créer une page htm ?" ne fonctionne pas ?

**R:** La normalisation convertit automatiquement "htm" en "html". Si ça ne fonctionne toujours pas :
1. Vérifiez que les cours sont synchronisés : `npm run sync`
2. Vérifiez que le contenu contient "Comment créer une page HTML"
3. Vérifiez les logs du backend pour voir ce qui se passe

### Q: Le chatbot répond mais avec des informations incorrectes

**R:** Cela peut arriver si :
- Les embeddings ne sont pas bien générés
- Le contenu des cours est incomplet
- La recherche trouve des passages non pertinents

Solution : Vérifiez le contenu des cours dans MongoDB et resynchronisez si nécessaire.

### Q: Comment forcer la réindexation complète ?

**R:** 
```bash
cd backend
# Supprimer les ressources indexées (optionnel)
# Puis resynchroniser
npm run sync
```

## Commandes utiles

```bash
# Synchroniser les cours
cd backend
npm run sync

# Vérifier les logs en temps réel
cd backend
npm run dev

# Vérifier MongoDB
mongosh
use edu-platform
db.indexedresources.find().count()
db.courses.find().count()
```

## Support

Si le problème persiste :
1. Vérifiez les logs du backend
2. Vérifiez que MongoDB contient les données
3. Vérifiez que les embeddings sont générés
4. Testez avec une question simple comme "Qu'est-ce que HTML ?"

