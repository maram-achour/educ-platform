/* formation-html.ts
 * Formation HTML Interactive – Débutant
 * Injecte la formation, le style et les comportements interactifs (sans dépendances).
 */

type EditorCache = Record<string, string>;
type ScoreRecord = { correct: number; total: number; ts: number };
type ScoresCache = Record<string, ScoreRecord>;

const CSS = `
:root{
  --bg:#0f172a; --panel:#111827; --muted:#1f2937; --text:#e5e7eb;
  --accent:#22c55e; --accent-2:#60a5fa; --danger:#ef4444; --warn:#f59e0b;
  --code-bg:#0b1020; --border:#334155; --shadow:0 8px 30px rgba(0,0,0,.25);
  --radius:12px; --radius-sm:8px;
}
*{box-sizing:border-box}
html,body{margin:0;padding:0;background:var(--bg);color:var(--text);
  font:16px/1.55 "Inter",system-ui,-apple-system,Segoe UI,Roboto,Ubuntu,"Helvetica Neue",Arial,sans-serif}
a{color:var(--accent-2);text-decoration:none}
a:hover{text-decoration:underline}
code,kbd,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,Monaco,monospace}

/* Header */
header.top{position:sticky;top:0;z-index:30;
  background:linear-gradient(180deg,#0b1228 0%,#0f172a 100%);
  border-bottom:1px solid var(--border);box-shadow:var(--shadow)}
.bar{display:flex;align-items:center;gap:12px;padding:14px 20px}
.brand{font-weight:700;letter-spacing:.2px}
.brand small{opacity:.7;font-weight:500}
.actions{margin-left:auto;display:flex;gap:10px}
.btn{background:var(--muted);border:1px solid var(--border);color:var(--text);
  padding:8px 12px;border-radius:10px;cursor:pointer}
.btn.primary{background:var(--accent-2);border-color:transparent;color:#0b1020;font-weight:700}
.btn.warn{background:#1b2437;border-color:#1b3255}
.btn:disabled{opacity:.6;cursor:not-allowed}

/* Layout */
.layout{display:grid;grid-template-columns:280px 1fr;gap:18px;max-width:1400px;margin:24px auto;padding:0 18px}
nav.toc{position:sticky;top:74px;height:calc(100vh - 90px);overflow:auto;padding:14px;background:var(--panel);
  border:1px solid var(--border);border-radius:var(--radius)}
.toc h2{font-size:16px;margin:6px 0 10px}
.toc a{display:block;padding:8px 10px;border-radius:8px;color:#dbeafe}
.toc a.active,.toc a:hover{background:#0b1228}
.toc .group{margin-top:8px;border-top:1px dashed var(--border);padding-top:8px}

main{min-width:0;display:flex;flex-direction:column;gap:22px}
section.card{background:var(--panel);border:1px solid var(--border);border-radius:var(--radius);
  box-shadow:var(--shadow);padding:18px 18px 10px}
section.card h2{margin:0 0 8px;color:var(--accent-2);font-size:1.5em}
section.card h3{margin:18px 0 8px;color:var(--accent);font-size:1.2em}
p.lead{opacity:.9;font-size:1.1em}

/* Code editors */
.codebox{background:var(--code-bg);border:1px solid #122347;border-radius:var(--radius-sm);padding:12px;margin:10px 0}
.code-header{display:flex;align-items:center;gap:8px;margin:0 0 8px}
.code-header .hint{font-size:12px;opacity:.8}
.editor{width:100%;min-height:140px;background:#050a16;color:#cbd5e1;border:1px solid #13213f;border-radius:10px;padding:10px;resize:vertical}
.runbar{display:flex;gap:10px;margin-top:10px;flex-wrap:wrap}
iframe.sandbox{width:100%;height:200px;border:1px solid #203255;background:white;border-radius:10px;margin-top:10px}

/* Tips */
details.hint{background:#0b1228;border:1px dashed #1e2f56;border-radius:10px;padding:10px;margin:10px 0}
details.hint summary{font-weight:600;cursor:pointer}
details.hint[open] summary{margin-bottom:8px}

/* Quiz */
.quiz{margin-top:12px;padding:12px;border:1px solid var(--border);border-radius:10px;background:#0b1228}
.question{margin:12px 0;padding:10px;border:1px dashed #213457;border-radius:10px}
.question legend{font-weight:600;margin-bottom:6px}
.question label{display:block;padding:6px 8px;border-radius:8px;cursor:pointer}
.question input{margin-right:8px;vertical-align:middle}
.question.correct{border-color:#194d32;background:rgba(34,197,94,.06)}
.question.wrong{border-color:#5a1f24;background:rgba(239,68,68,.06)}
.feedback{margin-top:6px;font-size:14px}
.feedback .ok{color:var(--accent)}
.feedback .ko{color:var(--danger)}
.quiz .score{margin-top:8px;font-weight:700}
.explain{font-size:13px;opacity:.9;margin-top:4px}

.footer{margin:30px 0 60px;color:#cbd5e1;opacity:.8;text-align:center}
.k{background:#111827;border:1px solid var(--border);padding:2px 6px;border-radius:6px;font-size:.9em}
.badge{display:inline-block;background:#10233f;border:1px solid #1d3b6b;color:#cfe0ff;padding:2px 8px;border-radius:999px;font-size:12px}

/* Remarques et astuces */
.remarque{background:rgba(96,165,250,0.1);border-left:4px solid var(--accent-2);padding:12px 16px;margin:16px 0;border-radius:0 8px 8px 0}
.astuce{background:rgba(34,197,94,0.1);border-left:4px solid var(--accent);padding:12px 16px;margin:16px 0;border-radius:0 8px 8px 0}
.attention{background:rgba(239,68,68,0.1);border-left:4px solid var(--danger);padding:12px 16px;margin:16px 0;border-radius:0 8px 8px 0}

/* Listes stylisées */
ul.liste-astuces, ol.liste-astuces{padding-left:20px;margin:12px 0}
ul.liste-astuces li, ol.liste-astuces li{margin:8px 0;padding-left:8px}

@media (max-width:980px){
  .layout{grid-template-columns:1fr}
  nav.toc{position:static;height:auto}
}
`;

const HTML = `
<header class="top" role="banner">
  <div class="bar">
    <div class="brand">Formation HTML <small>Interactive – Débutant</small></div>
    <div class="actions" role="group" aria-label="Actions générales">
      <button class="btn warn" id="reset-progress" title="Effacer vos scores et brouillons">Réinitialiser</button>
      <button class="btn primary" id="expand-all" title="Déployer les astuces et corrigés">Tout déployer</button>
    </div>
  </div>
</header>

<div class="layout" id="html-course-root">
  <nav class="toc" aria-label="Table des matières">
    <h2>Sommaire</h2>
    <a href="#intro">Introduction</a>
    <div class="group">
      <a href="#c1">1. Structure d'une page</a>
      <a href="#c2">2. Titres & Paragraphes</a>
      <a href="#c3">3. Liens & Images</a>
      <a href="#c4">4. Listes & Tableaux</a>
      <a href="#c5">5. HTML sémantique</a>
      <a href="#c6">6. Formulaires</a>
      <a href="#c7">7. Médias</a>
      <a href="#c8">8. Accessibilité & SEO</a>
      <a href="#c9">9. Bonnes pratiques</a>
      <a href="#c10">10. Publier son site</a>
    </div>
    <div class="group">
      <a href="#exos">Exercices pratiques</a>
      <a href="#projet">Mini-projet final</a>
    </div>
  </nav>

  <main id="content">
    <!-- INTRO -->
    <section id="intro" class="card" aria-labelledby="intro-title">
      <h2 id="intro-title">Introduction à HTML</h2>
      <p class="lead">HTML (<em>HyperText Markup Language</em>) structure les pages web avec des <strong>balises</strong> : titres, paragraphes, images, liens, formulaires, etc.</p>
      
      <div class="astuce">
        <strong>💡 À savoir :</strong> HTML est la base de tout site web, indispensable avant d'apprendre CSS (mise en forme) et JavaScript (interactions).
      </div>

      <div class="codebox">
        <div class="code-header">
          <span class="badge">Exemple minimal</span>
          <span class="hint">Astuce : exécute avec <kbd class="k">Ctrl</kbd> + <kbd class="k">Entrée</kbd></span>
        </div>
        <textarea class="editor" data-key="intro-example"><!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <title>Ma première page</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
</head>
<body>
  <h1>Bienvenue</h1>
  <p>Ceci est ma première page HTML.</p>
</body>
</html></textarea>
        <div class="runbar">
          <button class="btn primary" data-action="run">Afficher</button>
          <button class="btn" data-action="reset">Réinitialiser</button>
        </div>
        <iframe class="sandbox" sandbox="allow-same-origin allow-scripts allow-forms"></iframe>
      </div>

      <div class="quiz" data-quiz-id="q-intro">
        <h3>Quiz – Introduction</h3>
        <form>
          <fieldset class="question" aria-describedby="qi1-exp">
            <legend>À quoi sert <code>&lt;!DOCTYPE html&gt;</code> ?</legend>
            <label><input type="radio" name="qi1" data-correct="true"> À indiquer que le document est en HTML5.</label>
            <label><input type="radio" name="qi1"> À charger du JavaScript.</label>
            <label><input type="radio" name="qi1"> À styliser la page.</label>
            <div id="qi1-exp" class="explain">Le doctype signale au navigateur le standard HTML (HTML5).</div>
          </fieldset>
          <div class="runbar">
            <button type="button" class="btn primary" data-quiz="check">Corriger</button>
            <span class="score" aria-live="polite"></span>
          </div>
        </form>
      </div>
    </section>

    <!-- CHAPITRE 1 -->
    <section id="c1" class="card" aria-labelledby="c1-title">
      <h2 id="c1-title">Chapitre 1 — Structure d'une page HTML</h2>
      <p>Une page HTML comporte un <code>&lt;head&gt;</code> (métadonnées : titre, encodage, description) et un <code>&lt;body&gt;</code> (contenu visible).</p>
      
      <div class="remarque">
        <strong>📝 Remarque :</strong> La structure de base est essentielle pour toutes les pages web modernes.
      </div>

      <div class="codebox">
        <div class="code-header">
          <span class="badge">À essayer</span>
          <span class="hint">Modifie le titre et le texte puis affiche.</span>
        </div>
        <textarea class="editor" data-key="c1-editor"><!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <title>Accueil – Votre nom</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Page d'accueil d'exemple">
</head>
<body>
  <h1>Bienvenue</h1>
  <p>Je découvre la structure de base HTML.</p>
</body>
</html></textarea>
        <div class="runbar">
          <button class="btn primary" data-action="run">Afficher</button>
          <button class="btn" data-action="reset">Réinitialiser</button>
        </div>
        <iframe class="sandbox" sandbox="allow-same-origin allow-scripts allow-forms"></iframe>
      </div>
      
      <details class="hint">
        <summary>Remarques importantes</summary>
        <ul class="liste-astuces">
          <li><code>&lt;html lang="fr"&gt;</code> définit la langue (accessibilité/SEO)</li>
          <li><code>&lt;meta charset="utf-8"&gt;</code> évite les caractères "bizarres"</li>
          <li><code>&lt;meta name="viewport"&gt;</code> adapte au mobile</li>
        </ul>
      </details>

      <div class="quiz" data-quiz-id="q-c1">
        <h3>Quiz – Structure</h3>
        <form>
          <fieldset class="question" aria-describedby="c1q1-exp">
            <legend>Où place-t-on <code>&lt;meta charset="utf-8"&gt;</code> ?</legend>
            <label><input type="radio" name="c1q1" data-correct="true"> Dans <code>&lt;head&gt;</code></label>
            <label><input type="radio" name="c1q1"> Dans <code>&lt;body&gt;</code></label>
            <label><input type="radio" name="c1q1"> À la fin du fichier</label>
            <div id="c1q1-exp" class="explain">Les métadonnées se placent dans l'en-tête.</div>
          </fieldset>
          <div class="runbar">
            <button type="button" class="btn primary" data-quiz="check">Corriger</button>
            <span class="score" aria-live="polite"></span>
          </div>
        </form>
      </div>
    </section>

    <!-- CHAPITRE 2 -->
    <section id="c2" class="card" aria-labelledby="c2-title">
      <h2 id="c2-title">Chapitre 2 — Titres et paragraphes</h2>
      <p>Utilisez <code>&lt;h1&gt;</code> à <code>&lt;h6&gt;</code> pour une hiérarchie claire, et <code>&lt;p&gt;</code> pour les paragraphes.</p>

      <div class="codebox">
        <textarea class="editor" data-key="c2-editor"><h1>Titre principal</h1>
<p>Voici un paragraphe d'introduction.</p>
<h2>Sous-titre</h2>
<p>Un autre paragraphe avec un <strong>mot important</strong> et un <em>mot en emphase</em>.</p></textarea>
        <div class="runbar">
          <button class="btn primary" data-action="run">Afficher</button>
          <button class="btn" data-action="reset">Réinitialiser</button>
        </div>
        <iframe class="sandbox" sandbox="allow-same-origin allow-scripts allow-forms"></iframe>
      </div>
      
      <details class="hint">
        <summary>Bonnes pratiques</summary>
        <ul class="liste-astuces">
          <li>Un seul <code>&lt;h1&gt;</code> logique par page, puis <code>h2 → h3</code>…</li>
          <li>Ne pas utiliser les titres pour "agrandir" le texte (le style = CSS)</li>
        </ul>
      </details>

      <div class="quiz" data-quiz-id="q-c2">
        <h3>Quiz – Titres & paragraphes</h3>
        <form>
          <fieldset class="question" aria-describedby="c2q1-exp">
            <legend>Combien de <code>&lt;h1&gt;</code> logiques par page ?</legend>
            <label><input type="radio" name="c2q1" data-correct="true"> 1</label>
            <label><input type="radio" name="c2q1"> Autant que nécessaire</label>
            <label><input type="radio" name="c2q1"> 0</label>
            <div id="c2q1-exp" class="explain">Le <code>h1</code> représente le sujet principal.</div>
          </fieldset>
          <div class="runbar">
            <button type="button" class="btn primary" data-quiz="check">Corriger</button>
            <span class="score" aria-live="polite"></span>
          </div>
        </form>
      </div>
    </section>

    <!-- CHAPITRE 3 -->
    <section id="c3" class="card" aria-labelledby="c3-title">
      <h2 id="c3-title">Chapitre 3 — Liens et images</h2>
      <p>Un lien : <code>&lt;a href="URL"&gt;Texte&lt;/a&gt;</code>. Une image : <code>&lt;img src="..." alt="..."&gt;</code> avec un texte alternatif descriptif.</p>

      <div class="codebox">
        <textarea class="editor" data-key="c3-editor"><p>Visiter <a href="https://www.example.com">mon site préféré</a>.</p>
<img src="https://picsum.photos/320/200" alt="Image d'exemple aléatoire"></textarea>
        <div class="runbar">
          <button class="btn primary" data-action="run">Afficher</button>
          <button class="btn" data-action="reset">Réinitialiser</button>
        </div>
        <iframe class="sandbox" sandbox="allow-same-origin allow-scripts allow-forms"></iframe>
      </div>
      
      <details class="hint">
        <summary>Remarques</summary>
        <ul class="liste-astuces">
          <li><code>target="_blank"</code> ouvre dans un nouvel onglet ; ajouter <code>rel="noopener"</code> pour la sécurité</li>
          <li>Un <code>alt</code> utile décrit la fonction de l'image</li>
        </ul>
      </details>

      <div class="quiz" data-quiz-id="q-c3">
        <h3>Quiz – Liens & images</h3>
        <form>
          <fieldset class="question" aria-describedby="c3q1-exp">
            <legend>Pourquoi l'attribut <code>alt</code> est-il important ?</legend>
            <label><input type="radio" name="c3q1" data-correct="true"> Accessibilité et secours si l'image ne charge pas</label>
            <label><input type="radio" name="c3q1"> Pour changer la taille</label>
            <label><input type="radio" name="c3q1"> Pour ouvrir un nouvel onglet</label>
            <div id="c3q1-exp" class="explain">Le texte alternatif aide les lecteurs d'écran et s'affiche en absence d'image.</div>
          </fieldset>
          <div class="runbar">
            <button type="button" class="btn primary" data-quiz="check">Corriger</button>
            <span class="score" aria-live="polite"></span>
          </div>
        </form>
      </div>
    </section>

    <!-- CHAPITRE 4 -->
    <section id="c4" class="card" aria-labelledby="c4-title">
      <h2 id="c4-title">Chapitre 4 — Listes et tableaux</h2>
      <p>Les listes organisent des éléments ; les tableaux structurent des données tabulaires.</p>

      <div class="codebox">
        <textarea class="editor" data-key="c4-editor"><h3>Compétences</h3>
<ul>
  <li>HTML</li>
  <li>CSS</li>
  <li>Organisation</li>
</ul>

<h3>Planning</h3>
<table border="1">
  <caption>Planning de la semaine</caption>
  <thead>
    <tr><th scope="col">Jour</th><th scope="col">Activité</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Lundi</th><td>HTML</td></tr>
    <tr><th scope="row">Mardi</th><td>Projet</td></tr>
  </tbody>
</table></textarea>
        <div class="runbar">
          <button class="btn primary" data-action="run">Afficher</button>
          <button class="btn" data-action="reset">Réinitialiser</button>
        </div>
        <iframe class="sandbox" sandbox="allow-same-origin allow-scripts allow-forms"></iframe>
      </div>
      
      <details class="hint">
        <summary>Bonnes pratiques</summary>
        <ul class="liste-astuces">
          <li>Utilisez <code>&lt;caption&gt;</code> pour décrire un tableau</li>
          <li>Ajoutez <code>scope="col|row"</code> sur les <code>&lt;th&gt;</code> pour l'accessibilité</li>
        </ul>
      </details>

      <div class="quiz" data-quiz-id="q-c4">
        <h3>Quiz – Listes & tableaux</h3>
        <form>
          <fieldset class="question" aria-describedby="c4q1-exp">
            <legend>Quel élément introduit un intitulé de tableau accessible ?</legend>
            <label><input type="radio" name="c4q1" data-correct="true"><code>&lt;caption&gt;</code></label>
            <label><input type="radio" name="c4q1"><code>&lt;title&gt;</code></label>
            <label><input type="radio" name="c4q1"><code>&lt;legend&gt;</code></label>
            <div id="c4q1-exp" class="explain"><code>&lt;caption&gt;</code> est le titre du tableau.</div>
          </fieldset>
          <div class="runbar">
            <button type="button" class="btn primary" data-quiz="check">Corriger</button>
            <span class="score" aria-live="polite"></span>
          </div>
        </form>
      </div>
    </section>

    <!-- CHAPITRE 5 -->
    <section id="c5" class="card" aria-labelledby="c5-title">
      <h2 id="c5-title">Chapitre 5 — HTML sémantique</h2>
      <p>Des balises significatives améliorent l'accessibilité et le SEO : <code>header</code>, <code>nav</code>, <code>main</code>, <code>section</code>, <code>article</code>, <code>aside</code>, <code>footer</code>.</p>

      <div class="astuce">
        <strong>💡 Avantage :</strong> Le HTML sémantique améliore le référencement et l'accessibilité pour les lecteurs d'écran.
      </div>

      <div class="codebox">
        <textarea class="editor" data-key="c5-editor"><header>
  <h1>Mon site</h1>
  <nav aria-label="Navigation principale">
    <a href="#accueil">Accueil</a>
    <a href="#apropos">À propos</a>
    <a href="#contact">Contact</a>
  </nav>
</header>
<main>
  <section aria-labelledby="s1"><h2 id="s1">Projets</h2>
    <article>
      <h3>Projet Recette</h3>
      <p>Une fiche claire avec ingrédients et étapes.</p>
    </article>
  </section>
</main>
<footer>
  <p>&copy; 2025 – Moi</p>
</footer></textarea>
        <div class="runbar">
          <button class="btn primary" data-action="run">Afficher</button>
          <button class="btn" data-action="reset">Réinitialiser</button>
        </div>
        <iframe class="sandbox" sandbox="allow-same-origin allow-scripts allow-forms"></iframe>
      </div>

      <div class="quiz" data-quiz-id="q-c5">
        <h3>Quiz – Sémantique</h3>
        <form>
          <fieldset class="question" aria-describedby="c5q1-exp">
            <legend>Quelle balise enveloppe le contenu principal ?</legend>
            <label><input type="radio" name="c5q1" data-correct="true"><code>&lt;main&gt;</code></label>
            <label><input type="radio" name="c5q1"><code>&lt;section&gt;</code></label>
            <label><input type="radio" name="c5q1"><code>&lt;footer&gt;</code></label>
            <div id="c5q1-exp" class="explain"><code>&lt;main&gt;</code> contient la partie principale (unique).</div>
          </fieldset>
          <div class="runbar">
            <button type="button" class="btn primary" data-quiz="check">Corriger</button>
            <span class="score" aria-live="polite"></span>
          </div>
        </form>
      </div>
    </section>

    <!-- CHAPITRE 6 -->
    <section id="c6" class="card" aria-labelledby="c6-title">
      <h2 id="c6-title">Chapitre 6 — Formulaires</h2>
      <p>Associez <code>&lt;label for&gt;</code> et <code>id</code>, profitez des validations intégrées (<code>type</code>, <code>required</code>, <code>pattern</code>, <code>min/max</code>).</p>

      <div class="codebox">
        <textarea class="editor" data-key="c6-editor"><form>
  <fieldset>
    <legend>Contact</legend>
    <label for="nom">Nom</label>
    <input id="nom" name="nom" type="text" required autocomplete="name">
    <label for="email">Email</label>
    <input id="email" name="email" type="email" required autocomplete="email">
    <label for="objet">Objet</label>
    <input id="objet" name="objet" type="text" required>
    <label for="message">Message</label>
    <textarea id="message" name="message" rows="4" required></textarea>
    <label><input type="checkbox" required> J'accepte la politique de confidentialité</label>
    <button type="submit">Envoyer</button>
  </fieldset>
</form></textarea>
        <div class="runbar">
          <button class="btn primary" data-action="run">Afficher</button>
          <button class="btn" data-action="reset">Réinitialiser</button>
        </div>
        <iframe class="sandbox" sandbox="allow-same-origin allow-scripts allow-forms"></iframe>
      </div>

      <div class="quiz" data-quiz-id="q-c6">
        <h3>Quiz – Formulaires</h3>
        <form>
          <fieldset class="question" aria-describedby="c6q1-exp">
            <legend>Quel attribut active la validation d'adresse email ?</legend>
            <label><input type="radio" name="c6q1" data-correct="true"><code>type="email"</code></label>
            <label><input type="radio" name="c6q1"><code>role="email"</code></label>
            <label><input type="radio" name="c6q1"><code>pattern="email"</code></label>
            <div id="c6q1-exp" class="explain">Le type <code>email</code> apporte un contrôle natif.</div>
          </fieldset>
          <div class="runbar">
            <button type="button" class="btn primary" data-quiz="check">Corriger</button>
            <span class="score" aria-live="polite"></span>
          </div>
        </form>
      </div>
    </section>

    <!-- CHAPITRE 7 -->
    <section id="c7" class="card" aria-labelledby="c7-title">
      <h2 id="c7-title">Chapitre 7 — Médias (image, audio, vidéo)</h2>
      <p>Utilisez <code>video</code>/<code>audio</code>, et ajoutez des sous-titres via <code>&lt;track&gt;</code> quand c'est possible.</p>

      <div class="codebox">
        <textarea class="editor" data-key="c7-editor"><figure>
  <img src="https://picsum.photos/320/180" alt="Une image avec légende">
  <figcaption>Une image avec légende.</figcaption>
</figure>
<video controls width="360">
  <source src="" type="video/mp4">
  Votre navigateur ne supporte pas la vidéo HTML5.
</video></textarea>
        <div class="runbar">
          <button class="btn primary" data-action="run">Afficher</button>
          <button class="btn" data-action="reset">Réinitialiser</button>
        </div>
        <iframe class="sandbox" sandbox="allow-same-origin allow-scripts allow-forms"></iframe>
      </div>

      <div class="quiz" data-quiz-id="q-c7">
        <h3>Quiz – Médias</h3>
        <form>
          <fieldset class="question" aria-describedby="c7q1-exp">
            <legend>Quel élément fournit des sous-titres pour une vidéo ?</legend>
            <label><input type="radio" name="c7q1" data-correct="true"><code>&lt;track&gt;</code></label>
            <label><input type="radio" name="c7q1"><code>&lt;source&gt;</code></label>
            <label><input type="radio" name="c7q1"><code>&lt;legend&gt;</code></label>
            <div id="c7q1-exp" class="explain"><code>&lt;track&gt;</code> permet d'ajouter des sous-titres (VTT).</div>
          </fieldset>
          <div class="runbar">
            <button type="button" class="btn primary" data-quiz="check">Corriger</button>
            <span class="score" aria-live="polite"></span>
          </div>
        </form>
      </div>
    </section>

    <!-- CHAPITRE 8 -->
    <section id="c8" class="card" aria-labelledby="c8-title">
      <h2 id="c8-title">Chapitre 8 — Accessibilité & SEO</h2>
      <ul class="liste-astuces">
        <li><strong>Accessibilité</strong> : images avec <code>alt</code>, titres hiérarchisés, labels reliés aux champs, liens explicites.</li>
        <li><strong>SEO</strong> : <code>&lt;title&gt;</code> unique par page, <code>&lt;meta name="description"&gt;</code>, structure sémantique.</li>
      </ul>

      <div class="attention">
        <strong>⚠️ Important :</strong> L'accessibilité n'est pas optionnelle ! Elle bénéficie à tous les utilisateurs.
      </div>

      <div class="codebox">
        <textarea class="editor" data-key="c8-editor"><!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <title>Portfolio – Exemple</title>
  <meta name="description" content="Portfolio d'exemple pour le SEO et l'accessibilité.">
</head>
<body>
  <h1>Portfolio d'Exemple</h1>
  <p>Bienvenue sur mon site.</p>
  <a href="about.html">En savoir plus sur moi (À propos)</a>
</body>
</html></textarea>
        <div class="runbar">
          <button class="btn primary" data-action="run">Afficher</button>
          <button class="btn" data-action="reset">Réinitialiser</button>
        </div>
        <iframe class="sandbox" sandbox="allow-same-origin allow-scripts allow-forms"></iframe>
      </div>

      <div class="quiz" data-quiz-id="q-c8">
        <h3>Quiz – Accessibilité & SEO</h3>
        <form>
          <fieldset class="question" aria-describedby="c8q1-exp">
            <legend>Quel élément influence l'onglet et le SEO ?</legend>
            <label><input type="radio" name="c8q1" data-correct="true"><code>&lt;title&gt;</code></label>
            <label><input type="radio" name="c8q1"><code>&lt;caption&gt;</code></label>
            <label><input type="radio" name="c8q1"><code>&lt;legend&gt;</code></label>
            <div id="c8q1-exp" class="explain"><code>&lt;title&gt;</code> est le titre de l'onglet et un signal SEO important.</div>
          </fieldset>
          <div class="runbar">
            <button type="button" class="btn primary" data-quiz="check">Corriger</button>
            <span class="score" aria-live="polite"></span>
          </div>
        </form>
      </div>
    </section>

    <!-- CHAPITRE 9 -->
    <section id="c9" class="card" aria-labelledby="c9-title">
      <h2 id="c9-title">Chapitre 9 — Bonnes pratiques</h2>
      <ul class="liste-astuces">
        <li>Code lisible et indenté, commentaires utiles.</li>
        <li>Noms de fichiers en minuscules, sans espace (<code>profil-2025.jpg</code>).</li>
        <li>Chemins stables (<code>./assets/images/...</code>), liens descriptifs.</li>
        <li>Validez via le validateur W3C (corrigez progressivement).</li>
      </ul>

      <div class="astuce">
        <strong>💡 Conseil :</strong> Utilisez des outils comme le validateur W3C pour vérifier votre code HTML.
      </div>

      <div class="quiz" data-quiz-id="q-c9">
        <h3>Quiz – Bonnes pratiques</h3>
        <form>
          <fieldset class="question" aria-describedby="c9q1-exp">
            <legend>Quel nom de fichier est recommandé ?</legend>
            <label><input type="radio" name="c9q1" data-correct="true"><code>mon-site-index.html</code></label>
            <label><input type="radio" name="c9q1"><code>Mon Site Index.HTML</code></label>
            <label><input type="radio" name="c9q1"><code>index final (copie).html</code></label>
            <div id="c9q1-exp" class="explain">Préférez les minuscules, des tirets, pas d'espaces.</div>
          </fieldset>
          <div class="runbar">
            <button type="button" class="btn primary" data-quiz="check">Corriger</button>
            <span class="score" aria-live="polite"></span>
          </div>
        </form>
      </div>
    </section>

    <!-- CHAPITRE 10 -->
    <section id="c10" class="card" aria-labelledby="c10-title">
      <h2 id="c10-title">Chapitre 10 — Publier son site</h2>
      <ol class="liste-astuces">
        <li>Créez un dépôt (ex. GitHub), ajoutez vos fichiers HTML/CSS/JS.</li>
        <li>Activez un hébergement statique (ex. GitHub Pages, Netlify).</li>
        <li>Testez : liens, titres, descriptions, images <code>alt</code>, formulaires valides.</li>
      </ol>

      <details class="hint">
        <summary>Conseils de déploiement</summary>
        <ul class="liste-astuces">
          <li>Arborescence claire (<code>assets/images</code>, <code>assets/css</code>...)</li>
          <li>Vérifiez la version mobile (métabalise viewport, contenus fluides)</li>
        </ul>
      </details>
    </section>

    <!-- EXOS -->
    <section id="exos" class="card" aria-labelledby="exos-title">
      <h2 id="exos-title">Exercices pratiques</h2>
      <ol class="liste-astuces">
        <li>Page <strong>Accueil</strong> : titre, paragraphe et image avec <code>alt</code>.</li>
        <li>Page <strong>Contact</strong> : formulaire (nom, email, objet, message, consentement).</li>
        <li>Page <strong>À propos</strong> : liste de 5 compétences (ul) et 3 objectifs (ol).</li>
        <li>Reliez les pages par une navigation (<code>nav</code>).</li>
      </ol>

      <div class="codebox">
        <textarea class="editor" data-key="exo-editor"><!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <title>Accueil – Portfolio</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Accueil du portfolio">
</head>
<body>
<header>
  <h1>Mon Portfolio</h1>
  <nav>
    <a href="#accueil">Accueil</a>
    <a href="#apropos">À propos</a>
    <a href="#contact">Contact</a>
  </nav>
</header>
<main>
  <section>
    <h2>Bienvenue</h2>
    <p>Je découvre le HTML !</p>
    <img src="https://picsum.photos/400/240" alt="Image d'accueil du portfolio">
  </section>
</main>
<footer>
  <p>&copy; 2025 – Moi</p>
</footer>
</body>
</html></textarea>
        <div class="runbar">
          <button class="btn primary" data-action="run">Afficher</button>
          <button class="btn" data-action="reset">Réinitialiser</button>
        </div>
        <iframe class="sandbox" sandbox="allow-same-origin allow-scripts allow-forms"></iframe>
      </div>
    </section>

    <!-- PROJET FINAL -->
    <section id="projet" class="card" aria-labelledby="projet-title">
      <h2 id="projet-title">Mini-projet final — Mini-site Portfolio</h2>
      <p>Créez un mini-site (3–4 pages) : Accueil, À propos, Projets, Contact.</p>
      <ul class="liste-astuces">
        <li><strong>En-tête commun :</strong> <code>header</code> avec <code>nav</code>.</li>
        <li><strong>Structure :</strong> <code>main</code> + sections sémantiques.</li>
        <li><strong>Accessibilité :</strong> titres cohérents, <code>alt</code>, labels des formulaires.</li>
        <li><strong>SEO :</strong> <code>&lt;title&gt;</code> & <code>meta description</code> par page.</li>
      </ul>

      <details class="hint">
        <summary>Checklist de fin</summary>
        <ul class="liste-astuces">
          <li>Validation HTML (0 erreur bloquante)</li>
          <li>Navigation clavier (Tab) fluide</li>
          <li>Images pertinentes et décrites</li>
          <li>Liens descriptifs (éviter "clique ici")</li>
        </ul>
      </details>
    </section>

    <p class="footer">Bonne pratique ! Ajoutez votre propre style (CSS) et continuez avec JavaScript pour les interactions avancées.</p>
  </main>
</div>
`;

function $all<T extends Element>(sel: string, ctx: ParentNode = document): T[] {
  return Array.from(ctx.querySelectorAll<T>(sel));
}

const STORAGE_EDITORS = 'html-course-editors';
const STORAGE_SCORES = 'html-course-scores';
let editorsCache: EditorCache = {};
let scoresCache: ScoresCache = {};

function injectStyle(css: string) {
  const style = document.createElement('style');
  style.setAttribute('data-html-course', 'style');
  style.textContent = css;
  document.head.appendChild(style);
}

function injectHtml(container: HTMLElement) {
  container.innerHTML = HTML;
}

function initCaches() {
  try {
    editorsCache = JSON.parse(localStorage.getItem(STORAGE_EDITORS) || '{}');
  } catch { editorsCache = {}; }
  try {
    scoresCache = JSON.parse(localStorage.getItem(STORAGE_SCORES) || '{}');
  } catch { scoresCache = {}; }
}

function saveEditors() {
  localStorage.setItem(STORAGE_EDITORS, JSON.stringify(editorsCache));
}
function saveScores() {
  localStorage.setItem(STORAGE_SCORES, JSON.stringify(scoresCache));
}

/* Code editors */
function initCodebox(box: HTMLElement) {
  const ta = box.querySelector<HTMLTextAreaElement>('textarea.editor');
  const iframe = box.querySelector<HTMLIFrameElement>('iframe.sandbox');
  const btnRun = box.querySelector<HTMLButtonElement>('[data-action="run"]');
  const btnReset = box.querySelector<HTMLButtonElement>('[data-action="reset"]');
  if (!ta || !iframe) return;

  const key = ta.dataset['key'] || '';
  // stocker l'original la première fois
  if (!ta.dataset['original']) ta.dataset['original'] = ta.value.trim();

  // Charger depuis localStorage si présent
  if (key && Object.prototype.hasOwnProperty.call(editorsCache, key)) {
    ta.value = editorsCache[key];
  }

  // Premier rendu
  iframe.srcdoc = ta.value;

  const run = () => {
    iframe.srcdoc = ta.value;
    if (key) {
      editorsCache[key] = ta.value;
      saveEditors();
    }
  };
  const reset = () => {
    const original = ta.dataset['original'] ?? '';
    if (confirm('Réinitialiser cet éditeur à son contenu d'origine ?')) {
      ta.value = original;
      iframe.srcdoc = original;
      if (key) {
        editorsCache[key] = original;
        saveEditors();
      }
    }
  };

  btnRun?.addEventListener('click', run);
  btnReset?.addEventListener('click', reset);
  ta.addEventListener('keydown', (e: KeyboardEvent) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      run();
    }
  });
}

function initAllCodeboxes(root: ParentNode) {
  $all<HTMLElement>('.codebox', root).forEach(initCodebox);
}

/* Quiz */
function checkQuiz(quiz: HTMLElement) {
  const questions = $all<HTMLElement>('.question', quiz);
  questions.forEach(q => {
    const inputs = $all<HTMLInputElement>('input', q);
    const hasCheckbox = inputs.some(i => i.type === 'checkbox');
    let ok = true;

    if (hasCheckbox) {
      // cas multi : toutes les cases correctes cochées et seulement elles
      inputs.forEach(i => {
        const should = i.hasAttribute('data-correct');
        const is = i.checked;
        if (should !== is) ok = false;
      });
    } else {
      const chosen = inputs.find(i => i.checked);
      ok = !!(chosen && chosen.hasAttribute('data-correct'));
    }

    q.classList.toggle('correct', ok);
    q.classList.toggle('wrong', !ok);
    let fb = q.querySelector<HTMLDivElement>('.feedback');
    if (!fb) {
      fb = document.createElement('div');
      fb.className = 'feedback';
      q.appendChild(fb);
    }
    fb.innerHTML = ok ? `<span class="ok">✅ Correct</span>` : `<span class="ko">❌ Incorrect</span>`;
  });

  const correctCount = $all<HTMLElement>('.question.correct', quiz).length;
  const total = questions.length;
  const pct = total ? Math.round((correctCount * 100) / total) : 0;
  const scoreEl = quiz.querySelector<HTMLElement>('.score');
  if (scoreEl) scoreEl.textContent = `Score : ${correctCount}/${total} (${pct}%)`;

  const id = quiz.dataset['quizId'] || `quiz-${Math.random().toString(36).slice(2)}`;
  scoresCache[id] = { correct: correctCount, total, ts: Date.now() };
  saveScores();
}

function initAllQuizzes(root: ParentNode) {
  $all<HTMLElement>('.quiz', root).forEach(q => {
    q.querySelector<HTMLButtonElement>('[data-quiz="check"]')?.addEventListener('click', () => checkQuiz(q));
  });
}

/* TOC Scrollspy */
function initScrollspy() {
  const tocLinks = $all<HTMLAnchorElement>('.toc a');
  const sections = $all<HTMLElement>('#content > section');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = '#' + entry.target.id;
        tocLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === id));
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px', threshold: [0, 1] });
  sections.forEach(s => obs.observe(s));
}

/* Header actions */
function initHeaderActions(root: ParentNode) {
  const expandBtn = document.getElementById('expand-all');
  expandBtn?.addEventListener('click', () => {
    $all<HTMLDetailsElement>('details.hint', root).forEach(d => (d.open = true));
  });

  const resetBtn = document.getElementById('reset-progress');
  resetBtn?.addEventListener('click', () => {
    if (confirm('Réinitialiser vos brouillons et scores ?')) {
      localStorage.removeItem(STORAGE_EDITORS);
      localStorage.removeItem(STORAGE_SCORES);
      editorsCache = {};
      scoresCache = {};
      // Réinitialiser les éditeurs
      $all<HTMLElement>('.codebox', root).forEach(box => {
        const ta = box.querySelector<HTMLTextAreaElement>('textarea.editor');
        const iframe = box.querySelector<HTMLIFrameElement>('iframe.sandbox');
        if (ta && iframe) {
          const original = ta.dataset['original'] ?? '';
          ta.value = original;
          iframe.srcdoc = original;
        }
      });
      // Réinitialiser les quiz
      $all<HTMLElement>('.quiz', root).forEach(q => {
        q.querySelectorAll<HTMLInputElement>('input').forEach(i => (i.checked = false));
        q.querySelectorAll<HTMLElement>('.question').forEach(el => {
          el.classList.remove('correct', 'wrong');
        });
        const score = q.querySelector<HTMLElement>('.score');
        if (score) score.textContent = '';
      });
      alert('Progression réinitialisée.');
    }
  });
}

/* Public API */
export function renderHtmlCourse(container?: HTMLElement) {
  const target = container ?? document.body;
  // Inject style once
  if (!document.querySelector('style[data-html-course="style"]')) {
    injectStyle(CSS);
  }
  // Créer un wrapper si on injecte dans le body
  const wrapper = document.createElement('div');
  wrapper.className = 'html-course-wrapper';
  target.appendChild(wrapper);

  // Inject HTML
  injectHtml(wrapper);

  // Init caches
  initCaches();
  // Init features
  initAllCodeboxes(wrapper);
  initAllQuizzes(wrapper);
  initScrollspy();
  initHeaderActions(wrapper);

  // Accessibilité : live regions
  $all<HTMLElement>('.explain', wrapper).forEach(ex => ex.setAttribute('aria-live', 'polite'));
}

/* Auto-run si importé directement dans une page */
if (typeof window !== 'undefined') {
  const run = () => renderHtmlCourse();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run, { once: true });
  } else {
    run();
  }
}