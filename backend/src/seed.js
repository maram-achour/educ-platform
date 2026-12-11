const mongoose = require('mongoose');
require('dotenv').config();

const User = require('./models/User');
const Course = require('./models/Course');
const TP = require('./models/TP');
const { indexResource } = require('./services/indexer');

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/educ-platform');
    console.log('🔗 Connexion à MongoDB...');

    // Nettoyer les collections
    await User.deleteMany({});
    await Course.deleteMany({});
    await TP.deleteMany({});
    console.log('🧹 Anciennes données supprimées...');

    // Créer des cours avec contenu complet
    const courses = await Course.insertMany([
      {
        titre: "Introduction à HTML",
        slug: "introduction-html",
        description: "Apprenez les bases du HTML pour créer vos premières pages web",
        contenu: `# Introduction à HTML

HTML (HyperText Markup Language) est le langage de balisage standard pour créer des pages web.

## Structure de base

Chaque page HTML commence par une structure de base :

\`\`\`html
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Ma première page</title>
</head>
<body>
    <h1>Bienvenue</h1>
    <p>Ceci est mon premier paragraphe.</p>
</body>
</html>
\`\`\`

## Les balises principales

- **<h1> à <h6>** : Titres de différents niveaux
- **<p>** : Paragraphes
- **<a>** : Liens
- **<img>** : Images
- **<div>** : Conteneur générique

## Exemple pratique

\`\`\`html
<div class="container">
    <h1>Mon site web</h1>
    <p>Bienvenue sur mon site !</p>
    <a href="https://example.com">Visitez notre site</a>
</div>
\`\`\`

Les balises HTML permettent de structurer le contenu de votre page web.`,
        langage: "HTML",
        niveau: "débutant",
        duree: "2h",
        ordre: 1,
        blocsCode: [
          {
            code: `<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Ma première page</title>
</head>
<body>
    <h1>Bienvenue</h1>
</body>
</html>`,
            langage: "html",
            description: "Structure de base d'une page HTML"
          }
        ],
        motsCles: ["html", "balises", "structure", "débutant", "web"]
      },
      {
        titre: "Introduction à CSS",
        slug: "introduction-css",
        description: "Apprenez à styliser vos pages web avec CSS",
        contenu: `# Introduction à CSS

CSS (Cascading Style Sheets) permet de styliser vos pages HTML.

## Syntaxe de base

\`\`\`css
selecteur {
    propriete: valeur;
}
\`\`\`

## Exemple

\`\`\`css
h1 {
    color: blue;
    font-size: 24px;
    text-align: center;
}

.container {
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
}
\`\`\`

## Les sélecteurs

- **Sélecteur de type** : \`h1\`, \`p\`, \`div\`
- **Sélecteur de classe** : \`.ma-classe\`
- **Sélecteur d'ID** : \`#mon-id\`

CSS vous permet de créer des designs modernes et responsives.`,
        langage: "CSS",
        niveau: "débutant",
        duree: "3h",
        ordre: 2,
        blocsCode: [
          {
            code: `h1 {
    color: blue;
    font-size: 24px;
}`,
            langage: "css",
            description: "Exemple de style CSS pour un titre"
          }
        ],
        motsCles: ["css", "style", "design", "couleur", "layout"]
      },
      {
        titre: "Introduction à JavaScript",
        slug: "introduction-javascript",
        description: "Apprenez les bases de JavaScript pour rendre vos pages interactives",
        contenu: `# Introduction à JavaScript

JavaScript est un langage de programmation qui permet d'ajouter de l'interactivité à vos pages web.

## Variables

\`\`\`javascript
let nom = "Jean";
const age = 25;
var ville = "Paris";
\`\`\`

## Fonctions

\`\`\`javascript
function direBonjour(nom) {
    return "Bonjour " + nom + "!";
}

// Fonction fléchée
const direAuRevoir = (nom) => {
    return "Au revoir " + nom + "!";
};
\`\`\`

## Manipulation du DOM

\`\`\`javascript
// Sélectionner un élément
const titre = document.querySelector('h1');

// Modifier le contenu
titre.textContent = "Nouveau titre";

// Ajouter un événement
titre.addEventListener('click', () => {
    alert('Titre cliqué !');
});
\`\`\`

JavaScript est essentiel pour créer des applications web modernes.`,
        langage: "JavaScript",
        niveau: "débutant",
        duree: "4h",
        ordre: 3,
        blocsCode: [
          {
            code: `function direBonjour(nom) {
    return "Bonjour " + nom + "!";
}

console.log(direBonjour("Jean"));`,
            langage: "javascript",
            description: "Exemple de fonction JavaScript"
          }
        ],
        motsCles: ["javascript", "js", "programmation", "dom", "interactivité"]
      },
      {
        titre: "Introduction à Python",
        slug: "introduction-python",
        description: "Découvrez Python, un langage de programmation simple et puissant",
        contenu: `# Introduction à Python

Python est un langage de programmation simple et puissant, idéal pour les débutants.

## Variables et types

\`\`\`python
nom = "Jean"
age = 25
taille = 1.75
est_etudiant = True
\`\`\`

## Structures de contrôle

\`\`\`python
# Condition
if age >= 18:
    print("Majeur")
else:
    print("Mineur")

# Boucle
for i in range(5):
    print(i)
\`\`\`

## Fonctions

\`\`\`python
def dire_bonjour(nom):
    return f"Bonjour {nom}!"

resultat = dire_bonjour("Jean")
print(resultat)
\`\`\`

Python est utilisé dans de nombreux domaines : web, data science, intelligence artificielle.`,
        langage: "Python",
        niveau: "débutant",
        duree: "5h",
        ordre: 4,
        blocsCode: [
          {
            code: `def dire_bonjour(nom):
    return f"Bonjour {nom}!"

print(dire_bonjour("Jean"))`,
            langage: "python",
            description: "Exemple de fonction Python"
          }
        ],
        motsCles: ["python", "programmation", "débutant", "simple", "puissant"]
      }
    ]);

    console.log(`✅ ${courses.length} cours créés`);

    // Créer des TP
    const tps = await TP.insertMany([
      {
        titre: "TP 1: Créer votre première page HTML",
        description: "Créez une page HTML simple avec les balises de base",
        enonce: `# TP 1: Première page HTML

## Objectif
Créer une page HTML simple avec :
- Un titre principal
- Deux paragraphes
- Une liste à puces
- Un lien vers un site externe

## Instructions
1. Créez un fichier \`index.html\`
2. Ajoutez la structure de base HTML
3. Ajoutez le contenu demandé

## Code de départ
\`\`\`html
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Mon premier TP</title>
</head>
<body>
    <!-- Votre code ici -->
</body>
</html>
\`\`\``,
        solution: `# Solution

\`\`\`html
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Mon premier TP</title>
</head>
<body>
    <h1>Bienvenue sur ma page</h1>
    <p>Ceci est mon premier paragraphe.</p>
    <p>Et voici mon deuxième paragraphe.</p>
    <ul>
        <li>Premier élément</li>
        <li>Deuxième élément</li>
        <li>Troisième élément</li>
    </ul>
    <a href="https://www.example.com">Visitez Example.com</a>
</body>
</html>
\`\`\``,
        cours: courses[0]._id,
        difficulte: "facile",
        dureeEstimee: 30,
        blocsCode: [
          {
            code: `<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Mon premier TP</title>
</head>
<body>
    <!-- Votre code ici -->
</body>
</html>`,
            langage: "html",
            description: "Structure de base à compléter"
          }
        ]
      },
      {
        titre: "TP 2: Styliser avec CSS",
        description: "Appliquez des styles CSS à une page HTML",
        enonce: `# TP 2: Styliser avec CSS

## Objectif
Créer un fichier CSS pour styliser votre page HTML :
- Titre en bleu, centré
- Paragraphes avec une marge
- Fond gris clair pour le body

## Instructions
1. Créez un fichier \`style.css\`
2. Liez-le à votre page HTML
3. Ajoutez les styles demandés`,
        solution: `# Solution

\`\`\`css
body {
    background-color: #f0f0f0;
    font-family: Arial, sans-serif;
}

h1 {
    color: blue;
    text-align: center;
}

p {
    margin: 20px;
}
\`\`\``,
        cours: courses[1]._id,
        difficulte: "facile",
        dureeEstimee: 25,
        blocsCode: []
      }
    ]);

    console.log(`✅ ${tps.length} TP créés`);

    // Indexer les ressources
    console.log('📚 Indexation des ressources...');
    for (const course of courses) {
      await indexResource(course, 'course');
    }
    for (const tp of tps) {
      await indexResource(tp, 'tp');
    }
    console.log('✅ Ressources indexées');

    // Hasher le mot de passe
    const bcrypt = require('bcryptjs');
    const hashedPassword = await bcrypt.hash('password123', 12);

    // Créer utilisateur test
    const user = await User.create({
      nom: "Étudiant Test",
      email: "etudiant@test.com",
      motDePasse: hashedPassword,
      role: "etudiant"
    });

    console.log('✅ Utilisateur test créé');
    console.log('📧 Email: etudiant@test.com');
    console.log('🔑 Mot de passe: password123');

    console.log('\n🎉 Base de données peuplée avec succès!');
    
  } catch (error) {
    console.error('❌ Erreur:', error);
  } finally {
    mongoose.connection.close();
  }
}

seedDatabase();

