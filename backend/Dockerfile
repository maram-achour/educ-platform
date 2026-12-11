# Utiliser l'image officielle Node.js version 20 (Debian) pour une meilleure compatibilité avec les dépendances natives (IA/ML)
FROM node:20

# Créer et définir le dossier de travail
WORKDIR /app

# Copier les fichiers de dépendances
COPY package*.json ./

# Installer UNIQUEMENT les dépendances de production (pas les devDependencies)
# Cela rend l'image plus légère
RUN npm ci --only=production

# Copier tout le code source du backend
COPY . .

# Exposer le port 5000 (celui utilisé par votre backend)
EXPOSE 5000

# Variables d'environnement par défaut
ENV NODE_ENV=production
ENV PORT=5000

# Commande pour démarrer l'application
# Utilise "npm start" qui exécute "node src/server.js"
CMD ["npm", "start"]
