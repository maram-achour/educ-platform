# 🐳 Guide Docker - Plateforme Éducative

## 📚 Qu'est-ce que Docker ?

**Docker** permet de mettre votre application dans des "boîtes" (appelées **conteneurs**) qui contiennent tout ce dont elle a besoin pour fonctionner. C'est comme créer un mini-ordinateur virtuel pour chaque partie de votre application.

### Vocabulaire important :

- **🖼️ Image Docker** = Une "photo" de votre application (comme un modèle/template)
- **📦 Conteneur** = Une copie vivante de l'image qui tourne réellement
- **📝 Dockerfile** = La recette pour créer une image
- **🎼 docker-compose.yml** = Le chef d'orchestre qui gère plusieurs conteneurs ensemble

### Votre projet a 3 conteneurs :

```
┌─────────────────────────────────┐
│  FRONTEND (Angular + Nginx)     │  ← Ce que voit l'utilisateur
│  Port: 80                       │     http://localhost
└────────────┬────────────────────┘
             │
             ▼
┌─────────────────────────────────┐
│  BACKEND (Node.js)              │  ← Votre API
│  Port: 5000                     │     http://localhost:5000
└────────────┬────────────────────┘
             │
             ▼
┌─────────────────────────────────┐
│  MONGODB                        │  ← Base de données
│  Port: 27017                    │
└─────────────────────────────────┘
```

---

## 🚀 DÉMARRAGE RAPIDE

### 1️⃣ Installer Docker Desktop

Téléchargez et installez : https://www.docker.com/products/docker-desktop/

Après installation, vérifiez :
```bash
docker --version
docker-compose --version
```

### 2️⃣ Démarrer votre application

Ouvrez PowerShell dans le dossier `educ-platform` et tapez :

```bash
# Première fois : construire les images et démarrer
docker-compose up --build
```

**⏱️ Attendez 2-5 minutes** (la première fois c'est plus long)

### 3️⃣ Vérifier que ça marche

Ouvrez votre navigateur :

- **Frontend** : http://localhost
- **Backend API** : http://localhost:5000
- **Test API** : http://localhost:5000/api/courses

---

## 🔍 Comment savoir si ça fonctionne ?

### Dans le terminal, vous devriez voir :

```
✅ mongodb      | ... waiting for connections on port 27017
✅ backend      | ✅ MongoDB connecté avec succès
✅ backend      | 🎯 Serveur démarré sur le port 5000
✅ frontend     | ... Nginx started
```

### Commandes pour vérifier :

```bash
# Voir l'état de tous les conteneurs
docker-compose ps

# Vous devriez voir 3 conteneurs avec "Up" dans la colonne State :
# educ-platform-mongodb    Up
# educ-platform-backend    Up
# educ-platform-frontend   Up
```

### Voir les logs en temps réel :

```bash
# Tous les services
docker-compose logs -f

# Un seul service
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f mongodb
```

---

## 📋 Commandes essentielles

### Démarrer / Arrêter

```bash
# Démarrer (après la première fois)
docker-compose up

# Démarrer en arrière-plan (vous pouvez continuer à utiliser le terminal)
docker-compose up -d

# Arrêter tous les conteneurs
docker-compose down

# Arrêter ET supprimer les données MongoDB (⚠️ ATTENTION)
docker-compose down -v
```

### Reconstruire après modifications

```bash
# Si vous modifiez le code, reconstruisez :
docker-compose build

# Puis redémarrez :
docker-compose up
```

### Redémarrer un seul service

```bash
# Redémarrer le backend seulement
docker-compose restart backend

# Redémarrer le frontend seulement
docker-compose restart frontend
```

### Voir ce qui se passe

```bash
# État des conteneurs
docker-compose ps

# Logs de tous les services
docker-compose logs

# Logs d'un service spécifique
docker-compose logs backend

# Suivre les logs en temps réel
docker-compose logs -f
```

---

## 🔧 Accéder à l'intérieur des conteneurs

### Accéder au backend

```bash
# Ouvrir un terminal dans le conteneur backend
docker-compose exec backend sh

# Une fois dedans, vous pouvez :
ls                    # Voir les fichiers
npm run seed          # Exécuter le seed
exit                  # Sortir
```

### Accéder à MongoDB

```bash
# Se connecter à MongoDB
docker-compose exec mongodb mongosh -u admin -p $MONGO_ROOT_PASSWORD

# Une fois connecté :
show dbs              # Voir les bases de données
use edu-platform      # Utiliser votre base
show collections      # Voir les collections
db.courses.find()     # Voir les cours
exit                  # Sortir
```

---

## 🐛 Dépannage

### Problème : "Port already in use" (Port déjà utilisé)

**Cause** : Vous avez déjà MongoDB, le backend ou le frontend qui tourne localement.

**Solution** :
```bash
# Arrêtez vos services locaux :
# - Fermez le terminal où tourne "mongod"
# - Fermez le terminal où tourne "npm run dev" (backend)
# - Fermez le terminal où tourne "ng serve" (frontend)

# Puis relancez Docker :
docker-compose up
```

### Problème : Le frontend ne se connecte pas au backend

**Cause** : L'URL de l'API est incorrecte.

**Solution** : Dans votre code Angular, utilisez `http://localhost:5000` (pas `http://backend:5000`)

### Problème : MongoDB ne démarre pas

```bash
# Voir les logs
docker-compose logs mongodb

# Supprimer les volumes et recommencer
docker-compose down -v
docker-compose up
```

### Problème : Modifications non prises en compte

```bash
# Reconstruire complètement
docker-compose down
docker-compose build --no-cache
docker-compose up
```

---

## 📊 Où sont stockées les données ?

### Dans Docker Desktop (interface graphique)

1. Ouvrez **Docker Desktop**
2. Allez dans **Volumes** (menu de gauche)
3. Vous verrez :
   - `educ-platform_mongodb_data` ← Vos données MongoDB
   - `educ-platform_mongodb_config` ← Configuration MongoDB
   - `educ-platform_backend_logs` ← Logs du backend

### Voir les volumes en ligne de commande

```bash
# Lister tous les volumes
docker volume ls

# Voir les détails d'un volume
docker volume inspect educ-platform_mongodb_data
```

---

## 🎯 Utilisation quotidienne

### Scénario 1 : Développement normal

**Option A** : Utiliser Docker pour tout
```bash
docker-compose up -d
# Votre application tourne sur http://localhost
```

**Option B** : Utiliser Docker uniquement pour MongoDB
```bash
# Démarrer seulement MongoDB
docker-compose up mongodb -d

# Dans un autre terminal
cd backend
npm run dev

# Dans un autre terminal
cd frontend
ng serve
```

### Scénario 2 : Tester en production

```bash
# Construire et démarrer en mode production
docker-compose up --build

# Tester sur http://localhost
```

---

## 💾 Sauvegarder la base de données

### Créer une sauvegarde

```bash
# Créer un backup
docker-compose exec mongodb mongodump --username admin --password $MONGO_ROOT_PASSWORD --authenticationDatabase admin --out /data/backup

# Copier le backup sur votre machine
docker cp educ-platform-mongodb:/data/backup ./backup-mongodb
```

### Restaurer une sauvegarde

```bash
# Copier le backup dans le conteneur
docker cp ./backup-mongodb educ-platform-mongodb:/data/restore

# Restaurer
docker-compose exec mongodb mongorestore --username admin --password $MONGO_ROOT_PASSWORD --authenticationDatabase admin /data/restore
```

---

## 🧹 Nettoyage

### Nettoyer les images inutilisées

```bash
# Supprimer les images non utilisées
docker image prune

# Nettoyer complètement (⚠️ ATTENTION : supprime tout)
docker system prune -a --volumes
```

### Voir l'espace utilisé

```bash
docker system df
```

---

## 📝 Fichiers créés pour Docker

```
educ-platform/
├── docker-compose.yml          # Orchestre les 3 services
├── .dockerignore               # Fichiers à ignorer
│
├── frontend/
│   ├── Dockerfile              # Comment construire l'image du frontend
│   ├── nginx.conf              # Configuration du serveur web
│   └── .dockerignore           # Fichiers à ignorer pour le frontend
│
└── backend/
    ├── Dockerfile              # Comment construire l'image du backend
    ├── .dockerignore           # Fichiers à ignorer pour le backend
    └── .env                    # Variables d'environnement (déjà existant)
```

---

## ⚙️ Variables d'environnement

Votre fichier `backend/.env` existe déjà avec :
```env
MONGODB_URI=mongodb://localhost:27017/edu-platform
JWT_SECRET=$JWT_SECRET
PORT=5000
```

**Note** : Dans Docker, l'URI MongoDB change automatiquement vers :
```
mongodb://admin:$MONGO_ROOT_PASSWORD@mongodb:27017/edu-platform?authSource=admin
```

C'est défini dans `docker-compose.yml` et remplace automatiquement votre `.env` local.

---

## 🎓 Résumé des commandes

```bash
# DÉMARRER
docker-compose up              # Démarrer (voir les logs)
docker-compose up -d           # Démarrer en arrière-plan

# ARRÊTER
docker-compose down            # Arrêter
docker-compose down -v         # Arrêter + supprimer les données

# RECONSTRUIRE
docker-compose build           # Reconstruire les images
docker-compose up --build      # Reconstruire et démarrer

# VOIR L'ÉTAT
docker-compose ps              # État des conteneurs
docker-compose logs            # Voir les logs
docker-compose logs -f         # Suivre les logs en temps réel

# REDÉMARRER
docker-compose restart         # Redémarrer tout
docker-compose restart backend # Redémarrer le backend seulement

# ACCÉDER
docker-compose exec backend sh     # Terminal dans le backend
docker-compose exec mongodb mongosh # MongoDB shell
```

---

## ✅ Checklist de démarrage

- [ ] Docker Desktop installé et lancé
- [ ] Terminal ouvert dans `c:\Users\achou\educ-platform`
- [ ] Commande `docker-compose up --build` exécutée
- [ ] Attendre 2-5 minutes
- [ ] Vérifier http://localhost (frontend)
- [ ] Vérifier http://localhost:5000 (backend)
- [ ] Vérifier `docker-compose ps` (3 conteneurs "Up")

---

**🎉 Voilà ! Votre application est dockerisée !**

Si vous avez des questions ou des problèmes, consultez la section **Dépannage** ci-dessus.
