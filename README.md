# 🎓 Educ - Plateforme Éducative

Plateforme éducative inspirée de W3Schools pour l'apprentissage de langages de programmation (HTML, CSS, JavaScript, Python, etc.) avec un chatbot contextualisé basé sur des algorithmes de recherche locale (BM25/TF-IDF).

## 🚀 Fonctionnalités

- 📚 **Cours et TD** : Accès à des cours et travaux pratiques pré-remplis
- 🤖 **EduBot** : Chatbot contextualisé utilisant BM25/TF-IDF (sans API commerciale)
- 🔐 **Authentification JWT** : Système d'inscription et de connexion
- 💬 **Historique de chat** : Sauvegarde et gestion des conversations
- 📱 **Interface moderne** : Design responsive avec TailwindCSS

## 🛠️ Technologies

### Backend
- **Node.js** + **Express**
- **MongoDB** avec Mongoose
- **JWT** pour l'authentification
- **Natural** + **Stopword** pour le traitement du langage naturel
- **BM25/TF-IDF** pour la recherche sémantique

### Frontend
- **Angular 20** (TypeScript)
- **TailwindCSS** pour le design
- Composants standalone

## 📦 Installation

### Prérequis

- Node.js v20.x ou supérieur
- MongoDB v7.0 ou supérieur
- npm v10.x ou supérieur

### Étapes d'installation

#### 1. Cloner le projet

```bash
git clone <url-du-repo>
cd educ-platform
```

#### 2. Backend

```bash
cd backend
npm install
```

Créer un fichier `.env` dans le dossier `backend/` :

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/educ-platform
JWT_SECRET=votre_secret_jwt_super_securise_changez_moi
NODE_ENV=development
```

#### 3. Frontend

```bash
cd frontend
npm install
```

#### 4. Démarrer MongoDB

```bash
# Avec MongoDB installé localement
mongod

# Ou avec Docker
docker run -d -p 27017:27017 --name mongodb mongo:7.0
```

#### 5. Initialiser la base de données

```bash
cd backend
npm run seed
```

Cela créera :
- Des cours d'exemple (HTML, CSS, JavaScript, Python)
- Des TP associés
- Un utilisateur test (email: `etudiant@test.com`, mot de passe: `password123`)
- L'indexation des ressources pour le chatbot

## 🚀 Démarrage

### Backend

```bash
cd backend
npm run dev
```

Le serveur démarre sur `http://localhost:5000`

### Frontend

```bash
cd frontend
npm start
```

L'application démarre sur `http://localhost:4200`

## 📖 Utilisation

### Pour les visiteurs non-inscrits

- Parcourir et lire les cours disponibles
- Le chatbot affiche un message invitant à se connecter

### Pour les utilisateurs inscrits

1. **S'inscrire** : Créer un compte via `/register`
2. **Se connecter** : Se connecter via `/login`
3. **Consulter les cours** : Naviguer dans les cours disponibles
4. **Utiliser EduBot** :
   - Cliquer sur la bulle de chat en bas à droite
   - Poser des questions sur les cours
   - Le bot utilise le contenu de la plateforme pour répondre
5. **Consulter l'historique** : Voir et gérer ses conversations

## 🧠 Fonctionnement du Chatbot

EduBot utilise un système de recherche locale basé sur :

1. **Indexation** : Les cours et TP sont indexés avec tokenisation et calcul TF-IDF
2. **Recherche BM25** : Recherche par similarité avec l'algorithme BM25
3. **Contexte** : Prise en compte de la page actuelle et du langage affiché
4. **Synthèse extractive** : Extraction d'extraits pertinents pour construire la réponse

### Types de questions supportées

- **Explication de code** : "Explique-moi cette fonction"
- **Résumé** : "Résume ce cours"
- **Correction** : "Corrige mon code"
- **Questions générales** : Questions sur le contenu des cours

## 📁 Structure du projet

```
educ-platform/
├── backend/              # API Node.js + Express
│   ├── src/
│   │   ├── models/      # Modèles MongoDB
│   │   ├── routes/      # Routes API
│   │   ├── services/    # Services (chatbot, indexation)
│   │   └── middleware/  # Middleware (auth)
│   └── seed.js          # Script de seeding
├── frontend/            # Application Angular
│   └── src/
│       └── app/
│           ├── components/  # Composants standalone
│           ├── services/    # Services Angular
│           └── models/      # Modèles TypeScript
└── DOCUMENTATION.md     # Documentation complète
```

## 🔌 API Endpoints

### Authentification
- `POST /api/auth/register` - Inscription
- `POST /api/auth/login` - Connexion

### Cours
- `GET /api/courses` - Liste des cours
- `GET /api/courses/langages` - Liste des langages
- `GET /api/courses/:slug` - Détails d'un cours

### TP
- `GET /api/tps` - Liste des TP
- `GET /api/tps/:id` - Détails d'un TP

### Chat
- `POST /api/chat/message` - Envoyer un message (authentifié)
- `GET /api/chat/history` - Historique (authentifié)
- `GET /api/chat/sessions` - Liste des sessions (authentifié)
- `DELETE /api/chat/session/:sessionId` - Supprimer une session (authentifié)

## 🧪 Compte de test

Après avoir exécuté `npm run seed` :

- **Email** : `etudiant@test.com`
- **Mot de passe** : `password123`

## 📝 Notes importantes

- Le chatbot n'utilise **aucune API commerciale** (pas d'OpenAI, pas de Hugging Face)
- Toutes les réponses sont générées à partir du contenu indexé de la plateforme
- L'indexation se fait automatiquement lors du seeding
- Pour réindexer manuellement, utilisez le service d'indexation dans le backend

## 🔧 Développement

### Ajouter un nouveau cours

1. Créer le cours dans MongoDB ou via l'API
2. Réindexer : Le cours sera automatiquement indexé lors de la création
3. Ou réindexer manuellement via le service d'indexation

### Personnaliser le chatbot

Les paramètres BM25 peuvent être ajustés dans `backend/src/services/chatbot.js` :
- `k1` : Paramètre de saturation (défaut: 1.5)
- `b` : Paramètre de normalisation de longueur (défaut: 0.75)

## 📚 Documentation complète

Consultez `DOCUMENTATION.md` pour :
- Architecture détaillée
- Schémas MongoDB complets
- Algorithme du chatbot en détail
- Liste complète des composants Angular
- Guide de build from zero

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à ouvrir une issue ou une pull request.

## 📄 Licence

Ce projet est sous licence MIT.

---

**Version** : 1.0.0  
**Dernière mise à jour** : 2024

