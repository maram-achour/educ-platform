import { CourseData } from '../../models/course.model';

export const PYTHON_COURSE: CourseData = {
    slug: 'formation-python-complete',
    titre: 'Formation Python Complète - Le Langage Polyvalent',
    description: 'Maîtrisez Python de A à Z : variables, fonctions, listes, dictionnaires, POO, fichiers et bien plus.',
    langage: 'Python',
    niveau: 'débutant',
    duree: '25h',
    contenu: `
<h2>Introduction à Python</h2>

<div class="info-box">
  <h4>Qu'est-ce que Python ?</h4>
  <p><strong>Python</strong> est un langage de programmation simple, puissant et polyvalent. Il est utilisé en web, data science, IA, automatisation, scripting, etc.</p>
</div>

<h3>Histoire de Python</h3>
<p>Python a été créé en 1991 par Guido van Rossum. Le nom vient des Monty Python, pas du serpent !</p>

<h3>Pourquoi Python ?</h3>
<ul>
  <li>Syntaxe claire et lisible</li>
  <li>Facile à apprendre</li>
  <li>Polyvalent (web, data, IA, etc.)</li>
  <li>Énorme communauté</li>
  <li>Milliers de bibliothèques</li>
  <li>Très demandé sur le marché</li>
</ul>

<h2>Variables et Types</h2>

<h3>Déclaration de variables</h3>
<div class="example-box">
  <pre><code>nom = "Jean"
age = 25
taille = 1.75
est_etudiant = True</code></pre>
</div>

<h3>Types de données</h3>
<ul>
  <li><strong>str</strong> : Chaînes de caractères</li>
  <li><strong>int</strong> : Nombres entiers</li>
  <li><strong>float</strong> : Nombres décimaux</li>
  <li><strong>bool</strong> : Booléens (True/False)</li>
  <li><strong>list</strong> : Listes</li>
  <li><strong>tuple</strong> : Tuples (immuables)</li>
  <li><strong>dict</strong> : Dictionnaires</li>
  <li><strong>set</strong> : Ensembles</li>
</ul>

<h2>Opérateurs</h2>

<h3>Arithmétiques</h3>
<ul>
  <li><code>+</code> : Addition</li>
  <li><code>-</code> : Soustraction</li>
  <li><code>*</code> : Multiplication</li>
  <li><code>/</code> : Division</li>
  <li><code>//</code> : Division entière</li>
  <li><code>%</code> : Modulo</li>
  <li><code>**</code> : Puissance</li>
</ul>

<h3>Comparaison</h3>
<ul>
  <li><code>==</code> : Égal</li>
  <li><code>!=</code> : Différent</li>
  <li><code>&lt;</code> : Inférieur</li>
  <li><code>&gt;</code> : Supérieur</li>
  <li><code>&lt;=</code> : Inférieur ou égal</li>
  <li><code>&gt;=</code> : Supérieur ou égal</li>
</ul>

<h3>Logiques</h3>
<ul>
  <li><code>and</code> : ET logique</li>
  <li><code>or</code> : OU logique</li>
  <li><code>not</code> : NON logique</li>
</ul>

<h2>Conditions</h2>

<div class="example-box">
  <pre><code>age = 18

if age >= 18:
    print("Majeur")
elif age >= 13:
    print("Adolescent")
else:
    print("Mineur")</code></pre>
</div>

<div class="warning-box">
  <h4>Indentation importante !</h4>
  <p>Python utilise l'indentation (espaces) pour délimiter les blocs de code. C'est obligatoire !</p>
</div>

<h2>Boucles</h2>

<h3>Boucle for</h3>
<div class="example-box">
  <pre><code># Range
for i in range(5):
    print(i)

# Liste
fruits = ["pomme", "banane", "orange"]
for fruit in fruits:
    print(fruit)</code></pre>
</div>

<h3>Boucle while</h3>
<div class="example-box">
  <pre><code>compteur = 0
while compteur < 5:
    print(compteur)
    compteur += 1</code></pre>
</div>

<h2>Fonctions</h2>

<div class="example-box">
  <pre><code>def dire_bonjour(nom):
    return f"Bonjour {nom}!"

# Avec valeur par défaut
def multiplier(a, b=1):
    return a * b

# Appel
print(dire_bonjour("Jean"))
print(multiplier(5, 3))
print(multiplier(5))  # b = 1 par défaut</code></pre>
</div>

<h2>Listes</h2>

<h3>Création et manipulation</h3>
<div class="example-box">
  <pre><code>nombres = [1, 2, 3, 4, 5]

# Méthodes
nombres.append(6)        # Ajoute à la fin
nombres.insert(0, 0)     # Insère à l'index 0
nombres.remove(3)        # Retire la valeur 3
dernier = nombres.pop()  # Retire et retourne le dernier
nombres.sort()           # Trie la liste
nombres.reverse()        # Inverse l'ordre</code></pre>
</div>

<h3>Compréhension de liste</h3>
<div class="example-box">
  <pre><code>carres = [x**2 for x in range(10)]
pairs = [x for x in range(20) if x % 2 == 0]

print(carres)
print(pairs)</code></pre>
</div>

<h2>Dictionnaires</h2>

<div class="example-box">
  <pre><code>personne = {
    "nom": "Jean",
    "age": 25,
    "ville": "Paris"
}

# Accès
print(personne["nom"])
print(personne.get("age"))

# Modification
personne["age"] = 26
personne["email"] = "jean@example.com"

# Parcourir
for cle, valeur in personne.items():
    print(f"{cle}: {valeur}")</code></pre>
</div>

<h2>Classes et Objets</h2>

<div class="example-box">
  <pre><code>class Personne:
    def __init__(self, nom, age):
        self.nom = nom
        self.age = age
    
    def se_presenter(self):
        return f"Je suis {self.nom}, j'ai {self.age} ans"
    
    def avoir_anniversaire(self):
        self.age += 1

# Utilisation
jean = Personne("Jean", 25)
print(jean.se_presenter())
jean.avoir_anniversaire()
print(f"Maintenant j'ai {jean.age} ans")</code></pre>
</div>

<h2>Fichiers</h2>

<h3>Lecture</h3>
<div class="example-box">
  <pre><code>with open("fichier.txt", "r") as f:
    contenu = f.read()
    print(contenu)</code></pre>
</div>

<h3>Écriture</h3>
<div class="example-box">
  <pre><code>with open("fichier.txt", "w") as f:
    f.write("Bonjour Python!")

# Ajout
with open("fichier.txt", "a") as f:
    f.write("\nNouvelle ligne")</code></pre>
</div>

<h2>Gestion des Erreurs</h2>

<div class="example-box">
  <pre><code>try:
    resultat = 10 / 0
except ZeroDivisionError:
    print("Division par zéro impossible !")
except Exception as e:
    print(f"Erreur : {e}")
finally:
    print("Bloc toujours exécuté")</code></pre>
</div>

<h2>Modules</h2>

<div class="example-box">
  <pre><code># Importer un module
import math
print(math.sqrt(16))

# Importer une fonction spécifique
from math import sqrt, pi
print(sqrt(16))
print(pi)

# Alias
import math as m
print(m.sqrt(16))</code></pre>
</div>

<h2>Bonnes Pratiques</h2>

<ul>
  <li>Nommez en snake_case : <code>ma_variable</code></li>
  <li>Fonctions courtes et claires</li>
  <li>Commentez votre code</li>
  <li>Utilisez des fonctions pour éviter la répétition</li>
  <li>Gérez les erreurs avec try/except</li>
  <li>Respectez PEP 8 (guide de style Python)</li>
  <li>Testez votre code régulièrement</li>
</ul>`,
    blocsCode: [
        {
            code: `# Variables et types
nom = "Jean"
age = 25
taille = 1.75
est_etudiant = True

# Affichage
print("Nom:", nom)
print("Age:", age)
print("Type de nom:", type(nom))
print("Type d'age:", type(age))`,
            langage: 'python',
            description: 'Variables et types de base'
        },
        {
            code: `# Conditions
age = 18
if age >= 18:
    print("Vous êtes majeur")
else:
    print("Vous êtes mineur")

# Boucles
for i in range(5):
    print(f"i = {i}")

fruits = ["pomme", "banane", "orange"]
for fruit in fruits:
    print(fruit)

compteur = 0
while compteur < 3:
    print(f"compteur = {compteur}")
    compteur += 1`,
            langage: 'python',
            description: 'Conditions et boucles'
        },
        {
            code: `# Fonctions
def dire_bonjour(nom):
    return f"Bonjour {nom}!"

def multiplier(a, b=1):
    return a * b

# Appels
print(dire_bonjour("Jean"))
print(multiplier(5, 3))
print(multiplier(5))

# Fonction lambda
carre = lambda x: x**2
print(carre(5))`,
            langage: 'python',
            description: 'Fonctions Python'
        },
        {
            code: `# Listes
nombres = [1, 2, 3, 4, 5]
nombres.append(6)
nombres.insert(0, 0)
print("Liste:", nombres)

# Compréhension de liste
carres = [x**2 for x in range(10)]
pairs = [x for x in range(20) if x % 2 == 0]
print("Carrés:", carres)
print("Pairs:", pairs)

# Dictionnaires
personne = {
    "nom": "Jean",
    "age": 25,
    "ville": "Paris"
}
print("Nom:", personne["nom"])
print("Age:", personne.get("age"))

for cle, valeur in personne.items():
    print(f"{cle}: {valeur}")`,
            langage: 'python',
            description: 'Listes et dictionnaires'
        },
        {
            code: `# Classes
class Personne:
    def __init__(self, nom, age):
        self.nom = nom
        self.age = age
    
    def se_presenter(self):
        return f"Je suis {self.nom}, j'ai {self.age} ans"
    
    def avoir_anniversaire(self):
        self.age += 1

# Utilisation
jean = Personne("Jean", 25)
print(jean.se_presenter())
jean.avoir_anniversaire()
print(f"Nouveau age: {jean.age}")

# Gestion d'erreurs
try:
    resultat = 10 / 0
except ZeroDivisionError:
    print("Division par zéro impossible !")
finally:
    print("Fin du programme")`,
            langage: 'python',
            description: 'Classes et gestion d\'erreurs'
        }
    ],
    quiz: [
        {
            id: 1,
            question: "Comment afficher quelque chose dans la console en Python ?",
            options: ["echo()", "console.log()", "print()", "write()"],
            correctAnswer: 2,
            explanation: "La fonction print() est utilisée pour afficher du texte."
        },
        {
            id: 2,
            question: "Quelle est la syntaxe correcte pour créer une liste ?",
            options: ["{}", "[]", "()", "<>"],
            correctAnswer: 1,
            explanation: "Les crochets [] sont utilisés pour définir des listes."
        },
        {
            id: 3,
            question: "Comment définir une fonction en Python ?",
            options: ["function maFonction()", "def maFonction():", "func maFonction()", "define maFonction()"],
            correctAnswer: 1,
            explanation: "Le mot-clé 'def' est utilisé pour définir une fonction."
        },
        {
            id: 4,
            question: "Quel symbole est utilisé pour les commentaires ?",
            options: ["//", "/* */", "#", "--"],
            correctAnswer: 2,
            explanation: "Le symbole # est utilisé pour les commentaires sur une ligne."
        },
        {
            id: 5,
            question: "Quelle méthode ajoute un élément à la fin d'une liste ?",
            options: ["add()", "push()", "append()", "insert()"],
            correctAnswer: 2,
            explanation: "La méthode append() ajoute un élément à la fin de la liste."
        }
    ]
};
