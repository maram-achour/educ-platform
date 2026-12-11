# 🖥️ Guide Docker Desktop - Interface Graphique

## 📋 Table des matières
- [Vue d'ensemble](#vue-densemble)
- [Démarrer/Arrêter les conteneurs](#démarrerarrêter-les-conteneurs)
- [Voir les logs](#voir-les-logs)
- [Voir les fichiers](#voir-les-fichiers)
- [Surveiller CPU/RAM](#surveiller-cpuram)
- [Que surveiller au quotidien](#que-surveiller-au-quotidien)

---

## 🎯 Vue d'ensemble

Docker Desktop est l'**interface graphique** qui vous permet de gérer vos conteneurs sans utiliser le terminal. C'est comme un "gestionnaire de tâches" pour vos applications Docker.

---

## ▶️ Démarrer/Arrêter les conteneurs

### 🎯 Utilité
Contrôler quels services tournent sans utiliser le terminal.

### 📍 Où trouver ?
1. Ouvrez **Docker Desktop**
2. Cliquez sur **"Containers"** (menu de gauche)
3. Vous verrez vos 3 conteneurs

### 🔍 Ce que vous voyez

```
┌─────────────────────────────────────────────────────────┐
│ educ-platform                                           │
│ ├─ educ-platform-frontend    ● Running   Port: 80      │
│ ├─ educ-platform-backend     ● Running   Port: 5000    │
│ └─ educ-platform-mongodb     ● Running   Port: 27017   │
└─────────────────────────────────────────────────────────┘
```

### ✅ Indicateurs à surveiller

| Symbole | Signification | Action |
|---------|---------------|--------|
| **● Vert** | Conteneur en marche | ✅ Tout va bien |
| **● Rouge** | Conteneur arrêté | ⚠️ Cliquez sur ▶️ pour démarrer |
| **● Orange** | Conteneur en cours de démarrage | ⏳ Attendez quelques secondes |
| **⚠️ Exited** | Conteneur crashé | 🔍 Vérifiez les logs (voir section suivante) |

### 🎮 Actions possibles

**Bouton ▶️ (Play)** : Démarrer un conteneur arrêté
- **Quand l'utiliser ?** Après avoir arrêté manuellement un service
- **Exemple** : Vous voulez redémarrer seulement le backend

**Bouton ⏸️ (Pause)** : Mettre en pause
- **Quand l'utiliser ?** Rarement, pour économiser des ressources temporairement
- **Note** : Le conteneur reste en mémoire mais ne fait rien

**Bouton ⏹️ (Stop)** : Arrêter complètement
- **Quand l'utiliser ?** Quand vous avez fini de travailler
- **Note** : Libère les ressources (CPU, RAM)

**Bouton 🔄 (Restart)** : Redémarrer
- **Quand l'utiliser ?** Après avoir modifié le code ou en cas de bug
- **Exemple** : Le backend ne répond plus → Restart

**Bouton 🗑️ (Delete)** : Supprimer le conteneur
- **⚠️ ATTENTION** : Ne supprime PAS les données (volumes)
- **Quand l'utiliser ?** Pour reconstruire complètement

---

## 📊 Voir les logs

### 🎯 Utilité
**Les logs = le journal de bord** de votre application. C'est là que vous voyez :
- ✅ Les messages de succès
- ❌ Les erreurs
- 🔍 Les requêtes HTTP
- 📝 Les console.log() de votre code

### 📍 Comment accéder ?
1. Cliquez sur un **conteneur** (ex: `educ-platform-backend`)
2. Onglet **"Logs"** s'ouvre automatiquement

### 🔍 Ce que vous devez voir

#### **MongoDB** (educ-platform-mongodb)
```
✅ BONS SIGNES :
[initandlisten] waiting for connections on port 27017
[initandlisten] MongoDB starting
connection accepted from 172.18.0.3:45678

❌ MAUVAIS SIGNES :
Error: Address already in use
Error: Authentication failed
```

**Que surveiller ?**
- ✅ "waiting for connections" = MongoDB est prêt
- ✅ "connection accepted" = Le backend se connecte
- ❌ "Error" = Problème de connexion ou de port

---

#### **Backend** (educ-platform-backend)
```
✅ BONS SIGNES :
✅ MongoDB connecté avec succès
🎯 Serveur démarré sur le port 5000
📚 API disponible sur: http://localhost:5000
GET /api/courses 200 45ms
POST /api/auth/login 200 123ms

❌ MAUVAIS SIGNES :
❌ Erreur MongoDB: MongoNetworkError
Error: Cannot find module 'express'
TypeError: undefined is not a function
```

**Que surveiller ?**
- ✅ "MongoDB connecté" = Connexion DB OK
- ✅ "Serveur démarré" = API prête
- ✅ "GET /api/..." = Les requêtes fonctionnent
- ❌ "Error" ou "TypeError" = Bug dans le code
- ❌ "MongoNetworkError" = Problème de connexion à MongoDB

---

#### **Frontend** (educ-platform-frontend)
```
✅ BONS SIGNES :
Nginx started
172.17.0.1 - - "GET / HTTP/1.1" 200
172.17.0.1 - - "GET /main.js HTTP/1.1" 200

❌ MAUVAIS SIGNES :
nginx: [emerg] bind() to 0.0.0.0:80 failed
404 Not Found
```

**Que surveiller ?**
- ✅ "Nginx started" = Serveur web démarré
- ✅ "200" = Pages servies correctement
- ❌ "404" = Fichier non trouvé
- ❌ "bind() failed" = Port 80 déjà utilisé

---

### 🛠️ Fonctionnalités utiles des logs

**🔍 Recherche** : Tapez dans la barre de recherche
- Exemple : Cherchez "Error" pour voir toutes les erreurs
- Exemple : Cherchez "GET /api/courses" pour voir les appels API

**📌 Filtrer par niveau** :
- `Error` : Voir uniquement les erreurs
- `Warning` : Voir les avertissements
- `Info` : Voir les informations

**💾 Télécharger** : Bouton "Download logs"
- Utile pour partager avec un collègue ou pour débugger plus tard

**🔄 Auto-scroll** : Active/désactive le défilement automatique
- ✅ Activé : Vous voyez toujours les derniers logs
- ❌ Désactivé : Vous pouvez lire les anciens logs tranquillement

---

## 🔍 Voir les fichiers à l'intérieur

### 🎯 Utilité
Explorer le **système de fichiers** du conteneur, comme si vous ouvriez l'explorateur Windows.

### 📍 Comment accéder ?
1. Cliquez sur un conteneur
2. Onglet **"Files"**

### 🗂️ Structure que vous verrez

#### **Backend** (`educ-platform-backend`)
```
/app/
├── node_modules/        ← Toutes les dépendances npm
├── src/
│   ├── server.js        ← Votre code
│   ├── routes/
│   ├── models/
│   └── services/
├── package.json
└── .env                 ⚠️ Attention : pas visible (exclu par .dockerignore)
```

**Quand l'utiliser ?**
- ✅ Vérifier que vos fichiers sont bien copiés
- ✅ Voir si `node_modules` est complet
- ✅ Débugger : "Est-ce que mon fichier est bien là ?"
- ❌ **NE PAS** modifier les fichiers ici (les changements seront perdus au redémarrage)

---

#### **Frontend** (`educ-platform-frontend`)
```
/usr/share/nginx/html/
├── index.html           ← Votre page principale
├── main.js              ← Code JavaScript compilé
├── styles.css           ← CSS compilé
├── assets/              ← Images, fonts, etc.
└── ...
```

**Quand l'utiliser ?**
- ✅ Vérifier que le build Angular a bien fonctionné
- ✅ Voir la taille des fichiers (optimisation)
- ✅ Vérifier que les assets (images) sont présents

---

#### **MongoDB** (`educ-platform-mongodb`)
```
/data/db/                ← Base de données (fichiers binaires)
/data/configdb/          ← Configuration
```

**Quand l'utiliser ?**
- 🔍 Rarement, sauf pour vérifier l'espace disque utilisé
- ⚠️ **NE JAMAIS** modifier ces fichiers manuellement

---

### 🎮 Actions possibles

**📥 Download** : Télécharger un fichier du conteneur vers votre PC
- Exemple : Télécharger les logs d'erreur

**🔍 Search** : Chercher un fichier spécifique
- Exemple : Chercher "package.json"

---

## 📈 Surveiller CPU/RAM

### 🎯 Utilité
Voir la **consommation de ressources** de chaque conteneur en temps réel.

### 📍 Comment accéder ?
1. Cliquez sur un conteneur
2. Onglet **"Stats"**

### 🔍 Ce que vous voyez

```
┌─────────────────────────────────────────┐
│  CPU Usage:     12.5%                   │
│  Memory Usage:  245 MB / 2 GB (12%)     │
│  Network I/O:   ↓ 1.2 MB  ↑ 450 KB      │
│  Disk I/O:      ↓ 2.1 MB  ↑ 1.8 MB      │
└─────────────────────────────────────────┘
```

### 📊 Indicateurs à surveiller

#### **CPU Usage** (Utilisation processeur)

| Valeur | Signification | Action |
|--------|---------------|--------|
| **0-20%** | ✅ Normal au repos | Rien à faire |
| **20-50%** | ✅ Normal en activité | Rien à faire |
| **50-80%** | ⚠️ Charge élevée | Vérifier les logs, optimiser le code |
| **80-100%** | 🔴 Problème ! | Boucle infinie ? Requête lourde ? |

**Exemples normaux** :
- MongoDB au repos : 1-5%
- Backend au repos : 0-2%
- Backend avec requêtes : 10-30%
- Frontend (Nginx) : 0-1%

---

#### **Memory Usage** (Utilisation RAM)

| Conteneur | RAM normale | RAM élevée | Action |
|-----------|-------------|------------|--------|
| **MongoDB** | 100-500 MB | > 1 GB | Base trop grosse ? Ajouter un index ? |
| **Backend** | 50-200 MB | > 500 MB | Fuite mémoire ? Trop de données en cache ? |
| **Frontend** | 10-50 MB | > 100 MB | Très rare, vérifier Nginx |

**⚠️ Signes de problème** :
- RAM qui **augmente continuellement** = Fuite mémoire
- RAM qui **atteint 100%** = Conteneur va crasher

---

#### **Network I/O** (Réseau)

```
↓ Download : Données reçues
↑ Upload   : Données envoyées
```

**Quand surveiller ?**
- ✅ Voir l'activité en temps réel
- ✅ Vérifier que le frontend communique avec le backend
- ✅ Détecter des requêtes anormales (trop de trafic)

**Exemple normal** :
- Frontend → Backend : Quelques KB par requête
- Backend → MongoDB : Quelques KB à quelques MB selon les données

---

#### **Disk I/O** (Disque)

```
↓ Read  : Lecture sur le disque
↑ Write : Écriture sur le disque
```

**Quand surveiller ?**
- MongoDB : Beaucoup d'écriture = Beaucoup d'insertions/updates
- Backend : Peu d'activité disque normalement
- Frontend : Presque aucune activité

---

## 🎯 Que surveiller au quotidien ?

### ✅ Checklist rapide (30 secondes)

#### **1. État des conteneurs**
```
Docker Desktop → Containers
```
- [ ] Les 3 conteneurs ont un **● vert** ?
- [ ] Aucun conteneur en **"Exited"** ?

#### **2. Logs du backend** (le plus important !)
```
Cliquez sur educ-platform-backend → Logs
```
- [ ] Vous voyez **"✅ MongoDB connecté"** ?
- [ ] Vous voyez **"🎯 Serveur démarré"** ?
- [ ] Pas de ligne rouge avec **"Error"** ?

#### **3. Test rapide dans le navigateur**
- [ ] http://localhost → Votre site s'affiche ?
- [ ] http://localhost:5000 → API répond ?

---

### 🔍 Checklist approfondie (si problème)

#### **Si le site ne charge pas :**
1. **Vérifier les logs du frontend**
   - Cherchez "404" ou "Error"
   - Vérifiez que Nginx a démarré

2. **Vérifier les fichiers du frontend**
   - Onglet "Files" → `/usr/share/nginx/html/`
   - `index.html` est présent ?

#### **Si l'API ne répond pas :**
1. **Vérifier les logs du backend**
   - Cherchez "Error" ou "TypeError"
   - Vérifiez la connexion MongoDB

2. **Vérifier les stats du backend**
   - CPU à 100% ? → Boucle infinie
   - RAM qui augmente ? → Fuite mémoire

#### **Si MongoDB ne se connecte pas :**
1. **Vérifier les logs de MongoDB**
   - Cherchez "Error" ou "failed"
   - Vérifiez "waiting for connections"

2. **Vérifier les stats de MongoDB**
   - Le conteneur tourne bien ?
   - Port 27017 accessible ?

---

## 🎓 Résumé : À quoi ça sert ?

| Fonctionnalité | Utilité | Fréquence d'utilisation |
|----------------|---------|------------------------|
| **▶️ Démarrer/Arrêter** | Contrôler les services | 🟢 Quotidienne |
| **📊 Logs** | Débugger, voir les erreurs | 🟢 Quotidienne |
| **🔍 Fichiers** | Vérifier que tout est copié | 🟡 Occasionnelle |
| **📈 CPU/RAM** | Détecter les problèmes de performance | 🟡 Occasionnelle |

---

## 💡 Conseils pratiques

### 🟢 Développement quotidien
1. **Démarrez** : `docker-compose up -d`
2. **Vérifiez les logs du backend** une fois
3. **Travaillez normalement**
4. **Arrêtez** : `docker-compose down` (en fin de journée)

### 🟡 En cas de bug
1. **Logs** → Cherchez "Error"
2. **Stats** → CPU/RAM anormaux ?
3. **Restart** le conteneur concerné
4. Si ça ne marche pas → `docker-compose down` puis `docker-compose up --build`

### 🔴 En cas de crash
1. **Logs** → Copiez l'erreur
2. **Files** → Vérifiez que les fichiers sont présents
3. **Reconstruisez** : `docker-compose build --no-cache`

---

**🎉 Vous savez maintenant utiliser Docker Desktop comme un pro !**
