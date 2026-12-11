import { CourseData } from '../../models/course.model';

export const TYPESCRIPT_COURSE: CourseData = {
    slug: 'formation-typescript',
    titre: 'Formation TypeScript - Le JavaScript Typé',
    description: 'Découvrez TypeScript, le sur-ensemble de JavaScript qui ajoute le typage statique. Améliorez la qualité et la maintenabilité de votre code.',
    langage: 'TypeScript',
    niveau: 'débutant',
    duree: '10h',
    contenu: `
<h2>Introduction à TypeScript</h2>

<div class="info-box">
  <h4>Qu'est-ce que TypeScript ?</h4>
  <p><strong>TypeScript</strong> est un langage open-source développé par Microsoft. C'est un sur-ensemble strict de JavaScript qui ajoute le typage statique optionnel.</p>
</div>

<h3>Pourquoi utiliser TypeScript ?</h3>
<ul>
  <li>Détection des erreurs à la compilation</li>
  <li>Meilleure autocomplétion et refactoring</li>
  <li>Code plus lisible et auto-documenté</li>
  <li>Support des fonctionnalités modernes de JS</li>
</ul>

<h2>Types de Base</h2>

<div class="example-box">
  <pre><code>let isDone: boolean = false;
let decimal: number = 6;
let color: string = "blue";
let list: number[] = [1, 2, 3];
let x: [string, number] = ["hello", 10]; // Tuple</code></pre>
</div>

<h2>Interfaces</h2>

<p>Les interfaces définissent la forme des objets.</p>

<div class="example-box">
  <pre><code>interface User {
  name: string;
  id: number;
  email?: string; // Optionnel
  readonly role: string; // Lecture seule
}

function printUser(user: User) {
  console.log(user.name);
}</code></pre>
</div>

<h2>Classes</h2>

<p>TypeScript ajoute des modificateurs d'accès aux classes ES6.</p>

<div class="example-box">
  <pre><code>class Animal {
  private name: string;
  
  constructor(theName: string) {
    this.name = theName;
  }
  
  public move(distanceInMeters: number = 0) {
    console.log(\`\${this.name} moved \${distanceInMeters}m.\`);
  }
}</code></pre>
</div>

<h2>Fonctions</h2>

<div class="example-box">
  <pre><code>function add(x: number, y: number): number {
  return x + y;
}

let myAdd = function(x: number, y: number): number {
  return x + y;
};</code></pre>
</div>

<h2>Generics</h2>

<p>Les génériques permettent de créer des composants réutilisables.</p>

<div class="example-box">
  <pre><code>function identity&lt;T&gt;(arg: T): T {
  return arg;
}

let output = identity&lt;string&gt;("myString");</code></pre>
</div>
`,
    blocsCode: [
        {
            code: `// Interface et Objet
interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

const todo: Todo = {
  id: 1,
  title: "Apprendre TypeScript",
  completed: false
};

// Fonction avec typage
function toggleTodo(todo: Todo): Todo {
  return {
    ...todo,
    completed: !todo.completed
  };
}

console.log(toggleTodo(todo));`,
            langage: 'typescript',
            description: 'Interfaces et fonctions typées'
        },
        {
            code: `// Generics
class Queue&lt;T&gt; {
  private data: T[] = [];
  
  push(item: T) {
    this.data.push(item);
  }
  
  pop(): T | undefined {
    return this.data.shift();
  }
}

const numberQueue = new Queue&lt;number&gt;();
numberQueue.push(1);
numberQueue.push(2);

const stringQueue = new Queue&lt;string&gt;();
stringQueue.push("a");
stringQueue.push("b");`,
            langage: 'typescript',
            description: 'Classe générique'
        }
    ],
    quiz: [
        {
            id: 1,
            question: "TypeScript est un sur-ensemble de quel langage ?",
            options: ["Java", "C#", "JavaScript", "Python"],
            correctAnswer: 2,
            explanation: "TypeScript est un sur-ensemble strict de JavaScript."
        },
        {
            id: 2,
            question: "Quel mot-clé est utilisé pour définir une interface ?",
            options: ["type", "struct", "interface", "class"],
            correctAnswer: 2,
            explanation: "Le mot-clé 'interface' est utilisé pour définir la forme d'un objet."
        },
        {
            id: 3,
            question: "Comment définir un tableau de nombres ?",
            options: ["number[]", "Array<number>", "List<number>", "Les deux premières réponses"],
            correctAnswer: 3,
            explanation: "number[] et Array<number> sont deux syntaxes valides."
        },
        {
            id: 4,
            question: "Quel type représente l'absence de valeur ?",
            options: ["void", "null", "undefined", "empty"],
            correctAnswer: 0,
            explanation: "Le type 'void' est utilisé pour les fonctions qui ne retournent rien."
        },
        {
            id: 5,
            question: "Les génériques permettent de :",
            options: [
                "Créer des composants réutilisables",
                "Générer du code aléatoire",
                "Optimiser les performances",
                "Supprimer le typage"
            ],
            correctAnswer: 0,
            explanation: "Les génériques permettent de créer des composants qui fonctionnent avec plusieurs types."
        }
    ]
};
