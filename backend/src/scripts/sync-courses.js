/**
 * Script pour synchroniser les cours statiques avec MongoDB
 * Usage: node src/scripts/sync-courses.js
 */

require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });
const mongoose = require('mongoose');
const Course = require('../models/Course');
const { indexResource } = require('../services/indexer');

// Liste des cours statiques (identique à sync-courses.js)
const staticCourses = [
  {
    titre: "Introduction à HTML",
    slug: "introduction-html",
    description: "Apprenez les bases du HTML pour créer vos premières pages web",
    contenu: `HTML (HyperText Markup Language) est le langage de balisage standard pour créer des pages web. Il décrit la structure d'une page web et consiste en une série d'éléments qui indiquent au navigateur comment afficher le contenu. Chaque page HTML commence par une structure de base. Les balises principales incluent h1 à h6 pour les titres, p pour les paragraphes, a pour les liens, img pour les images, et div pour les conteneurs génériques.`,
    langage: "HTML",
    niveau: "débutant",
    duree: "2h",
    ordre: 1,
    estActif: true,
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
    contenu: `CSS (Cascading Style Sheets) permet de styliser vos pages HTML. Il vous permet de contrôler la couleur, la police, la taille du texte, l'espacement entre les éléments. La syntaxe CSS est simple : un sélecteur suivi d'une déclaration entre accolades. Les sélecteurs incluent les sélecteurs de type (h1, p, div), les sélecteurs de classe (.ma-classe), et les sélecteurs d'ID (#mon-id). Les propriétés CSS courantes incluent color, background-color, font-size, margin, et padding.`,
    langage: "CSS",
    niveau: "débutant",
    duree: "3h",
    ordre: 2,
    estActif: true,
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
    contenu: `JavaScript est un langage de programmation qui permet d'ajouter de l'interactivité à vos pages web. Il peut être utilisé pour créer des animations, valider des formulaires, manipuler le DOM. En JavaScript, vous pouvez déclarer des variables avec let, const ou var. Les types de données incluent String, Number, Boolean, Array, et Object. Les fonctions permettent de regrouper du code réutilisable.`,
    langage: "JavaScript",
    niveau: "débutant",
    duree: "4h",
    ordre: 3,
    estActif: true,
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
    contenu: `Python est un langage de programmation simple et puissant, idéal pour les débutants. Il est utilisé dans de nombreux domaines : développement web, data science, intelligence artificielle, automatisation. Python est un langage à typage dynamique, ce qui signifie que vous n'avez pas besoin de déclarer le type d'une variable. Python supporte les structures de contrôle classiques : conditions, boucles. Les fonctions en Python sont définies avec le mot-clé def.`,
    langage: "Python",
    niveau: "débutant",
    duree: "5h",
    ordre: 4,
    estActif: true,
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
];

async function syncCourses() {
  try {
    // Connexion MongoDB
    const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/edu-platform';
    console.log(`🔌 Tentative de connexion à MongoDB: ${MONGODB_URI}`);
    
    try {
      await mongoose.connect(MONGODB_URI);
      console.log('✅ MongoDB connecté');
    } catch (connectError) {
      console.error('\n❌ ERREUR : Impossible de se connecter à MongoDB');
      console.error('   Cause probable : MongoDB n\'est pas démarré');
      console.error('\n💡 Solution :');
      console.error('   1. Démarrez MongoDB (mongod ou service Windows)');
      console.error('   2. Vérifiez que MongoDB écoute sur le port 27017');
      console.error('   3. Réessayez : npm run sync\n');
      throw connectError;
    }

    console.log('🔄 Synchronisation des cours statiques...');
    
    let created = 0;
    let updated = 0;
    let indexed = 0;
    
    for (const courseData of staticCourses) {
      // Vérifier si le cours existe déjà
      let course = await Course.findOne({ slug: courseData.slug });
      
      if (course) {
        // Mettre à jour
        Object.assign(course, courseData);
        await course.save();
        console.log(`✅ Cours ${courseData.slug} mis à jour`);
        updated++;
      } else {
        // Créer
        course = new Course(courseData);
        await course.save();
        console.log(`✅ Cours ${courseData.slug} créé`);
        created++;
      }
      
      // Indexer pour le chatbot
      try {
        await indexResource(course, 'course');
        console.log(`✅ Cours ${courseData.slug} indexé pour le chatbot`);
        indexed++;
      } catch (err) {
        console.error(`❌ Erreur indexation ${courseData.slug}:`, err.message);
      }
    }
    
    console.log('\n📊 Résumé:');
    console.log(`   - Cours créés: ${created}`);
    console.log(`   - Cours mis à jour: ${updated}`);
    console.log(`   - Cours indexés: ${indexed}`);
    console.log(`   - Total: ${staticCourses.length}`);
    
    await mongoose.disconnect();
    console.log('\n✅ Synchronisation terminée avec succès!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Erreur synchronisation:', error);
    await mongoose.disconnect();
    process.exit(1);
  }
}

// Exécuter si appelé directement
if (require.main === module) {
  syncCourses();
}

module.exports = { syncCourses, staticCourses };

