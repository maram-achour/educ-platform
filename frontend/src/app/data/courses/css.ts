import { CourseData } from '../../models/course.model';

export const CSS_COURSE: CourseData = {
    slug: 'formation-css-complete',
    titre: 'Formation CSS Complète - Stylisez Vos Pages Web',
    description: 'Maîtrisez CSS de A à Z : sélecteurs, box model, Flexbox, Grid, animations, responsive design et bien plus.',
    langage: 'CSS',
    niveau: 'débutant',
    duree: '15h',
    contenu: `
<h2>Introduction à CSS</h2>

<div class="info-box">
  <h4>Qu'est-ce que CSS ?</h4>
  <p><strong>CSS (Cascading Style Sheets)</strong> est le langage qui permet de styliser les pages HTML. Il contrôle l'apparence visuelle : couleurs, polices, espacements, animations, etc.</p>
</div>

<h3>Histoire de CSS</h3>
<p>CSS a été créé en 1996 pour séparer le contenu (HTML) de la présentation. Aujourd'hui, CSS3 offre des possibilités infinies de design.</p>

<h2>Syntaxe CSS</h2>

<p>Une règle CSS se compose de :</p>
<ul>
  <li><strong>Sélecteur</strong> : Cible les éléments HTML</li>
  <li><strong>Propriété</strong> : Caractéristique à modifier</li>
  <li><strong>Valeur</strong> : Valeur de la propriété</li>
</ul>

<div class="example-box">
  <pre><code>sélecteur {
  propriété: valeur;
  autre-propriété: autre-valeur;
}</code></pre>
</div>

<h2>Les Sélecteurs CSS</h2>

<h3>1. Sélecteur de type</h3>
<p>Cible tous les éléments d'un type :</p>
<div class="example-box">
  <pre><code>p {
  color: blue;
}

h1 {
  font-size: 32px;
}</code></pre>
</div>

<h3>2. Sélecteur de classe</h3>
<p>Cible les éléments avec une classe :</p>
<div class="example-box">
  <pre><code>.ma-classe {
  background-color: yellow;
}

.bouton {
  padding: 10px 20px;
}</code></pre>
</div>

<h3>3. Sélecteur d'ID</h3>
<p>Cible un élément avec un ID unique :</p>
<div class="example-box">
  <pre><code>#mon-id {
  font-weight: bold;
}

#header {
  height: 100px;
}</code></pre>
</div>

<h3>4. Sélecteurs combinés</h3>
<ul>
  <li><code>div p</code> : Descendants (tous les p dans un div)</li>
  <li><code>div > p</code> : Enfants directs</li>
  <li><code>div + p</code> : Adjacent (p suivant immédiatement un div)</li>
  <li><code>div ~ p</code> : Frères (tous les p suivant un div)</li>
</ul>

<h3>5. Pseudo-classes</h3>
<ul>
  <li><code>:hover</code> : Au survol</li>
  <li><code>:active</code> : Lors du clic</li>
  <li><code>:focus</code> : Lors du focus</li>
  <li><code>:first-child</code> : Premier enfant</li>
  <li><code>:last-child</code> : Dernier enfant</li>
  <li><code>:nth-child(n)</code> : n-ième enfant</li>
</ul>

<h2>Les Couleurs</h2>

<p>CSS offre plusieurs façons de définir les couleurs :</p>

<h3>1. Noms de couleurs</h3>
<div class="example-box">
  <pre><code>color: red;
background-color: blue;
border-color: green;</code></pre>
</div>

<h3>2. Hexadécimal</h3>
<div class="example-box">
  <pre><code>color: #FF0000; /* Rouge */
color: #00FF00; /* Vert */
color: #0000FF; /* Bleu */</code></pre>
</div>

<h3>3. RGB / RGBA</h3>
<div class="example-box">
  <pre><code>color: rgb(255, 0, 0); /* Rouge */
color: rgba(255, 0, 0, 0.5); /* Rouge semi-transparent */</code></pre>
</div>

<h3>4. HSL / HSLA</h3>
<div class="example-box">
  <pre><code>color: hsl(0, 100%, 50%); /* Rouge */
color: hsla(0, 100%, 50%, 0.5); /* Rouge semi-transparent */</code></pre>
</div>

<h2>Le Box Model</h2>

<p>Chaque élément HTML est une boîte composée de :</p>
<ul>
  <li><strong>Content</strong> : Contenu (texte, images)</li>
  <li><strong>Padding</strong> : Espace intérieur</li>
  <li><strong>Border</strong> : Bordure</li>
  <li><strong>Margin</strong> : Espace extérieur</li>
</ul>

<div class="example-box">
  <pre><code>.box {
  width: 300px;
  height: 200px;
  padding: 20px;        /* Espace intérieur */
  border: 2px solid black; /* Bordure */
  margin: 10px;         /* Espace extérieur */
}</code></pre>
</div>

<div class="tip-box">
  <h4>box-sizing</h4>
  <p>Utilisez <code>box-sizing: border-box</code> pour inclure padding et border dans les dimensions :</p>
  <pre><code>* {
  box-sizing: border-box;
}</code></pre>
</div>

<h2>Typographie</h2>

<h3>Propriétés de texte</h3>
<ul>
  <li><code>font-family</code> : Police</li>
  <li><code>font-size</code> : Taille</li>
  <li><code>font-weight</code> : Épaisseur (bold, normal, 100-900)</li>
  <li><code>font-style</code> : Style (italic, normal)</li>
  <li><code>text-align</code> : Alignement (left, center, right, justify)</li>
  <li><code>text-decoration</code> : Décoration (underline, none)</li>
  <li><code>line-height</code> : Hauteur de ligne</li>
  <li><code>letter-spacing</code> : Espacement entre lettres</li>
</ul>

<h2>Flexbox</h2>

<p>Flexbox facilite la mise en page en 1 dimension (ligne ou colonne).</p>

<h3>Conteneur Flex</h3>
<div class="example-box">
  <pre><code>.container {
  display: flex;
  flex-direction: row;      /* row, column, row-reverse, column-reverse */
  justify-content: center;  /* flex-start, center, flex-end, space-between, space-around */
  align-items: center;      /* flex-start, center, flex-end, stretch */
  gap: 20px;               /* Espacement entre éléments */
}</code></pre>
</div>

<h3>Éléments Flex</h3>
<div class="example-box">
  <pre><code>.item {
  flex: 1;              /* Prend l'espace disponible */
  flex-grow: 1;         /* Facteur de croissance */
  flex-shrink: 1;       /* Facteur de rétrécissement */
  flex-basis: 200px;    /* Taille de base */
}</code></pre>
</div>

<h2>CSS Grid</h2>

<p>Grid permet des mises en page 2D complexes.</p>

<h3>Conteneur Grid</h3>
<div class="example-box">
  <pre><code>.container {
  display: grid;
  grid-template-columns: repeat(3, 1fr); /* 3 colonnes égales */
  grid-template-rows: 100px auto 100px;  /* 3 lignes */
  gap: 20px;                             /* Espacement */
}</code></pre>
</div>

<h3>Placement d'éléments</h3>
<div class="example-box">
  <pre><code>.item {
  grid-column: 1 / 3;  /* De la colonne 1 à 3 */
  grid-row: 1 / 2;     /* De la ligne 1 à 2 */
}</code></pre>
</div>

<h2>Positionnement</h2>

<h3>Position: static (par défaut)</h3>
<p>Positionnement normal dans le flux.</p>

<h3>Position: relative</h3>
<p>Décalage par rapport à sa position normale.</p>

<h3>Position: absolute</h3>
<p>Positionné par rapport au parent positionné le plus proche.</p>

<h3>Position: fixed</h3>
<p>Positionné par rapport à la fenêtre (reste fixe au scroll).</p>

<h3>Position: sticky</h3>
<p>Passe de relative à fixed selon le scroll.</p>

<h2>Responsive Design</h2>

<h3>Media Queries</h3>
<div class="example-box">
  <pre><code>/* Mobile first */
.container {
  width: 100%;
}

/* Tablette */
@media (min-width: 768px) {
  .container {
    width: 750px;
  }
}

/* Desktop */
@media (min-width: 1024px) {
  .container {
    width: 1000px;
  }
}</code></pre>
</div>

<h2>Transitions et Animations</h2>

<h3>Transitions</h3>
<div class="example-box">
  <pre><code>.button {
  background-color: blue;
  transition: all 0.3s ease;
}

.button:hover {
  background-color: red;
  transform: scale(1.1);
}</code></pre>
</div>

<h3>Animations</h3>
<div class="example-box">
  <pre><code>@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.element {
  animation: fadeIn 1s ease-in;
}</code></pre>
</div>

<h2>Bonnes Pratiques</h2>

<ul>
  <li>Utilisez des classes pour le style (pas les IDs)</li>
  <li>Évitez <code>!important</code></li>
  <li>Mobile first (commencez par mobile)</li>
  <li>Utilisez des variables CSS (<code>--color-primary</code>)</li>
  <li>Commentez votre code</li>
  <li>Organisez vos styles logiquement</li>
</ul>`,
    blocsCode: [
        {
            code: `/* Sélecteurs de base */
h1 {
  color: #2563eb;
  font-size: 32px;
  text-align: center;
}

.ma-classe {
  background-color: #f0f0f0;
  padding: 20px;
  border-radius: 8px;
}

#mon-id {
  font-weight: bold;
  color: red;
}

/* Pseudo-classe */
a:hover {
  color: green;
  text-decoration: underline;
}`,
            langage: 'css',
            description: 'Sélecteurs CSS de base'
        },
        {
            code: `/* Flexbox */
.container {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
}

.item {
  flex: 1;
  padding: 15px;
  background-color: #e0e0e0;
}

/* Grid */
.grid-container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.grid-item {
  background-color: #f5f5f5;
  padding: 20px;
}`,
            langage: 'css',
            description: 'Flexbox et Grid'
        },
        {
            code: `/* Responsive Design */
.container {
  width: 100%;
  padding: 20px;
}

/* Tablette */
@media (max-width: 768px) {
  .container {
    padding: 10px;
  }
}

/* Mobile */
@media (max-width: 480px) {
  .container {
    padding: 5px;
  }
}

/* Animations */
@keyframes slideIn {
  from {
    transform: translateX(-100%);
  }
  to {
    transform: translateX(0);
  }
}

.element {
  animation: slideIn 0.5s ease-out;
}`,
            langage: 'css',
            description: 'Responsive et animations'
        }
    ],
    quiz: [
        {
            id: 1,
            question: "Que signifie CSS ?",
            options: [
                "Creative Style Sheets",
                "Cascading Style Sheets",
                "Computer Style Sheets",
                "Colorful Style Sheets"
            ],
            correctAnswer: 1,
            explanation: "CSS signifie Cascading Style Sheets."
        },
        {
            id: 2,
            question: "Quel est le sélecteur pour cibler un élément par son ID ?",
            options: [".", "#", "*", "@"],
            correctAnswer: 1,
            explanation: "Le symbole # est utilisé pour les IDs (ex: #monId)."
        },
        {
            id: 3,
            question: "Quelle propriété change la couleur du texte ?",
            options: ["text-color", "font-color", "color", "fg-color"],
            correctAnswer: 2,
            explanation: "La propriété 'color' définit la couleur du texte."
        },
        {
            id: 4,
            question: "Comment sélectionner tous les éléments <p> à l'intérieur d'une <div> ?",
            options: ["div.p", "div + p", "div p", "div > p"],
            correctAnswer: 2,
            explanation: "'div p' sélectionne tous les descendants <p> d'une <div>."
        },
        {
            id: 5,
            question: "Quelle propriété est utilisée pour changer la police ?",
            options: ["font-style", "text-style", "font-family", "typeface"],
            correctAnswer: 2,
            explanation: "'font-family' définit la police de caractères."
        }
    ]
};
