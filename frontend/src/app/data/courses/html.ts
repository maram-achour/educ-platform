import { CourseData } from '../../models/course.model';

export const HTML_COURSE: CourseData = {
    slug: 'formation-html-complete',
    titre: 'Formation HTML Complète - Maîtrisez la Structure du Web',
    description: 'Apprenez HTML de A à Z avec cette formation interactive et complète. Créez des pages web professionnelles et accessibles.',
    langage: 'HTML',
    niveau: 'débutant',
    duree: '12h',
    contenu: `
<h2>Introduction au Langage HTML</h2>

<div class="info-box">
  <h4>Qu'est-ce que HTML ?</h4>
  <p><strong>HTML (HyperText Markup Language)</strong> est le langage de balisage qui permet de structurer le contenu des pages web. C'est la fondation de tout site internet.</p>
  <p>HTML utilise des <strong>balises</strong> pour définir et organiser les différents éléments d'une page : textes, images, liens, formulaires, vidéos, etc.</p>
</div>

<h3>Histoire du HTML</h3>
<p>HTML a été créé entre 1989 et 1992 par Tim Berners-Lee, un informaticien britannique travaillant au CERN. Il s'est inspiré du langage SGML pour créer un système permettant de partager des documents scientifiques via internet.</p>

<p>Depuis, HTML a évolué à travers plusieurs versions :</p>
<ul>
  <li><strong>HTML 1.0</strong> (1991) : Version initiale très basique</li>
  <li><strong>HTML 2.0</strong> (1995) : Première version standardisée</li>
  <li><strong>HTML 4.01</strong> (1999) : Séparation du contenu et de la présentation</li>
  <li><strong>HTML5</strong> (2014) : Version actuelle avec de nombreuses nouveautés</li>
</ul>

<h2>Comprendre les Balises HTML</h2>

<h3>1. Les balises paires (conteneurs)</h3>
<p>Les balises paires fonctionnent par deux : une balise <strong>ouvrante</strong> et une balise <strong>fermante</strong>.</p>

<div class="example-box">
  <pre><code>&lt;p&gt;Ceci est un paragraphe&lt;/p&gt;
&lt;h1&gt;Ceci est un titre&lt;/h1&gt;
&lt;div&gt;Ceci est un conteneur&lt;/div&gt;</code></pre>
</div>

<h3>2. Les balises orphelines (auto-fermantes)</h3>
<p>Les balises orphelines n'ont pas de balise fermante.</p>

<div class="example-box">
  <pre><code>&lt;img src="photo.jpg" alt="Description"&gt;
&lt;br&gt;
&lt;input type="text"&gt;</code></pre>
</div>

<h2>Structure d'une Page HTML</h2>

<p>Toute page HTML doit respecter cette structure de base :</p>

<div class="example-box">
  <pre><code>&lt;!DOCTYPE html&gt;
&lt;html lang="fr"&gt;
&lt;head&gt;
  &lt;meta charset="UTF-8"&gt;
  &lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;
  &lt;title&gt;Titre de la page&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;
  &lt;!-- Contenu visible ici --&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
</div>

<h3>Explication des éléments</h3>
<ul>
  <li><code>&lt;!DOCTYPE html&gt;</code> : Déclare qu'on utilise HTML5</li>
  <li><code>&lt;html lang="fr"&gt;</code> : Élément racine, langue française</li>
  <li><code>&lt;head&gt;</code> : Métadonnées (invisibles)</li>
  <li><code>&lt;body&gt;</code> : Contenu visible de la page</li>
</ul>

<h2>Les Titres et Paragraphes</h2>

<h3>Les titres (h1 à h6)</h3>
<p>HTML propose 6 niveaux de titres :</p>

<div class="warning-box">
  <h4>Règle importante</h4>
  <p><strong>Un seul &lt;h1&gt; par page !</strong> C'est le titre principal.</p>
</div>

<h3>Les paragraphes</h3>
<p>La balise <code>&lt;p&gt;</code> crée un paragraphe.</p>

<h2>Les Liens</h2>

<p>La balise <code>&lt;a&gt;</code> crée des liens hypertextes :</p>

<div class="example-box">
  <pre><code>&lt;a href="https://www.example.com"&gt;Lien externe&lt;/a&gt;
&lt;a href="page.html"&gt;Lien interne&lt;/a&gt;
&lt;a href="#section"&gt;Lien vers une section&lt;/a&gt;
&lt;a href="mailto:email@example.com"&gt;Envoyer un email&lt;/a&gt;</code></pre>
</div>

<h2>Les Images</h2>

<div class="warning-box">
  <h4>Accessibilité</h4>
  <p>L'attribut <code>alt</code> est <strong>OBLIGATOIRE</strong> !</p>
</div>

<h2>Les Listes</h2>

<h3>Liste non ordonnée (à puces)</h3>
<div class="example-box">
  <pre><code>&lt;ul&gt;
  &lt;li&gt;Premier élément&lt;/li&gt;
  &lt;li&gt;Deuxième élément&lt;/li&gt;
  &lt;li&gt;Troisième élément&lt;/li&gt;
&lt;/ul&gt;</code></pre>
</div>

<h3>Liste ordonnée (numérotée)</h3>
<div class="example-box">
  <pre><code>&lt;ol&gt;
  &lt;li&gt;Première étape&lt;/li&gt;
  &lt;li&gt;Deuxième étape&lt;/li&gt;
  &lt;li&gt;Troisième étape&lt;/li&gt;
&lt;/ol&gt;</code></pre>
</div>

<h2>Les Tableaux</h2>

<div class="example-box">
  <pre><code>&lt;table&gt;
  &lt;thead&gt;
    &lt;tr&gt;
      &lt;th&gt;Nom&lt;/th&gt;
      &lt;th&gt;Âge&lt;/th&gt;
    &lt;/tr&gt;
  &lt;thead&gt;
  &lt;tbody&gt;
    &lt;tr&gt;
      &lt;td&gt;Jean&lt;/td&gt;
      &lt;td&gt;25&lt;/td&gt;
    &lt;/tr&gt;
  &lt;/tbody&gt;
&lt;/table&gt;</code></pre>
</div>

<h2>Les Formulaires</h2>

<p>Les formulaires permettent de collecter des données utilisateur.</p>

<h3>Types de champs</h3>
<ul>
  <li><code>type="text"</code> : Texte simple</li>
  <li><code>type="email"</code> : Email</li>
  <li><code>type="password"</code> : Mot de passe</li>
  <li><code>type="number"</code> : Nombre</li>
  <li><code>type="date"</code> : Date</li>
  <li><code>type="checkbox"</code> : Case à cocher</li>
  <li><code>type="radio"</code> : Bouton radio</li>
</ul>

<h2>Balises Sémantiques HTML5</h2>

<p>HTML5 introduit des balises qui donnent du sens à la structure :</p>

<ul>
  <li><code>&lt;header&gt;</code> : En-tête</li>
  <li><code>&lt;nav&gt;</code> : Navigation</li>
  <li><code>&lt;main&gt;</code> : Contenu principal</li>
  <li><code>&lt;section&gt;</code> : Section</li>
  <li><code>&lt;article&gt;</code> : Article</li>
  <li><code>&lt;aside&gt;</code> : Contenu latéral</li>
  <li><code>&lt;footer&gt;</code> : Pied de page</li>
</ul>

<h2>Bonnes Pratiques</h2>

<ul>
  <li>Un seul <code>&lt;h1&gt;</code> par page</li>
  <li>Toujours ajouter <code>alt</code> aux images</li>
  <li>Utiliser les balises sémantiques</li>
  <li>Indenter correctement le code</li>
  <li>Associer les labels aux champs de formulaire</li>
</ul>`,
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
  <h1>Bienvenue</h1>
  <p>Ceci est ma première page HTML !</p>
</body>
</html>`,
            langage: 'html',
            description: 'Structure HTML de base'
        },
        {
            code: `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <title>Page Moderne</title>
</head>
<body>
  <header>
    <nav>
      <a href="#accueil">Accueil</a>
      <a href="#apropos">À propos</a>
      <a href="#contact">Contact</a>
    </nav>
  </header>
  
  <main>
    <section id="accueil">
      <h1>Bienvenue</h1>
      <p>Découvrez notre site web moderne</p>
      <img src="hero.jpg" alt="Image d'accueil">
    </section>
    
    <section id="apropos">
      <h2>À propos</h2>
      <article>
        <h3>Notre mission</h3>
        <p>Créer des expériences web <strong>exceptionnelles</strong></p>
      </article>
    </section>
  </main>
  
  <footer>
    <p>&copy; 2025 Mon Site Web</p>
  </footer>
</body>
</html>`,
            langage: 'html',
            description: 'Page HTML5 avec balises sémantiques'
        },
        {
            code: `<form action="/submit" method="POST">
  <!-- Champ texte -->
  <label for="nom">Nom complet :</label>
  <input type="text" id="nom" name="nom" required>
  
  <!-- Champ email -->
  <label for="email">Email :</label>
  <input type="email" id="email" name="email" required>
  
  <!-- Sélection -->
  <label for="pays">Pays :</label>
  <select id="pays" name="pays">
    <option value="fr">France</option>
    <option value="be">Belgique</option>
    <option value="ch">Suisse</option>
  </select>
  
  <!-- Zone de texte -->
  <label for="message">Message :</label>
  <textarea id="message" name="message" rows="5"></textarea>
  
  <!-- Cases à cocher -->
  <input type="checkbox" id="newsletter" name="newsletter">
  <label for="newsletter">S'abonner à la newsletter</label>
  
  <!-- Bouton -->
  <button type="submit">Envoyer</button>
</form>`,
            langage: 'html',
            description: 'Formulaire HTML complet'
        }
    ],
    quiz: [
        {
            id: 1,
            question: "Que signifie HTML ?",
            options: [
                "Hyper Text Markup Language",
                "Home Tool Markup Language",
                "Hyperlinks and Text Markup Language",
                "Hyper Text Making Language"
            ],
            correctAnswer: 0,
            explanation: "HTML signifie Hyper Text Markup Language."
        },
        {
            id: 2,
            question: "Quelle balise est utilisée pour le plus grand titre ?",
            options: ["<head>", "<h6>", "<h1>", "<header>"],
            correctAnswer: 2,
            explanation: "<h1> définit le titre le plus important."
        },
        {
            id: 3,
            question: "Quel attribut est utilisé pour spécifier l'URL d'un lien ?",
            options: ["src", "href", "link", "url"],
            correctAnswer: 1,
            explanation: "L'attribut href (hypertext reference) spécifie la destination du lien."
        },
        {
            id: 4,
            question: "Quelle balise est utilisée pour créer une liste à puces ?",
            options: ["<ol>", "<ul>", "<li>", "<dl>"],
            correctAnswer: 1,
            explanation: "<ul> (Unordered List) crée une liste à puces."
        },
        {
            id: 5,
            question: "Quel est l'élément HTML correct pour insérer une image ?",
            options: [
                "<img href='image.gif' alt='MyImage'>",
                "<image src='image.gif' alt='MyImage'>",
                "<img src='image.gif' alt='MyImage'>",
                "<pic src='image.gif' alt='MyImage'>"
            ],
            correctAnswer: 2,
            explanation: "La balise <img> avec l'attribut src est correcte."
        }
    ]
};
