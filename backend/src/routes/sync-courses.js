const express = require('express');
const Course = require('../models/Course');
const { indexResource } = require('../services/indexer');

const router = express.Router();

// Liste des cours statiques (à synchroniser avec le frontend)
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

// Synchroniser les cours statiques avec la base de données
router.post('/sync', async (req, res) => {
  try {
    console.log('🔄 Synchronisation des cours statiques...');
    
    for (const courseData of staticCourses) {
      // Vérifier si le cours existe déjà
      let course = await Course.findOne({ slug: courseData.slug });
      
      if (course) {
        // Mettre à jour
        Object.assign(course, courseData);
        await course.save();
        console.log(`✅ Cours ${courseData.slug} mis à jour`);
      } else {
        // Créer
        course = new Course(courseData);
        await course.save();
        console.log(`✅ Cours ${courseData.slug} créé`);
      }
      
      // Indexer pour le chatbot
      try {
        await indexResource(course, 'course');
      } catch (err) {
        console.error(`❌ Erreur indexation ${courseData.slug}:`, err.message);
      }
    }
    
    res.json({ 
      message: 'Cours synchronisés avec succès',
      count: staticCourses.length 
    });
  } catch (error) {
    console.error('❌ Erreur synchronisation:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

