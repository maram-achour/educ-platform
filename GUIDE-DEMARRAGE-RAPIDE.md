# 🚀 Guide de Démarrage Rapide - Chatbot EduBot

## ⚡ Démarrage en 5 étapes

### 1️⃣ Démarrer MongoDB

**Windows** :
- Ouvrez les Services Windows (services.msc)
- Cherchez "MongoDB" et démarrez-le
- OU ouvrez un terminal et exécutez : `mongod`

**Vérification** :
```bash
mongosh mongodb://localhost:27017/edu-platform
```
Si ça fonctionne, MongoDB est démarré ✅

### 2️⃣ Synchroniser les cours avec MongoDB

```bash
cd backend
npm run sync
```

Vous devriez voir :
```
✅ MongoDB connecté
🔄 Synchronisation des cours statiques...
✅ Cours introduction-html créé
✅ Cours introduction-html indexé pour le chatbot
...
📊 Résumé:
   - Cours créés: 4
   - Cours indexés: 4
```

### 3️⃣ Démarrer le backend

```bash
cd backend
npm run dev
```

Vous devriez voir :
```
✅ MongoDB connecté avec succès
🎯 Serveur démarré sur le port 5000
```

### 4️⃣ Démarrer le frontend

Dans un **nouveau terminal** :
```bash
cd frontend
ng serve
```

Vous devriez voir :
```
✔ Compiled successfully.
** Angular Live Development Server is listening on localhost:4200 **
```

### 5️⃣ Tester le chatbot

1. Ouvrez `http://localhost:4200` dans votre navigateur
2. Créez un compte (ou connectez-vous)
3. Cliquez sur la bulle de chat en bas à droite
4. Posez une question : **"Qu'est-ce que HTML ?"**

## ❌ Problèmes courants

### "Aucun cours n'est actuellement indexé"

**Solution** : Exécutez `npm run sync` dans le dossier `backend`

### "Cannot connect to MongoDB"

**Solution** : Démarrez MongoDB (voir étape 1)

### "Unauthorized" ou 401

**Solution** : Connectez-vous via `/login` ou créez un compte via `/register`

### Le chatbot ne répond pas

**Vérifications** :
1. ✅ MongoDB est démarré
2. ✅ Les cours sont synchronisés (`npm run sync`)
3. ✅ Le backend est démarré (`npm run dev`)
4. ✅ Vous êtes connecté (voir le token dans localStorage)
5. ✅ Vérifiez les logs du backend pour les erreurs

## 📋 Checklist complète

- [ ] MongoDB est démarré et accessible
- [ ] Les cours sont synchronisés (`npm run sync`)
- [ ] Le backend est démarré sur le port 5000
- [ ] Le frontend est démarré sur le port 4200
- [ ] Vous êtes connecté (compte créé + login)
- [ ] Le chatbot s'ouvre quand vous cliquez sur la bulle
- [ ] Vous pouvez poser une question et recevoir une réponse

## 🔍 Logs utiles

**Backend** (terminal où `npm run dev` tourne) :
- `🔍 Recherche dans X ressources indexées` = Le chatbot cherche
- `✅ X résultats trouvés` = Des résultats ont été trouvés
- `⚠️ Aucune ressource indexée` = Exécutez `npm run sync`

**Frontend** (console du navigateur F12) :
- Erreurs réseau = Vérifiez que le backend tourne
- Erreurs 401 = Vous n'êtes pas connecté
- Erreurs 500 = Vérifiez les logs du backend

## 📚 Documentation complète

Pour plus de détails, consultez `README-CHATBOT.md`

