import { CourseData } from '../../models/course.model';

export const JAVASCRIPT_COURSE: CourseData = {
    slug: 'formation-javascript-complete',
    titre: 'Formation JavaScript Complète - Le Langage du Web',
    description: 'Maîtrisez JavaScript de A à Z : variables, fonctions, DOM, événements, async/await, APIs et bien plus.',
    langage: 'JavaScript',
    niveau: 'débutant',
    duree: '20h',
    contenu: `
<h2>Introduction à JavaScript</h2>

<div class="info-box">
  <h4>Qu'est-ce que JavaScript ?</h4>
  <p><strong>JavaScript</strong> est le langage de programmation qui rend les pages web interactives. Il permet de manipuler le DOM, réagir aux événements, communiquer avec des serveurs, etc.</p>
</div>

<h3>Histoire de JavaScript</h3>
<p>JavaScript a été créé en 1995 par Brendan Eich en seulement 10 jours ! Aujourd'hui, c'est le langage le plus utilisé au monde.</p>

<h2>Variables et Types</h2>

<h3>Déclaration de variables</h3>
<div class="example-box">
  <pre><code>let nom = "Jean";      // Variable modifiable
const age = 25;        // Constante
var ville = "Paris";   // Ancienne syntaxe (à éviter)</code></pre>
</div>

<h3>Types de données</h3>
<ul>
  <li><strong>String</strong> : "Bonjour", 'Hello'</li>
  <li><strong>Number</strong> : 42, 3.14</li>
  <li><strong>Boolean</strong> : true, false</li>
  <li><strong>Null</strong> : null</li>
  <li><strong>Undefined</strong> : undefined</li>
  <li><strong>Object</strong> : {nom: "Jean"}</li>
  <li><strong>Array</strong> : [1, 2, 3]</li>
</ul>

<h2>Opérateurs</h2>

<h3>Arithmétiques</h3>
<ul>
  <li><code>+</code> : Addition</li>
  <li><code>-</code> : Soustraction</li>
  <li><code>*</code> : Multiplication</li>
  <li><code>/</code> : Division</li>
  <li><code>%</code> : Modulo (reste)</li>
  <li><code>**</code> : Puissance</li>
</ul>

<h3>Comparaison</h3>
<ul>
  <li><code>===</code> : Égalité stricte</li>
  <li><code>!==</code> : Inégalité stricte</li>
  <li><code>&lt;</code> : Inférieur</li>
  <li><code>&gt;</code> : Supérieur</li>
  <li><code>&lt;=</code> : Inférieur ou égal</li>
  <li><code>&gt;=</code> : Supérieur ou égal</li>
</ul>

<h3>Logiques</h3>
<ul>
  <li><code>&&</code> : ET logique</li>
  <li><code>||</code> : OU logique</li>
  <li><code>!</code> : NON logique</li>
</ul>

<h2>Conditions</h2>

<h3>if / else</h3>
<div class="example-box">
  <pre><code>let age = 18;

if (age >= 18) {
  console.log("Majeur");
} else if (age >= 13) {
  console.log("Adolescent");
} else {
  console.log("Mineur");
}</code></pre>
</div>

<h3>Switch</h3>
<div class="example-box">
  <pre><code>let jour = "lundi";

switch(jour) {
  case "lundi":
    console.log("Début de semaine");
    break;
  case "vendredi":
    console.log("Fin de semaine");
    break;
  default:
    console.log("Milieu de semaine");
}</code></pre>
</div>

<h2>Boucles</h2>

<h3>Boucle for</h3>
<div class="example-box">
  <pre><code>for (let i = 0; i < 5; i++) {
  console.log(i);
}</code></pre>
</div>

<h3>Boucle while</h3>
<div class="example-box">
  <pre><code>let i = 0;
while (i < 5) {
  console.log(i);
  i++;
}</code></pre>
</div>

<h3>forEach</h3>
<div class="example-box">
  <pre><code>let fruits = ["pomme", "banane", "orange"];
fruits.forEach(fruit => {
  console.log(fruit);
});</code></pre>
</div>

<h2>Fonctions</h2>

<h3>Fonction classique</h3>
<div class="example-box">
  <pre><code>function direBonjour(nom) {
  return "Bonjour " + nom;
}

console.log(direBonjour("Jean"));</code></pre>
</div>

<h3>Fonction flèchée (Arrow Function)</h3>
<div class="example-box">
  <pre><code>const direBonjour = (nom) => {
  return "Bonjour " + nom;
};

// Version courte
const direAuRevoir = nom => "Au revoir " + nom;</code></pre>
</div>

<h2>Tableaux (Arrays)</h2>

<h3>Méthodes importantes</h3>
<ul>
  <li><code>push()</code> : Ajoute à la fin</li>
  <li><code>pop()</code> : Retire le dernier</li>
  <li><code>shift()</code> : Retire le premier</li>
  <li><code>unshift()</code> : Ajoute au début</li>
  <li><code>map()</code> : Transforme chaque élément</li>
  <li><code>filter()</code> : Filtre les éléments</li>
  <li><code>find()</code> : Trouve un élément</li>
  <li><code>reduce()</code> : Réduit à une valeur</li>
</ul>

<h2>Objets</h2>

<div class="example-box">
  <pre><code>let personne = {
  nom: "Jean",
  age: 25,
  ville: "Paris",
  direBonjour: function() {
    return "Bonjour, je suis " + this.nom;
  }
};

console.log(personne.nom);
console.log(personne.direBonjour());</code></pre>
</div>

<h2>Le DOM</h2>

<h3>Sélectionner des éléments</h3>
<div class="example-box">
  <pre><code>// Par ID
let element = document.getElementById("monId");

// Par classe
let elements = document.getElementsByClassName("maClasse");

// Par sélecteur CSS
let element = document.querySelector(".maClasse");
let elements = document.querySelectorAll(".maClasse");</code></pre>
</div>

<h3>Modifier le contenu</h3>
<div class="example-box">
  <pre><code>element.innerHTML = "Nouveau contenu HTML";
element.textContent = "Nouveau texte";
element.style.color = "red";</code></pre>
</div>

<h3>Créer et ajouter des éléments</h3>
<div class="example-box">
  <pre><code>let nouveauP = document.createElement("p");
nouveauP.textContent = "Nouveau paragraphe";
document.body.appendChild(nouveauP);</code></pre>
</div>

<h2>Événements</h2>

<h3>addEventListener</h3>
<div class="example-box">
  <pre><code>let bouton = document.getElementById("monBouton");

bouton.addEventListener("click", function() {
  alert("Bouton cliqué !");
});

// Version flèche
bouton.addEventListener("click", () => {
  console.log("Clic !");
});</code></pre>
</div>

<h3>Types d'événements courants</h3>
<ul>
  <li><code>click</code> : Clic de souris</li>
  <li><code>mouseover</code> : Souris au-dessus</li>
  <li><code>mouseout</code> : Souris sort</li>
  <li><code>keydown</code> : Touche pressée</li>
  <li><code>keyup</code> : Touche relâchée</li>
  <li><code>submit</code> : Soumission de formulaire</li>
  <li><code>change</code> : Changement de valeur</li>
  <li><code>load</code> : Chargement complet</li>
</ul>

<h2>Asynchrone</h2>

<h3>Promesses</h3>
<div class="example-box">
  <pre><code>fetch('https://api.example.com/data')
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error(error));</code></pre>
</div>

<h3>Async / Await</h3>
<div class="example-box">
  <pre><code>async function getData() {
  try {
    const response = await fetch('https://api.example.com/data');
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

getData();</code></pre>
</div>

<h2>LocalStorage</h2>

<div class="example-box">
  <pre><code>// Sauvegarder
localStorage.setItem('nom', 'Jean');

// Récupérer
let nom = localStorage.getItem('nom');

// Supprimer
localStorage.removeItem('nom');

// Tout effacer
localStorage.clear();</code></pre>
</div>

<h2>Bonnes Pratiques</h2>

<ul>
  <li>Utilisez <code>const</code> par défaut, <code>let</code> si nécessaire</li>
  <li>Préférez <code>===</code> à <code>==</code></li>
  <li>Nommez clairement vos variables et fonctions</li>
  <li>Commentez votre code</li>
  <li>Évitez les variables globales</li>
  <li>Gérez les erreurs avec try/catch</li>
  <li>Utilisez async/await pour l'asynchrone</li>
</ul>`,
    blocsCode: [
        {
            code: `// Variables et types
let nom = "Jean";
const age = 25;
let estEtudiant = true;

// Tableaux
let fruits = ["pomme", "banane", "orange"];

// Objets
let personne = {
  nom: "Jean",
  age: 25,
  ville: "Paris"
};

console.log(nom, age, fruits, personne);`,
            langage: 'javascript',
            description: 'Variables et types de base'
        },
        {
            code: `// Conditions
let age = 18;
if (age >= 18) {
  console.log("Majeur");
} else {
  console.log("Mineur");
}

// Boucles
for (let i = 0; i < 5; i++) {
  console.log("i =", i);
}

let fruits = ["pomme", "banane", "orange"];
fruits.forEach(fruit => {
  console.log(fruit);
});`,
            langage: 'javascript',
            description: 'Conditions et boucles'
        },
        {
            code: `// Fonctions
function multiplier(a, b) {
  return a * b;
}

const diviser = (a, b) => a / b;

console.log(multiplier(5, 3));
console.log(diviser(10, 2));

// Méthodes de tableaux
let nombres = [1, 2, 3, 4, 5];
let doubles = nombres.map(n => n * 2);
let pairs = nombres.filter(n => n % 2 === 0);

console.log(doubles);
console.log(pairs);`,
            langage: 'javascript',
            description: 'Fonctions et méthodes'
        },
        {
            code: `// DOM Manipulation
document.getElementById("monId").innerHTML = "Nouveau contenu";

// Événements
document.getElementById("monBouton").addEventListener("click", () => {
  alert("Bouton cliqué !");
});

// Créer un élément
let nouveauP = document.createElement("p");
nouveauP.textContent = "Nouveau paragraphe";
document.body.appendChild(nouveauP);

// Modifier le style
document.querySelector(".ma-classe").style.color = "blue";`,
            langage: 'javascript',
            description: 'Manipulation du DOM'
        },
        {
            code: `// Async/Await
async function getData() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error('Erreur:', error);
  }
}

getData();

// LocalStorage
localStorage.setItem('nom', 'Jean');
let nom = localStorage.getItem('nom');
console.log('Nom récupéré:', nom);`,
            langage: 'javascript',
            description: 'Asynchrone et LocalStorage'
        }
    ],
    quiz: [
        {
            id: 1,
            question: "Comment déclarer une variable qui ne peut pas être réassignée ?",
            options: ["var", "let", "const", "static"],
            correctAnswer: 2,
            explanation: "'const' déclare une variable en lecture seule (constante)."
        },
        {
            id: 2,
            question: "Que retourne 'typeof []' ?",
            options: ["array", "object", "list", "undefined"],
            correctAnswer: 1,
            explanation: "En JavaScript, les tableaux sont de type 'object'."
        },
        {
            id: 3,
            question: "Quelle méthode ajoute un élément à la fin d'un tableau ?",
            options: ["push()", "pop()", "shift()", "unshift()"],
            correctAnswer: 0,
            explanation: "push() ajoute un ou plusieurs éléments à la fin d'un tableau."
        },
        {
            id: 4,
            question: "Comment sélectionner un élément par son ID ?",
            options: [
                "document.querySelector('#id')",
                "document.getElementById('id')",
                "document.find('#id')",
                "Les deux premières réponses"
            ],
            correctAnswer: 3,
            explanation: "querySelector('#id') et getElementById('id') fonctionnent tous les deux."
        },
        {
            id: 5,
            question: "Quel est le résultat de '2' + 2 ?",
            options: ["4", "22", "NaN", "Error"],
            correctAnswer: 1,
            explanation: "L'opérateur + effectue une concaténation si l'un des opérandes est une chaîne : '2' + '2' = '22'."
        }
    ]
};
