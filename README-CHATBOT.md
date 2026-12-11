# 🤖 Guide du Chatbot EduBot

## Problème : Le chatbot ne répond pas

Si le chatbot affiche une erreur ou ne répond pas à vos questions, c'est probablement parce que **les cours n'ont pas été synchronisés avec MongoDB** pour l'indexation.

## ✅ Solution : Synchroniser les cours

### ⚠️ IMPORTANT : Démarrer MongoDB d'abord !

Avant de synchroniser, assurez-vous que **MongoDB est démarré** :

**Windows** :
- Si MongoDB est installé en service, il démarre automatiquement
- Sinon, démarrez-le manuellement depuis le menu Démarrer ou via :
  ```bash
  mongod
  ```

**Vérification** :
```bash
mongosh mongodb://localhost:27017/edu-platform
```

### Option 1 : Via le script npm (Recommandé)

```bash
cd backend
npm run sync
```

### Option 2 : Via l'API REST

```bash
# Avec curl
curl -X POST http://localhost:5000/api/sync

# Ou avec PowerShell (Windows)
Invoke-WebRequest -Uri http://localhost:5000/api/sync -Method POST
```

### Option 3 : Via le navigateur

Ouvrez votre navigateur et allez sur :
```
http://localhost:5000/api/sync
```

Puis utilisez un outil comme Postman ou la console du navigateur pour faire un POST.

## 🔍 Vérification

### 1. Vérifier que MongoDB est démarré

```bash
# Windows (si MongoDB est installé en service)
# Vérifiez dans les services Windows

# Ou testez la connexion
mongosh mongodb://localhost:27017/edu-platform
```

### 2. Vérifier que le backend est démarré

```bash
cd backend
npm run dev
```

Vous devriez voir :
```
✅ MongoDB connecté avec succès
🎯 Serveur démarré sur le port 5000
```

### 3. Vérifier que les cours sont synchronisés

Après avoir exécuté `npm run sync`, vous devriez voir :
```
✅ Cours introduction-html créé
✅ Cours introduction-html indexé pour le chatbot
✅ Cours introduction-css créé
...
📊 Résumé:
   - Cours créés: 4
   - Cours indexés: 4
```

### 4. Vérifier que vous êtes connecté

Le chatbot nécessite une authentification. Assurez-vous d'être connecté :
- Créez un compte via `/register`
- Connectez-vous via `/login`
- Le token JWT sera automatiquement envoyé avec les requêtes

## 🐛 Diagnostic des erreurs

### Erreur : "Aucun cours n'est actuellement indexé"

**Cause** : Les cours n'ont pas été synchronisés avec MongoDB.

**Solution** : Exécutez `npm run sync` dans le dossier `backend`.

### Erreur : "Cannot connect to MongoDB"

**Cause** : MongoDB n'est pas démarré ou l'URI est incorrecte.

**Solution** :
1. Démarrez MongoDB
2. Vérifiez le fichier `.env` dans `backend/` :
   ```
   MONGODB_URI=mongodb://localhost:27017/edu-platform
   ```

### Erreur : "Unauthorized" ou 401

**Cause** : Vous n'êtes pas connecté ou le token JWT est invalide.

**Solution** :
1. Connectez-vous via `/login`
2. Vérifiez que le token est bien stocké dans le localStorage
3. Vérifiez que le backend a bien `JWT_SECRET` dans `.env`

### Erreur : "Une erreur est survenue"

**Cause** : Erreur côté serveur.

**Solution** :
1. Vérifiez les logs du backend dans le terminal
2. Vérifiez la console du navigateur (F12) pour les détails
3. Assurez-vous que toutes les dépendances sont installées :
   ```bash
   cd backend
   npm install
   ```

## 📝 Logs utiles

Le backend affiche des logs détaillés :

- `🔍 Recherche dans X ressources indexées` : Le chatbot cherche dans les ressources
- `✅ X résultats trouvés` : Des résultats ont été trouvés
- `⚠️ Aucune ressource indexée` : Les cours doivent être synchronisés
- `❌ Erreur backend chat` : Une erreur s'est produite (voir le stack trace)

## 🚀 Démarrage complet

1. **Démarrer MongoDB**
   ```bash
   # Si MongoDB est installé en service, il démarre automatiquement
   # Sinon, démarrez-le manuellement
   ```

2. **Démarrer le backend**
   ```bash
   cd backend
   npm install
   npm run sync  # Synchroniser les cours
   npm run dev   # Démarrer le serveur
   ```

3. **Démarrer le frontend**
   ```bash
   cd frontend
   npm install
   ng serve
   ```

4. **Tester le chatbot**
   - Ouvrez `http://localhost:4200`
   - Créez un compte et connectez-vous
   - Cliquez sur la bulle de chat en bas à droite
   - Posez une question comme "Qu'est-ce que HTML ?"

## 📚 Structure des données

Les cours sont stockés de deux façons :

1. **Frontend** : Fichiers HTML statiques dans `frontend/src/app/data/courses.data.ts`
   - Utilisés pour l'affichage des cours

2. **Backend** : Base de données MongoDB
   - Collection `courses` : Les cours
   - Collection `indexedresources` : Les cours indexés pour le chatbot
   - Utilisés pour la recherche et les réponses du chatbot

**Important** : Les deux doivent être synchronisés. Si vous modifiez un cours dans le frontend, vous devez le synchroniser avec le backend.

## 🔄 Re-synchronisation

Si vous modifiez les cours dans `courses.data.ts`, vous devez :

1. Mettre à jour `backend/src/routes/sync-courses.js` avec les mêmes données
2. Exécuter `npm run sync` pour synchroniser

Ou utilisez directement l'endpoint `/api/sync` qui synchronise automatiquement.
