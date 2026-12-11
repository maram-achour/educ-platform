import { CourseData } from '../../models/course.model';

export const JAVASCRIPT_ADVANCED_COURSE: CourseData = {
    slug: 'formation-javascript-avance',
    titre: 'Formation JavaScript Avancé - Maîtrisez les Concepts Complexes',
    description: 'Allez plus loin avec JavaScript : closures, prototypes, programmation asynchrone avancée, design patterns et performances.',
    langage: 'JavaScript',
    niveau: 'intermédiaire',
    duree: '18h',
    contenu: `
<h2>Concepts Avancés de JavaScript</h2>

<h3>Le Context d'Exécution et le Hoisting</h3>
<p>Comprendre comment JavaScript lit et exécute votre code est crucial pour éviter les bugs subtils.</p>

<div class="info-box">
  <h4>Hoisting</h4>
  <p>Le <strong>hoisting</strong> est le comportement par défaut de JavaScript qui déplace les déclarations vers le haut de la portée courante.</p>
</div>

<h3>Closures (Fermetures)</h3>
<p>Une closure est une fonction qui a accès à la portée parente, même après que la fonction parente ait été exécutée.</p>

<div class="example-box">
  <pre><code>function createCounter() {
  let count = 0;
  return function() {
    count++;
    return count;
  };
}

const counter = createCounter();
console.log(counter()); // 1
console.log(counter()); // 2</code></pre>
</div>

<h2>Programmation Orientée Objet en JS</h2>

<h3>Prototypes</h3>
<p>JavaScript est un langage basé sur les prototypes. Chaque objet a un lien interne vers un autre objet appelé son <strong>prototype</strong>.</p>

<div class="example-box">
  <pre><code>function Animal(nom) {
  this.nom = nom;
}

Animal.prototype.parler = function() {
  console.log(this.nom + " fait du bruit.");
};

const chien = new Animal("Rex");
chien.parler();</code></pre>
</div>

<h3>Classes ES6</h3>
<p>Les classes sont du sucre syntaxique sur les prototypes, rendant la POO plus accessible.</p>

<div class="example-box">
  <pre><code>class Animal {
  constructor(nom) {
    this.nom = nom;
  }
  
  parler() {
    console.log(\`\${this.nom} fait du bruit.\`);
  }
}

class Chien extends Animal {
  parler() {
    console.log(\`\${this.nom} aboie.\`);
  }
}</code></pre>
</div>

<h2>Asynchrone Avancé</h2>

<h3>Event Loop</h3>
<p>Comprendre la boucle d'événements est essentiel pour maîtriser l'asynchrone en JS.</p>

<h3>Promise.all et Promise.race</h3>
<div class="example-box">
  <pre><code>const p1 = Promise.resolve(3);
const p2 = 42;
const p3 = new Promise((resolve, reject) => {
  setTimeout(resolve, 100, 'foo');
});

Promise.all([p1, p2, p3]).then(values => {
  console.log(values); // [3, 42, "foo"]
});</code></pre>
</div>

<h2>Design Patterns</h2>

<h3>Module Pattern</h3>
<p>Encapsulation du code pour éviter la pollution de l'espace global.</p>

<h3>Singleton</h3>
<p>S'assurer qu'une classe n'a qu'une seule instance.</p>

<h3>Observer</h3>
<p>Un objet (sujet) maintient une liste de dépendants (observateurs) et les notifie des changements d'état.</p>
`,
    blocsCode: [
        {
            code: `// Closure
function banque(soldeInitial) {
  let solde = soldeInitial;
  
  return {
    deposer: function(montant) {
      solde += montant;
      return solde;
    },
    retirer: function(montant) {
      if (solde >= montant) {
        solde -= montant;
        return solde;
      } else {
        return "Fonds insuffisants";
      }
    },
    consulter: function() {
      return solde;
    }
  };
}

const monCompte = banque(100);
console.log(monCompte.deposer(50)); // 150
console.log(monCompte.retirer(20)); // 130
console.log(monCompte.solde); // undefined (privé)`,
            langage: 'javascript',
            description: 'Exemple de Closure pour l\'encapsulation'
        },
        {
            code: `// Async/Await avec Promise.all
async function fetchAllData() {
  try {
    const [users, posts] = await Promise.all([
      fetch('https://jsonplaceholder.typicode.com/users').then(r => r.json()),
      fetch('https://jsonplaceholder.typicode.com/posts').then(r => r.json())
    ]);
    
    console.log(\`Récupéré \${users.length} utilisateurs et \${posts.length} articles.\`);
  } catch (error) {
    console.error("Erreur de chargement", error);
  }
}

fetchAllData();`,
            langage: 'javascript',
            description: 'Gestion avancée des promesses'
        }
    ],
    quiz: [
        {
            id: 1,
            question: "Qu'est-ce qu'une closure ?",
            options: [
                "Une fonction qui n'a pas de nom",
                "Une fonction qui a accès à la portée de sa fonction parente",
                "Une méthode pour fermer le navigateur",
                "Un bloc de code qui s'exécute immédiatement"
            ],
            correctAnswer: 1,
            explanation: "Une closure permet à une fonction d'accéder aux variables de son environnement lexical parent."
        },
        {
            id: 2,
            question: "Que fait Promise.all() ?",
            options: [
                "Exécute les promesses séquentiellement",
                "Attend que toutes les promesses soient résolues ou qu'une soit rejetée",
                "Retourne la première promesse résolue",
                "Annule toutes les promesses"
            ],
            correctAnswer: 1,
            explanation: "Promise.all prend un itérable de promesses et retourne une seule promesse qui se résout quand toutes sont résolues."
        },
        {
            id: 3,
            question: "Le mot-clé 'this' dans une fonction fléchée fait référence à :",
            options: [
                "L'objet global",
                "L'objet qui appelle la fonction",
                "La valeur de 'this' dans le contexte englobant",
                "Undefined"
            ],
            correctAnswer: 2,
            explanation: "Les fonctions fléchées ne lient pas leur propre 'this', elles héritent du 'this' de la portée parente."
        },
        {
            id: 4,
            question: "Quel design pattern garantit qu'une classe n'a qu'une seule instance ?",
            options: ["Factory", "Observer", "Singleton", "Strategy"],
            correctAnswer: 2,
            explanation: "Le Singleton restreint l'instanciation d'une classe à un seul objet."
        },
        {
            id: 5,
            question: "Quelle méthode permet de créer un objet avec un prototype spécifique ?",
            options: ["Object.create()", "Object.new()", "Object.make()", "new Object()"],
            correctAnswer: 0,
            explanation: "Object.create() crée un nouvel objet avec le prototype spécifié."
        }
    ]
};
