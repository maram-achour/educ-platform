// Simulation de l'importation des données de cours depuis le fichier courses.data.ts
// En réalité, vous devriez adapter l'exportation de votre fichier .ts pour l'utiliser en Node.js,
// ou le convertir en JSON. Ici, nous allons simuler la structure essentielle.

const COURSES_DATA = [
  {
    slug: 'introduction-html',
    langage: 'HTML',
    contenu: `
      <h2>Qu'est-ce que HTML ?</h2>
      <p>HTML (HyperText Markup Language) est le langage de balisage standard pour créer des pages web. Il décrit la structure d'une page web et consiste en une série d'éléments qui indiquent au navigateur comment afficher le contenu.</p>
      
      <h2>Structure de base d'une page HTML</h2>
      <p>Chaque page HTML commence par une structure de base. Voici les éléments essentiels :</p>
      <h3>Le DOCTYPE</h3>
      <p>La déclaration <code>&lt;!DOCTYPE html&gt;</code> définit que ce document est une page HTML5.</p>
      <h3>L'élément BODY</h3>
      <p>L'élément <code>&lt;body&gt;</code> contient le contenu visible de la page.</p>
      
      <h2>Les balises principales</h2>
      <p>HTML utilise des balises pour structurer le contenu :</p>
      <h3>Les titres</h3>
      <p>Les balises <code>&lt;h1&gt;</code> à <code>&lt;h6&gt;</code> définissent des titres de différents niveaux.</p>
      <h3>Les paragraphes</h3>
      <p>La balise <code>&lt;p&gt;</code> définit un paragraphe de texte.</p>
      
      <h2>Exemple de code HTML</h2>
      <pre><code>&lt;!DOCTYPE html&gt;
&lt;html lang="fr"&gt;
&lt;head&gt;
    &lt;meta charset="UTF-8"&gt;
    &lt;title&gt;Ma première page HTML&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;
    &lt;h1&gt;Bienvenue&lt;/h1&gt;
    &lt;p&gt;Ceci est un paragraphe.&lt;/p&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
    `,
  },
  {
    slug: 'introduction-css',
    langage: 'CSS',
    contenu: `
      <h2>Qu'est-ce que CSS ?</h2>
      <p>CSS (Cascading Style Sheets) permet de styliser vos pages HTML. Il vous permet de contrôler la couleur, la police, la taille du texte, l'espacement entre les éléments, la façon dont les éléments sont positionnés et disposés, les images d'arrière-plan, et bien plus encore.</p>
      
      <h2>Syntaxe de base</h2>
      <p>La syntaxe CSS est simple : un sélecteur suivi d'une déclaration entre accolades. Chaque déclaration contient une propriété et une valeur, séparées par deux-points.</p>
      
      <h2>Les sélecteurs CSS</h2>
      <p>Les sélecteurs permettent de cibler des éléments HTML spécifiques :</p>
      <ul>
        <li><strong>Sélecteur de classe</strong> : Cible les éléments avec une classe spécifique : <code>.ma-classe</code></li>
        <li><strong>Sélecteur d'ID</strong> : Cible un élément avec un ID unique : <code>#mon-id</code></li>
      </ul>
      
      <h2>Le modèle de boîte (Box Model)</h2>
      <p>Le modèle de boîte CSS comprend :</p>
      <ul>
        <li><code>padding</code> : Espacement intérieur</li>
        <li><code>border</code> : Bordure</li>
        <li><code>margin</code> : Espacement extérieur</li>
      </ul>
      
      <h2>Exemple de code CSS</h2>
      <pre><code>.titre-principal {
  color: blue;
  font-size: 24px;
  margin-bottom: 10px;
}

#bouton-envoyer {
  background-color: green;
  padding: 10px 20px;
  border-radius: 5px;
}</code></pre>
    `,
  },
  {
    slug: 'introduction-javascript',
    langage: 'JavaScript',
    contenu: `
      <h2>Qu'est-ce que JavaScript ?</h2>
      <p>JavaScript est un langage de programmation qui permet d'implémenter des mécanismes complexes sur une page web. Il permet de rendre les pages interactives, de gérer les événements, de manipuler le DOM, et bien plus encore.</p>
      
      <h2>Les variables</h2>
      <p>Déclaration de variables avec <code>let</code> et <code>const</code>.</p>
      
      <h2>Les fonctions</h2>
      <p>Définition de fonctions pour regrouper des blocs de code réutilisables.</p>
      
      <h2>Les boucles</h2>
      <p>Les boucles permettent de répéter des actions :</p>
      <ul>
        <li><strong>Boucle for</strong> : Pour répéter un bloc de code un nombre de fois spécifié.</li>
        <li><strong>Boucle while</strong> : Pour répéter un bloc de code tant qu'une condition est vraie.</li>
      </ul>
      
      <h2>Exemple de boucle for en JavaScript</h2>
      <pre><code>for (let i = 0; i < 5; i++) {
  console.log("Le nombre est " + i);
}</code></pre>
    `,
  },
  {
    slug: 'introduction-python',
    langage: 'Python',
    contenu: `
      <h2>Qu'est-ce que Python ?</h2>
      <p>Python est un langage de programmation interprété, de haut niveau et à usage général. Il est très apprécié pour sa lisibilité et sa syntaxe simple, ce qui le rend idéal pour les débutants.</p>
      
      <h2>Les variables et types de données</h2>
      <p>Python gère automatiquement les types de données (entiers, chaînes de caractères, listes, etc.).</p>
      
      <h2>Les structures de contrôle</h2>
      <p>Les structures de contrôle incluent les conditions (<code>if</code>, <code>elif</code>, <code>else</code>) et les boucles.</p>
      
      <h2>Les boucles en Python</h2>
      <p>Python supporte les boucles <code>for</code> et <code>while</code>.</p>
      
      <h3>La boucle for en Python</h3>
      <p>La boucle <code>for</code> est utilisée pour itérer sur une séquence (comme une liste, un tuple, un dictionnaire, un ensemble ou une chaîne de caractères).</p>
      
      <h2>Exemple de boucle for en Python</h2>
      <pre><code>fruits = ["pomme", "banane", "cerise"]
for x in fruits:
  print(x)</code></pre>
    `,
  },
];

const { JSDOM } = require('jsdom');

/**
 * Extrait le texte brut du contenu HTML d'un cours.
 * @param {string} htmlContent Le contenu HTML du cours.
 * @returns {string} Le texte brut du contenu.
 */
function extractTextFromHtml(htmlContent) {
  if (!htmlContent) return '';
  try {
    // Utiliser JSDOM pour parser le HTML et extraire le texte
    const dom = new JSDOM(htmlContent);
    return dom.window.document.body.textContent || '';
  } catch (error) {
    console.error("Erreur lors de l'extraction du texte HTML:", error);
    return '';
  }
}

/**
 * Récupère le contenu textuel brut d'un cours par son slug.
 * @param {string} slug Le slug du cours (ex: 'introduction-python').
 * @returns {string | null} Le contenu textuel brut du cours, ou null si non trouvé.
 */
function getCourseContentBySlug(slug) {
  const course = COURSES_DATA.find(c => c.slug === slug);
  if (course) {
    // On extrait le texte brut du contenu HTML pour le RAG
    return extractTextFromHtml(course.contenu);
  }
  return null;
}

module.exports = {
  getCourseContentBySlug,
  COURSES_DATA // Exporter pour référence si besoin
};