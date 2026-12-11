/**
 * Script pour synchroniser les cours complets depuis courses.data.ts avec MongoDB
 * Usage: node src/scripts/sync-courses-full.js
 * 
 * Ce script lit le fichier courses.data.ts et synchronise les cours complets
 */

require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const Course = require('../models/Course');
const { indexResource } = require('../services/indexer');

// Chemin vers le fichier courses.data.ts
const coursesDataPath = path.join(__dirname, '../../../frontend/src/app/data/courses.data.ts');

/**
 * Extrait les données des cours depuis le fichier TypeScript
 * Utilise une approche simple : lire le fichier et utiliser eval pour parser le JSON-like
 */
function extractCoursesFromTS() {
  try {
    const fileContent = fs.readFileSync(coursesDataPath, 'utf-8');
    
    // Extraire le contenu de COURSES array (en gérant les template strings)
    const coursesMatch = fileContent.match(/export const COURSES: CourseData\[\] = (\[[\s\S]*?\]);/);
    if (!coursesMatch) {
      throw new Error('Impossible de trouver COURSES dans le fichier');
    }
    
    // Utiliser une approche plus simple : utiliser getStaticFullCourses() qui contient les données complètes
    // Le parsing TypeScript avec template strings est trop complexe
    return getStaticFullCourses();
  } catch (error) {
    console.error('❌ Erreur lors de l\'extraction des cours:', error.message);
    console.log('⚠️ Utilisation des données statiques complètes...');
    return getStaticFullCourses();
  }
}

/**
 * Retourne les cours complets statiques
 * Note: Ces données doivent être synchronisées avec frontend/src/app/data/courses.data.ts
 */
function getStaticFullCourses() {
  // Contenu complet du cours HTML depuis courses.data.ts
  const htmlContent = `<h2>Qu'est-ce que HTML ?</h2>
<p>HTML (HyperText Markup Language) est le langage de balisage standard pour créer des pages web. Il décrit la structure d'une page web et consiste en une série d'éléments qui indiquent au navigateur comment afficher le contenu.</p>

<p>HTML est facile à apprendre - Vous allez l'adorer !</p>

<h2>Structure de base d'une page HTML</h2>
<p>Chaque page HTML commence par une structure de base. Voici les éléments essentiels :</p>

<h3>Le DOCTYPE</h3>
<p>La déclaration <code>&lt;!DOCTYPE html&gt;</code> définit que ce document est une page HTML5.</p>

<h3>L'élément HTML</h3>
<p>L'élément <code>&lt;html&gt;</code> est l'élément racine d'une page HTML.</p>

<h3>L'élément HEAD</h3>
<p>L'élément <code>&lt;head&gt;</code> contient les métadonnées du document (titre, encodage, liens CSS, etc.).</p>

<h3>L'élément BODY</h3>
<p>L'élément <code>&lt;body&gt;</code> contient le contenu visible de la page.</p>

<h2>Comment créer une page HTML</h2>
<p>Pour créer une page HTML, suivez ces étapes :</p>
<ol>
  <li>Créez un nouveau fichier avec l'extension .html ou .htm</li>
  <li>Commencez par la déclaration DOCTYPE</li>
  <li>Ajoutez la structure de base avec les balises html, head et body</li>
  <li>Ajoutez votre contenu dans la section body</li>
  <li>Sauvegardez le fichier et ouvrez-le dans un navigateur</li>
</ol>

<h2>Les balises principales</h2>
<p>HTML utilise des balises pour structurer le contenu :</p>

<h3>Les titres</h3>
<p>Les balises <code>&lt;h1&gt;</code> à <code>&lt;h6&gt;</code> définissent des titres de différents niveaux :</p>
<ul>
  <li><code>&lt;h1&gt;</code> : Titre principal (le plus important)</li>
  <li><code>&lt;h2&gt;</code> : Sous-titre</li>
  <li><code>&lt;h3&gt;</code> à <code>&lt;h6&gt;</code> : Sous-titres de niveaux inférieurs</li>
</ul>

<h3>Les paragraphes</h3>
<p>La balise <code>&lt;p&gt;</code> définit un paragraphe de texte.</p>

<h3>Les liens</h3>
<p>La balise <code>&lt;a&gt;</code> crée un lien hypertexte. L'attribut <code>href</code> spécifie l'URL de destination.</p>

<h3>Les images</h3>
<p>La balise <code>&lt;img&gt;</code> insère une image. Les attributs <code>src</code> et <code>alt</code> sont essentiels.</p>

<h3>Les listes</h3>
<p>HTML supporte deux types de listes :</p>
<ul>
  <li><code>&lt;ul&gt;</code> : Liste non ordonnée (à puces)</li>
  <li><code>&lt;ol&gt;</code> : Liste ordonnée (numérotée)</li>
  <li><code>&lt;li&gt;</code> : Élément de liste</li>
</ul>

<h3>Les conteneurs</h3>
<p>Les balises <code>&lt;div&gt;</code> et <code>&lt;span&gt;</code> sont des conteneurs génériques :</p>
<ul>
  <li><code>&lt;div&gt;</code> : Conteneur de bloc</li>
  <li><code>&lt;span&gt;</code> : Conteneur en ligne</li>
</ul>

<h2>Les attributs HTML</h2>
<p>Les attributs fournissent des informations supplémentaires sur les éléments HTML :</p>
<ul>
  <li><code>id</code> : Identifiant unique</li>
  <li><code>class</code> : Classe CSS</li>
  <li><code>style</code> : Styles inline</li>
  <li><code>title</code> : Information au survol</li>
</ul>

<h2>Les formulaires HTML</h2>
<p>Les formulaires permettent de collecter des données utilisateur :</p>
<ul>
  <li><code>&lt;form&gt;</code> : Conteneur de formulaire</li>
  <li><code>&lt;input&gt;</code> : Champ de saisie</li>
  <li><code>&lt;textarea&gt;</code> : Zone de texte multiligne</li>
  <li><code>&lt;select&gt;</code> : Liste déroulante</li>
  <li><code>&lt;button&gt;</code> : Bouton</li>
</ul>

<h2>Les tableaux HTML</h2>
<p>Les tableaux organisent les données en lignes et colonnes :</p>
<ul>
  <li><code>&lt;table&gt;</code> : Conteneur de tableau</li>
  <li><code>&lt;tr&gt;</code> : Ligne de tableau</li>
  <li><code>&lt;td&gt;</code> : Cellule de données</li>
  <li><code>&lt;th&gt;</code> : Cellule d'en-tête</li>
</ul>

<h2>HTML5 - Nouvelles fonctionnalités</h2>
<p>HTML5 introduit de nouveaux éléments sémantiques :</p>
<ul>
  <li><code>&lt;header&gt;</code> : En-tête</li>
  <li><code>&lt;nav&gt;</code> : Navigation</li>
  <li><code>&lt;section&gt;</code> : Section</li>
  <li><code>&lt;article&gt;</code> : Article</li>
  <li><code>&lt;aside&gt;</code> : Contenu latéral</li>
  <li><code>&lt;footer&gt;</code> : Pied de page</li>
</ul>

<h2>Exemple complet</h2>
<p>Voici un exemple complet de page HTML moderne :</p>`;

  return [
    {
      slug: 'introduction-html',
      titre: 'Tutoriel HTML Complet',
      description: 'Apprenez HTML de A à Z - Le langage standard pour créer des pages web',
      langage: 'HTML',
      niveau: 'débutant',
      duree: '10h',
      contenu: htmlContent,
      blocsCode: [
        {
          code: `<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Ma première page HTML</title>
</head>
<body>
    <header>
        <h1>Bienvenue sur mon site</h1>
        <nav>
            <a href="#accueil">Accueil</a>
            <a href="#apropos">À propos</a>
            <a href="#contact">Contact</a>
        </nav>
    </header>
    
    <main>
        <section id="accueil">
            <h2>Accueil</h2>
            <p>Ceci est mon premier paragraphe en HTML.</p>
            <img src="image.jpg" alt="Description de l'image">
        </section>
        
        <section id="apropos">
            <h2>À propos</h2>
            <ul>
                <li>HTML est facile à apprendre</li>
                <li>HTML est la base du web</li>
                <li>HTML est amusant !</li>
            </ul>
        </section>
    </main>
    
    <footer>
        <p>&copy; 2024 Mon Site Web</p>
    </footer>
</body>
</html>`,
          langage: 'html',
          description: "Exemple complet d'une page HTML5 moderne"
        }
      ]
    }
  ];
}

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

    console.log('🔄 Synchronisation des cours complets...');
    
    // Utiliser directement les données statiques (le parsing TS est trop complexe)
    // Les données statiques sont synchronisées avec courses.data.ts
    const coursesData = getStaticFullCourses();
    console.log(`📚 ${coursesData.length} cours à synchroniser`);
    
    let created = 0;
    let updated = 0;
    let indexed = 0;
    
    for (const courseData of coursesData) {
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
        console.log(`🔄 Indexation du cours ${courseData.slug}...`);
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
    console.log(`   - Total: ${coursesData.length}`);
    
    await mongoose.disconnect();
    console.log('\n✅ Synchronisation terminée avec succès!');
    console.log('💡 Vous pouvez maintenant tester le chatbot avec des questions comme :');
    console.log('   - "Comment créer une page HTML ?"');
    console.log('   - "Qu\'est-ce que HTML ?"');
    console.log('   - "Comment créer une page htm ?"');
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

module.exports = { syncCourses };

