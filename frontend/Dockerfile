# ========================================
# ÉTAPE 1 : BUILD de l'application Angular
# ========================================
# On utilise Node.js pour compiler l'application Angular
FROM node:20-alpine AS build

# Définir le dossier de travail dans le conteneur
WORKDIR /app

# Copier les fichiers package.json et package-lock.json
# (on copie d'abord ces fichiers pour profiter du cache Docker)
COPY package*.json ./

# Installer toutes les dépendances nécessaires pour le build
RUN npm ci

# Copier tout le code source de l'application
COPY . .

# Compiler l'application Angular en mode production
# Cela crée les fichiers optimisés dans le dossier dist/
RUN npm run build

# ========================================
# ÉTAPE 2 : SERVEUR pour l'application
# ========================================
# On utilise Nginx (serveur web léger) pour servir les fichiers HTML/CSS/JS
FROM nginx:alpine

# Copier les fichiers compilés depuis l'étape 1
COPY --from=build /app/dist/frontend/browser /usr/share/nginx/html

# Copier la configuration Nginx personnalisée
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Exposer le port 80 (port HTTP standard)
EXPOSE 80

# Démarrer Nginx
CMD ["nginx", "-g", "daemon off;"]
