# 📚 Documentation Complète - Plateforme Éducative Educ

## 🎯 Vue d'ensemble

**Educ** est une plateforme éducative inspirée de W3Schools, permettant l'apprentissage de langages de programmation (HTML, CSS, JavaScript, Python, etc.) avec un chatbot contextualisé basé sur des algorithmes de recherche locale (BM25/TF-IDF).

---

## 🏗️ Architecture du Projet

### Structure des dossiers

```
educ-platform/
├── backend/                    # Backend Node.js + Express + MongoDB
│   ├── config/
│   │   └── db.js              # Configuration MongoDB
│   ├── src/
│   │   ├── app.js             # Point d'entrée Express
│   │   ├── middleware/
│   │   │   └── auth.js        # Middleware JWT
│   │   ├── models/
│   │   │   ├── User.js        # Modèle utilisateur
│   │   │   ├── Course.js      # Modèle cours
│   │   │   ├── TP.js          # Modèle travaux pratiques
│   │   │   ├── ChatMessage.js # Modèle messages chat
│   │   │   └── IndexedResource.js # Modèle ressources indexées
│   │   ├── routes/
│   │   │   ├── auth.js        # Routes authentification
│   │   │   ├── courses.js     # Routes cours
│   │   │   ├── tps.js         # Routes TP
│   │   │   └── chat.js        # Routes chatbot
│   │   ├── services/
│   │   │   ├── chatbot.js     # Service chatbot (BM25/TF-IDF)
│   │   │   └── indexer.js     # Service d'indexation
│   │   └── seed.js            # Script de seeding
│   ├── uploads/               # Fichiers uploadés (ressources externes)
│   ├── .env                   # Variables d'environnement
│   └── package.json
│
├── frontend/                   # Frontend Angular 20
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/    # Composants standalone
│   │   │   │   ├── sidebar/
│   │   │   │   │   ├── sidebar.component.ts
│   │   │   │   │   ├── sidebar.component.html
│   │   │   │   │   └── sidebar.component.css
│   │   │   │   ├── course-viewer/
│   │   │   │   │   ├── course-viewer.component.ts
│   │   │   │   │   ├── course-viewer.component.html
│   │   │   │   │   └── course-viewer.component.css
│   │   │   │   ├── chatbot/
│   │   │   │   │   ├── chatbot.component.ts
│   │   │   │   │   ├── chatbot.component.html
│   │   │   │   │   └── chatbot.component.css
│   │   │   │   ├── chat-history/
│   │   │   │   │   ├── chat-history.component.ts
│   │   │   │   │   ├── chat-history.component.html
│   │   │   │   │   └── chat-history.component.css
│   │   │   │   ├── login/
│   │   │   │   │   ├── login.component.ts
│   │   │   │   │   ├── login.component.html
│   │   │   │   │   └── login.component.css
│   │   │   │   ├── register/
│   │   │   │   │   ├── register.component.ts
│   │   │   │   │   ├── register.component.html
│   │   │   │   │   └── register.component.css
│   │   │   │   └── home/
│   │   │   │       ├── home.component.ts
│   │   │   │       ├── home.component.html
│   │   │   │       └── home.component.css
│   │   │   ├── services/
│   │   │   │   ├── auth.service.ts
│   │   │   │   ├── courses.service.ts
│   │   │   │   └── chat.service.ts
│   │   │   ├── guards/
│   │   │   │   └── auth.guard.ts
│   │   │   ├── models/
│   │   │   │   ├── user.model.ts
│   │   │   │   ├── course.model.ts
│   │   │   │   └── chat.model.ts
│   │   │   ├── app.component.ts
│   │   │   ├── app.component.html
│   │   │   ├── app.component.css
│   │   │   ├── app.config.ts
│   │   │   └── app.routes.ts
│   │   ├── index.html
│   │   ├── main.ts
│   │   └── styles.css
│   ├── tailwind.config.js
│   ├── angular.json
│   └── package.json
│
└── README.md
```

---

## 📦 Installation et Configuration

### Prérequis

- **Node.js** : v20.x ou supérieur
- **MongoDB** : v7.0 ou supérieur
- **npm** : v10.x ou supérieur
- **Angular CLI** : v20.x

### Commandes d'installation

#### 1. Installation globale Angular CLI
```bash
npm install -g @angular/cli@20.3.6
```

#### 2. Backend

```bash
cd backend
npm install
```

**Dépendances backend** (versions recommandées) :
```json
{
  "express": "^4.21.2",
  "mongoose": "^7.0.0",
  "jsonwebtoken": "^9.0.0",
  "bcryptjs": "^2.4.3",
  "cors": "^2.8.5",
  "dotenv": "^16.0.3",
  "natural": "^6.12.0",
  "stopword": "^2.0.11",
  "cheerio": "^1.0.0-rc.12"
}
```

#### 3. Frontend

```bash
cd frontend
npm install
```

**Dépendances frontend** (versions recommandées) :
```json
{
  "@angular/core": "^20.3.0",
  "@angular/common": "^20.3.0",
  "@angular/router": "^20.3.0",
  "@angular/forms": "^20.3.0",
  "@angular/platform-browser": "^20.3.0",
  "tailwindcss": "^3.4.0",
  "rxjs": "~7.8.0"
}
```

#### 4. Configuration TailwindCSS

```bash
cd frontend
npx tailwindcss init
```

#### 5. Variables d'environnement

Créer `backend/.env` :
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/educ-platform
JWT_SECRET=votre_secret_jwt_super_securise_changez_moi
NODE_ENV=development
```

#### 6. Initialisation MongoDB

```bash
# Démarrer MongoDB (selon votre installation)
mongod

# Ou avec Docker
docker run -d -p 27017:27017 --name mongodb mongo:7.0
```

#### 7. Seeding des données

```bash
cd backend
npm run seed
```

---

## 🗄️ Schémas MongoDB

### 1. User (Utilisateur)

```javascript
{
  _id: ObjectId,
  nom: String,              // Requis
  email: String,            // Requis, unique
  motDePasse: String,       // Requis, hashé avec bcrypt
  dateInscription: Date,    // Défaut: Date.now()
  role: String,             // Enum: ['visiteur', 'etudiant', 'admin'], défaut: 'etudiant'
  estActif: Boolean,        // Défaut: true
  preferences: {
    theme: String,          // 'light' | 'dark'
    notifications: Boolean
  }
}
```

**Index** : `email` (unique)

---

### 2. Course (Cours)

```javascript
{
  _id: ObjectId,
  titre: String,            // Requis
  slug: String,             // Requis, unique (ex: "introduction-html")
  description: String,      // Requis
  contenu: String,          // Requis, contenu markdown/HTML
  langage: String,          // Requis (ex: "HTML", "CSS", "JavaScript", "Python")
  niveau: String,           // Enum: ['débutant', 'intermédiaire', 'avancé']
  duree: String,            // Ex: "2h 30min"
  dateCreation: Date,       // Défaut: Date.now()
  dateModification: Date,   // Défaut: Date.now()
  estActif: Boolean,        // Défaut: true
  ordre: Number,            // Pour l'ordre d'affichage
  blocsCode: [{             // Blocs de code extraits
    code: String,
    langage: String,        // 'html', 'css', 'js', 'python', etc.
    description: String
  }],
  motsCles: [String],       // Pour l'indexation
  auteur: ObjectId          // Référence User (optionnel)
}
```

**Index** : 
- `slug` (unique)
- `langage`
- `niveau`
- `estActif`

---

### 3. TP (Travaux Pratiques)

```javascript
{
  _id: ObjectId,
  titre: String,            // Requis
  description: String,      // Requis
  enonce: String,           // Requis, contenu markdown
  solution: String,         // Solution proposée (optionnel)
  cours: ObjectId,          // Référence Course, requis
  difficulte: String,       // Enum: ['facile', 'moyen', 'difficile']
  dureeEstimee: Number,     // En minutes
  dateCreation: Date,       // Défaut: Date.now()
  estActif: Boolean,        // Défaut: true
  blocsCode: [{             // Blocs de code de l'énoncé
    code: String,
    langage: String,
    description: String
  }]
}
```

**Index** : 
- `cours`
- `difficulte`
- `estActif`

---

### 4. ChatMessage (Message de Chat)

```javascript
{
  _id: ObjectId,
  utilisateur: ObjectId,    // Référence User, requis
  message: String,          // Requis, message utilisateur
  reponse: String,          // Réponse du bot
  contexte: {               // Contexte de la conversation
    pageCourante: String,   // URL ou ID de la page
    coursId: ObjectId,      // ID du cours affiché (optionnel)
    tpId: ObjectId          // ID du TP affiché (optionnel)
  },
  sources: [{               // Sources utilisées pour la réponse
    type: String,           // 'course', 'tp', 'external'
    id: ObjectId,           // ID de la ressource
    score: Number,          // Score de pertinence
    extrait: String         // Extrait utilisé
  }],
  date: Date,               // Défaut: Date.now()
  sessionId: String         // ID de session pour grouper les conversations
}
```

**Index** : 
- `utilisateur`
- `date`
- `sessionId`

---

### 5. IndexedResource (Ressource Indexée)

```javascript
{
  _id: ObjectId,
  type: String,             // 'course', 'tp', 'external'
  sourceId: ObjectId,       // ID de la ressource source
  contenu: String,          // Contenu textuel indexé
  tokens: [String],         // Tokens après tokenisation
  metadata: {
    titre: String,
    langage: String,
    url: String,            // Pour ressources externes
    dateIndexation: Date
  },
  vecteurTF: Map,           // Vecteur TF (terme -> fréquence)
  vecteurIDF: Map,          // Vecteur IDF (terme -> IDF)
  dateIndexation: Date      // Défaut: Date.now()
}
```

**Index** : 
- `type`
- `sourceId`
- `metadata.langage`

---

## 🔌 Endpoints API

### Base URL : `http://localhost:5000/api`

### Authentification (`/api/auth`)

#### POST `/api/auth/register`
**Description** : Inscription d'un nouvel utilisateur

**Request Body** :
```json
{
  "nom": "Jean Dupont",
  "email": "jean@example.com",
  "motDePasse": "motdepasse123"
}
```

**Response 201** :
```json
{
  "message": "Utilisateur créé avec succès",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "...",
    "nom": "Jean Dupont",
    "email": "jean@example.com",
    "role": "etudiant"
  }
}
```

**Erreurs** :
- `400` : Email déjà utilisé
- `400` : Données invalides

---

#### POST `/api/auth/login`
**Description** : Connexion utilisateur

**Request Body** :
```json
{
  "email": "jean@example.com",
  "motDePasse": "motdepasse123"
}
```

**Response 200** :
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "...",
    "nom": "Jean Dupont",
    "email": "jean@example.com",
    "role": "etudiant"
  }
}
```

**Erreurs** :
- `401` : Identifiants invalides

---

### Cours (`/api/courses`)

#### GET `/api/courses`
**Description** : Liste tous les cours actifs

**Query Parameters** :
- `langage` (optionnel) : Filtrer par langage
- `niveau` (optionnel) : Filtrer par niveau
- `limit` (optionnel) : Nombre de résultats (défaut: 50)
- `skip` (optionnel) : Pagination

**Response 200** :
```json
{
  "courses": [
    {
      "_id": "...",
      "titre": "Introduction à HTML",
      "slug": "introduction-html",
      "description": "...",
      "langage": "HTML",
      "niveau": "débutant",
      "duree": "2h",
      "dateCreation": "2024-01-01T00:00:00.000Z"
    }
  ],
  "total": 10
}
```

---

#### GET `/api/courses/:slug`
**Description** : Détails d'un cours par slug

**Response 200** :
```json
{
  "_id": "...",
  "titre": "Introduction à HTML",
  "slug": "introduction-html",
  "description": "...",
  "contenu": "# Introduction\n\n...",
  "langage": "HTML",
  "niveau": "débutant",
  "blocsCode": [
    {
      "code": "<html>...</html>",
      "langage": "html",
      "description": "Structure de base"
    }
  ],
  "motsCles": ["html", "structure", "balises"]
}
```

**Erreurs** :
- `404` : Cours non trouvé

---

#### GET `/api/courses/langages`
**Description** : Liste tous les langages disponibles

**Response 200** :
```json
{
  "langages": ["HTML", "CSS", "JavaScript", "Python", "Java", "C++"]
}
```

---

### Travaux Pratiques (`/api/tps`)

#### GET `/api/tps`
**Description** : Liste tous les TP actifs

**Query Parameters** :
- `cours` (optionnel) : Filtrer par ID de cours
- `difficulte` (optionnel) : Filtrer par difficulté

**Response 200** :
```json
{
  "tps": [
    {
      "_id": "...",
      "titre": "Créer votre première page HTML",
      "description": "...",
      "cours": "...",
      "difficulte": "facile",
      "dureeEstimee": 30
    }
  ],
  "total": 5
}
```

---

#### GET `/api/tps/:id`
**Description** : Détails d'un TP

**Response 200** :
```json
{
  "_id": "...",
  "titre": "Créer votre première page HTML",
  "description": "...",
  "enonce": "## Exercice\n\n...",
  "solution": "## Solution\n\n...",
  "cours": {
    "_id": "...",
    "titre": "Introduction à HTML"
  },
  "difficulte": "facile",
  "blocsCode": [...]
}
```

---

### Chatbot (`/api/chat`)

#### POST `/api/chat/message` (Authentifié)
**Description** : Envoyer un message au chatbot

**Headers** :
```
Authorization: Bearer <token>
```

**Request Body** :
```json
{
  "message": "Explique-moi les balises HTML",
  "contexte": {
    "pageCourante": "/courses/introduction-html",
    "coursId": "...",
    "tpId": null
  }
}
```

**Response 200** :
```json
{
  "reponse": "Les balises HTML sont des éléments qui structurent...",
  "sources": [
    {
      "type": "course",
      "id": "...",
      "score": 0.85,
      "extrait": "Les balises HTML permettent de structurer..."
    }
  ],
  "sessionId": "session-123",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

**Erreurs** :
- `401` : Non authentifié
- `400` : Message vide

---

#### GET `/api/chat/history` (Authentifié)
**Description** : Récupérer l'historique des conversations

**Query Parameters** :
- `limit` (optionnel) : Nombre de messages (défaut: 50)
- `sessionId` (optionnel) : Filtrer par session

**Response 200** :
```json
{
  "messages": [
    {
      "_id": "...",
      "message": "Explique-moi les balises HTML",
      "reponse": "Les balises HTML sont...",
      "contexte": {...},
      "sources": [...],
      "date": "2024-01-01T00:00:00.000Z",
      "sessionId": "session-123"
    }
  ],
  "total": 10
}
```

---

#### GET `/api/chat/sessions` (Authentifié)
**Description** : Liste toutes les sessions de chat

**Response 200** :
```json
{
  "sessions": [
    {
      "sessionId": "session-123",
      "premierMessage": "Explique-moi...",
      "dernierMessage": "Merci !",
      "dateDebut": "2024-01-01T00:00:00.000Z",
      "dateFin": "2024-01-01T01:00:00.000Z",
      "nbMessages": 5
    }
  ]
}
```

---

#### DELETE `/api/chat/session/:sessionId` (Authentifié)
**Description** : Supprimer une session de chat

**Response 200** :
```json
{
  "message": "Session supprimée avec succès"
}
```

---

## 🧩 Composants Angular

### 1. SidebarComponent

**Fichiers** :
- `sidebar.component.ts`
- `sidebar.component.html`
- `sidebar.component.css`

**Rôle** : Menu latéral affichant la liste des langages et navigation

**Inputs** :
- `isOpen: boolean` - État d'ouverture/fermeture
- `currentLangage: string | null` - Langage actuellement sélectionné

**Outputs** :
- `langageSelected: EventEmitter<string>` - Émis quand un langage est sélectionné
- `closeSidebar: EventEmitter<void>` - Émis pour fermer la sidebar

**Méthodes** :
- `selectLangage(langage: string): void`
- `toggleSidebar(): void`

---

### 2. CourseViewerComponent

**Fichiers** :
- `course-viewer.component.ts`
- `course-viewer.component.html`
- `course-viewer.component.css`

**Rôle** : Affiche le contenu d'un cours avec syntax highlighting

**Inputs** :
- `courseSlug: string` - Slug du cours à afficher

**Outputs** :
- `courseLoaded: EventEmitter<Course>` - Émis quand le cours est chargé

**Méthodes** :
- `loadCourse(slug: string): void`
- `highlightCode(code: string, langage: string): string`

**Services utilisés** :
- `CoursesService`

---

### 3. ChatbotComponent

**Fichiers** :
- `chatbot.component.ts`
- `chatbot.component.html`
- `chatbot.component.css`

**Rôle** : Interface de chat avec EduBot

**Inputs** :
- `isOpen: boolean` - État d'ouverture/fermeture
- `contexte: ChatContexte | null` - Contexte de la page actuelle

**Outputs** :
- `closeChat: EventEmitter<void>` - Émis pour fermer le chat

**Propriétés** :
- `messages: Message[]` - Liste des messages
- `isLoading: boolean` - État de chargement
- `isAuthenticated: boolean` - État d'authentification

**Méthodes** :
- `sendMessage(message: string): void`
- `loadHistory(): void`
- `scrollToBottom(): void`

**Services utilisés** :
- `ChatService`
- `AuthService`

---

### 4. ChatHistoryComponent

**Fichiers** :
- `chat-history.component.ts`
- `chat-history.component.html`
- `chat-history.component.css`

**Rôle** : Affiche et gère l'historique des conversations

**Inputs** : Aucun

**Outputs** :
- `sessionSelected: EventEmitter<string>` - Émis quand une session est sélectionnée

**Propriétés** :
- `sessions: ChatSession[]` - Liste des sessions
- `selectedSession: string | null` - Session sélectionnée

**Méthodes** :
- `loadSessions(): void`
- `deleteSession(sessionId: string): void`
- `selectSession(sessionId: string): void`

**Services utilisés** :
- `ChatService`

---

### 5. LoginComponent

**Fichiers** :
- `login.component.ts`
- `login.component.html`
- `login.component.css`

**Rôle** : Formulaire de connexion

**Outputs** :
- `loginSuccess: EventEmitter<void>` - Émis après connexion réussie

**Méthodes** :
- `onSubmit(): void`
- `navigateToRegister(): void`

**Services utilisés** :
- `AuthService`

---

### 6. RegisterComponent

**Fichiers** :
- `register.component.ts`
- `register.component.html`
- `register.component.css`

**Rôle** : Formulaire d'inscription

**Outputs** :
- `registerSuccess: EventEmitter<void>` - Émis après inscription réussie

**Méthodes** :
- `onSubmit(): void`
- `navigateToLogin(): void`

**Services utilisés** :
- `AuthService`

---

### 7. HomeComponent

**Fichiers** :
- `home.component.ts`
- `home.component.html`
- `home.component.css`

**Rôle** : Page d'accueil avec liste des cours

**Propriétés** :
- `courses: Course[]` - Liste des cours
- `langages: string[]` - Liste des langages

**Méthodes** :
- `loadCourses(): void`
- `filterByLangage(langage: string): void`

**Services utilisés** :
- `CoursesService`

---

## 🤖 Algorithme du Chatbot (BM25/TF-IDF)

### Vue d'ensemble

Le chatbot EduBot utilise une approche hybride :
1. **Indexation** : Indexation des cours, TP et ressources externes
2. **Recherche** : Recherche par similarité avec BM25
3. **Synthèse** : Extraction et reformulation des réponses
4. **Contexte** : Prise en compte du contexte de la page

---

### 1. Indexation des ressources

#### Étape 1 : Tokenisation et nettoyage

```javascript
function tokenize(text) {
  // 1. Normalisation
  text = text.toLowerCase();
  text = text.replace(/[^\w\s]/g, ' '); // Supprimer ponctuation
  
  // 2. Tokenisation
  const tokens = text.split(/\s+/);
  
  // 3. Suppression des stop words (français)
  const stopWords = ['le', 'la', 'les', 'un', 'une', 'de', 'du', 'des', 
                     'et', 'ou', 'mais', 'pour', 'avec', 'sans', 'dans', 
                     'sur', 'par', 'est', 'sont', 'être', 'avoir', 'faire'];
  
  return tokens.filter(token => 
    token.length > 2 && !stopWords.includes(token)
  );
}
```

#### Étape 2 : Calcul TF (Term Frequency)

```javascript
function calculateTF(tokens) {
  const tf = {};
  const totalTerms = tokens.length;
  
  tokens.forEach(token => {
    tf[token] = (tf[token] || 0) + 1;
  });
  
  // Normalisation
  Object.keys(tf).forEach(term => {
    tf[term] = tf[term] / totalTerms;
  });
  
  return tf;
}
```

#### Étape 3 : Calcul IDF (Inverse Document Frequency)

```javascript
function calculateIDF(term, allDocuments) {
  let documentsContainingTerm = 0;
  
  allDocuments.forEach(doc => {
    if (doc.tokens.includes(term)) {
      documentsContainingTerm++;
    }
  });
  
  if (documentsContainingTerm === 0) return 0;
  
  return Math.log(allDocuments.length / documentsContainingTerm);
}
```

#### Étape 4 : Indexation complète

```javascript
async function indexResource(resource) {
  // 1. Extraire le contenu textuel
  const content = extractText(resource);
  
  // 2. Tokeniser
  const tokens = tokenize(content);
  
  // 3. Calculer TF
  const tf = calculateTF(tokens);
  
  // 4. Sauvegarder dans MongoDB
  const indexed = new IndexedResource({
    type: resource.type,
    sourceId: resource._id,
    contenu: content,
    tokens: tokens,
    vecteurTF: tf,
    metadata: {
      titre: resource.titre,
      langage: resource.langage || null,
      url: resource.url || null,
      dateIndexation: new Date()
    }
  });
  
  await indexed.save();
  
  return indexed;
}
```

---

### 2. Recherche BM25

#### Algorithme BM25

```javascript
function calculateBM25Score(query, document, allDocuments, k1 = 1.5, b = 0.75) {
  const queryTerms = tokenize(query);
  let score = 0;
  
  // Longueur moyenne des documents
  const avgDocLength = allDocuments.reduce((sum, doc) => 
    sum + doc.tokens.length, 0) / allDocuments.length;
  
  queryTerms.forEach(term => {
    // Fréquence du terme dans le document
    const termFreq = document.tokens.filter(t => t === term).length;
    
    if (termFreq === 0) return;
    
    // Nombre de documents contenant le terme
    const docFreq = allDocuments.filter(doc => 
      doc.tokens.includes(term)
    ).length;
    
    if (docFreq === 0) return;
    
    // Calcul IDF
    const idf = Math.log((allDocuments.length - docFreq + 0.5) / 
                         (docFreq + 0.5));
    
    // Calcul score BM25
    const numerator = termFreq * (k1 + 1);
    const denominator = termFreq + k1 * (1 - b + b * 
                         (document.tokens.length / avgDocLength));
    
    score += idf * (numerator / denominator);
  });
  
  return score;
}
```

#### Recherche avec contexte

```javascript
async function searchWithContext(query, contexte, limit = 5) {
  // 1. Récupérer toutes les ressources indexées
  const allResources = await IndexedResource.find({}).lean();
  
  // 2. Filtrer par contexte si disponible
  let filteredResources = allResources;
  
  if (contexte.coursId) {
    // Prioriser le cours actuel
    const currentCourse = allResources.filter(r => 
      r.type === 'course' && r.sourceId.toString() === contexte.coursId
    );
    filteredResources = [...currentCourse, ...allResources];
  }
  
  if (contexte.langage) {
    // Prioriser le langage actuel
    filteredResources = filteredResources.sort((a, b) => {
      const aMatch = a.metadata.langage === contexte.langage ? 1 : 0;
      const bMatch = b.metadata.langage === contexte.langage ? 1 : 0;
      return bMatch - aMatch;
    });
  }
  
  // 3. Calculer les scores BM25
  const scoredResources = filteredResources.map(resource => ({
    resource,
    score: calculateBM25Score(query, resource, allResources)
  }));
  
  // 4. Trier par score décroissant
  scoredResources.sort((a, b) => b.score - a.score);
  
  // 5. Retourner les top résultats
  return scoredResources
    .filter(item => item.score > 0)
    .slice(0, limit)
    .map(item => ({
      type: item.resource.type,
      id: item.resource.sourceId,
      score: item.score,
      extrait: extractRelevantExcerpt(query, item.resource.contenu)
    }));
}
```

---

### 3. Synthèse extractive

#### Extraction d'extraits pertinents

```javascript
function extractRelevantExcerpt(query, content, maxLength = 300) {
  const queryTerms = tokenize(query);
  const sentences = content.split(/[.!?]+/).filter(s => s.trim().length > 0);
  
  // Scorer chaque phrase
  const scoredSentences = sentences.map(sentence => {
    const sentenceTokens = tokenize(sentence);
    let score = 0;
    
    queryTerms.forEach(term => {
      const termCount = sentenceTokens.filter(t => t === term).length;
      score += termCount;
    });
    
    return { sentence, score };
  });
  
  // Trier par score
  scoredSentences.sort((a, b) => b.score - a.score);
  
  // Construire l'extrait
  let excerpt = '';
  for (const item of scoredSentences) {
    if (excerpt.length + item.sentence.length <= maxLength) {
      excerpt += item.sentence + '. ';
    } else {
      break;
    }
  }
  
  return excerpt.trim() || content.substring(0, maxLength) + '...';
}
```

#### Génération de réponse contextuelle

```javascript
async function generateResponse(query, contexte) {
  // 1. Recherche
  const searchResults = await searchWithContext(query, contexte, 3);
  
  if (searchResults.length === 0) {
    return {
      reponse: "Je n'ai pas trouvé d'information pertinente dans les ressources disponibles. Pouvez-vous reformuler votre question ?",
      sources: []
    };
  }
  
  // 2. Détection du type de question
  const questionType = detectQuestionType(query);
  
  // 3. Génération de réponse selon le type
  let reponse = '';
  
  if (questionType === 'code_explanation') {
    reponse = generateCodeExplanation(query, searchResults);
  } else if (questionType === 'summary') {
    reponse = generateSummary(searchResults);
  } else if (questionType === 'correction') {
    reponse = generateCorrection(query, searchResults);
  } else {
    reponse = generateGeneralAnswer(query, searchResults);
  }
  
  return {
    reponse,
    sources: searchResults
  };
}
```

#### Détection du type de question

```javascript
function detectQuestionType(query) {
  const lowerQuery = query.toLowerCase();
  
  if (lowerQuery.includes('explique') || lowerQuery.includes('comment') || 
      lowerQuery.includes('pourquoi')) {
    return 'code_explanation';
  }
  
  if (lowerQuery.includes('résume') || lowerQuery.includes('résumer') || 
      lowerQuery.includes('résumé')) {
    return 'summary';
  }
  
  if (lowerQuery.includes('corrige') || lowerQuery.includes('corriger') || 
      lowerQuery.includes('erreur') || lowerQuery.includes('bug')) {
    return 'correction';
  }
  
  return 'general';
}
```

#### Génération de réponse pour code

```javascript
function generateCodeExplanation(query, searchResults) {
  const topResult = searchResults[0];
  
  // Extraire les blocs de code de la ressource
  const codeBlocks = extractCodeBlocks(topResult.resource);
  
  if (codeBlocks.length > 0) {
    const relevantBlock = findMostRelevantCodeBlock(query, codeBlocks);
    
    return `Voici une explication basée sur le cours :

${relevantBlock.description || ''}

\`\`\`${relevantBlock.langage}
${relevantBlock.code}
\`\`\`

${topResult.extrait}

Pour plus de détails, consultez le cours complet.`;
  }
  
  return topResult.extrait;
}
```

---

### 4. Heuristiques spéciales

#### Heuristique pour code

```javascript
function extractCodeBlocks(resource) {
  // Extraire les blocs de code du contenu markdown/HTML
  const codeBlockRegex = /```(\w+)?\n([\s\S]*?)```/g;
  const blocks = [];
  let match;
  
  while ((match = codeBlockRegex.exec(resource.contenu)) !== null) {
    blocks.push({
      langage: match[1] || 'text',
      code: match[2].trim(),
      description: extractDescriptionBeforeBlock(match.index, resource.contenu)
    });
  }
  
  return blocks;
}
```

#### Heuristique pour correction

```javascript
function generateCorrection(query, searchResults) {
  // Chercher des patterns d'erreur courants
  const errorPatterns = {
    'syntaxe': 'Vérifiez la syntaxe de votre code',
    'variable': 'Assurez-vous que toutes les variables sont déclarées',
    'fonction': 'Vérifiez que la fonction est correctement définie'
  };
  
  // Analyser la question pour détecter le type d'erreur
  const lowerQuery = query.toLowerCase();
  let errorType = null;
  
  for (const [key, value] of Object.entries(errorPatterns)) {
    if (lowerQuery.includes(key)) {
      errorType = key;
      break;
    }
  }
  
  const topResult = searchResults[0];
  
  return `D'après les ressources disponibles, voici une suggestion de correction :

${errorType ? errorPatterns[errorType] + '. ' : ''}

${topResult.extrait}

Assurez-vous de suivre les bonnes pratiques présentées dans le cours.`;
}
```

---

### 5. Sauvegarde de l'historique

```javascript
async function saveChatMessage(userId, message, reponse, contexte, sources, sessionId) {
  const chatMessage = new ChatMessage({
    utilisateur: userId,
    message,
    reponse,
    contexte,
    sources: sources.map(s => ({
      type: s.type,
      id: s.id,
      score: s.score,
      extrait: s.extrait
    })),
    sessionId: sessionId || generateSessionId(),
    date: new Date()
  });
  
  await chatMessage.save();
  return chatMessage;
}
```

---

## 🚀 Étapes de Build from Zero

### Étape 1 : Initialisation du projet

```bash
# Créer le dossier racine
mkdir educ-platform
cd educ-platform

# Initialiser Git (optionnel)
git init
```

### Étape 2 : Backend

```bash
# Créer le dossier backend
mkdir backend
cd backend

# Initialiser npm
npm init -y

# Installer les dépendances
npm install express mongoose jsonwebtoken bcryptjs cors dotenv natural stopword cheerio

# Installer nodemon en dev
npm install --save-dev nodemon

# Créer la structure
mkdir -p src/{models,routes,services,middleware,config}
mkdir uploads
```

### Étape 3 : Frontend

```bash
# Retourner à la racine
cd ..

# Créer le projet Angular
ng new frontend --routing --style=css --skip-git

# Aller dans le dossier frontend
cd frontend

# Installer TailwindCSS
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init

# Configurer TailwindCSS (voir configuration ci-dessous)
```

### Étape 4 : Configuration TailwindCSS

Modifier `tailwind.config.js` :
```javascript
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

Modifier `src/styles.css` :
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### Étape 5 : Créer les composants Angular

```bash
cd frontend/src/app

# Créer les composants
ng generate component components/sidebar --standalone
ng generate component components/course-viewer --standalone
ng generate component components/chatbot --standalone
ng generate component components/chat-history --standalone
ng generate component components/login --standalone
ng generate component components/register --standalone
ng generate component components/home --standalone

# Créer les services
ng generate service services/auth
ng generate service services/courses
ng generate service services/chat

# Créer les guards
ng generate guard guards/auth
```

### Étape 6 : Configuration MongoDB

```bash
# Démarrer MongoDB
mongod

# Ou avec Docker
docker run -d -p 27017:27017 --name mongodb mongo:7.0
```

### Étape 7 : Variables d'environnement

Créer `backend/.env` :
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/educ-platform
JWT_SECRET=changez_moi_avec_une_cle_secrete_longue_et_aleatoire
NODE_ENV=development
```

### Étape 8 : Seeding

```bash
cd backend
npm run seed
```

### Étape 9 : Lancer les serveurs

**Terminal 1 - Backend** :
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend** :
```bash
cd frontend
npm start
```

### Étape 10 : Accéder à l'application

- Frontend : http://localhost:4200
- Backend API : http://localhost:5000

---

## 📝 Notes importantes

1. **Sécurité** : Ne jamais commiter le fichier `.env` avec des secrets réels
2. **Performance** : L'indexation peut prendre du temps pour de grandes quantités de données
3. **Évolutivité** : Pour de grandes bases, considérer l'utilisation d'Elasticsearch ou Solr
4. **Tests** : Ajouter des tests unitaires et d'intégration
5. **Documentation API** : Considérer Swagger/OpenAPI pour la documentation interactive

---

## 🔄 Workflow de développement

1. **Développement Backend** : Modifier les routes, modèles, services
2. **Développement Frontend** : Modifier les composants, services
3. **Test** : Tester les fonctionnalités manuellement
4. **Indexation** : Réindexer les ressources après modification
5. **Déploiement** : Build et déploiement

---

## 📚 Ressources externes

Pour ajouter des ressources externes à indexer :

1. Placer les fichiers dans `backend/uploads/`
2. Utiliser l'endpoint d'indexation (à créer) : `POST /api/admin/index-resource`
3. Le système indexera automatiquement le contenu

---

**Version** : 1.0.0  
**Dernière mise à jour** : 2024

