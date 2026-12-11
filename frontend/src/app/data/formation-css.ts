/* formation-css.ts
 * Formation CSS Interactive – Débutant → Intermédiaire
 * Autonome (style + HTML + comportements), sans dépendance externe.
 */

type EditorCache = Record<string, string>;
type ScoreRecord = { correct: number; total: number; ts: number };
type ScoresCache = Record<string, ScoreRecord>;

/* ---------- Thème & UI commun ---------- */
const CSS_SKIN = `
:root{
  --bg:#0f172a; --panel:#111827; --muted:#1f2937; --text:#e5e7eb;
  --accent:#22c55e; --accent-2:#60a5fa; --danger:#ef4444; --warn:#f59e0b;
  --code-bg:#0b1020; --border:#334155; --shadow:0 8px 30px rgba(0,0,0,.25);
  --radius:12px; --radius-sm:8px;
}
*{box-sizing:border-box}
html,body{margin:0;padding:0;background:var(--bg);color:var(--text);
  font:16px/1.55 system-ui,-apple-system,Segoe UI,Roboto,Ubuntu,"Helvetica Neue",Arial,sans-serif}
a{color:var(--accent-2);text-decoration:none}
a:hover{text-decoration:underline}
code,kbd,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,Monaco,monospace}

/* Header */
header.top{position:sticky;top:0;z-index:30;background:linear-gradient(180deg,#0b1228 0%,#0f172a 100%);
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
section.card h2{margin:0 0 8px}
section.card h3{margin:18px 0 8px}
p.lead{opacity:.9}

/* Code editors */
.codebox{background:var(--code-bg);border:1px solid #122347;border-radius:var(--radius-sm);padding:12px;margin:10px 0}
.code-header{display:flex;align-items:center;gap:8px;margin:0 0 8px}
.code-header .hint{font-size:12px;opacity:.8}
.editor{width:100%;min-height:140px;background:#050a16;color:#cbd5e1;border:1px solid #13213f;border-radius:10px;padding:10px;resize:vertical}
.runbar{display:flex;gap:10px;margin-top:10px;flex-wrap:wrap}
iframe.sandbox{width:100%;height:240px;border:1px solid #203255;background:white;border-radius:10px;margin-top:10px}

/* Tips / Quiz */
details.hint{background:#0b1228;border:1px dashed #1e2f56;border-radius:10px;padding:10px;margin:10px 0}
.quiz{margin-top:12px;padding:12px;border:1px solid var(--border);border-radius:10px;background:#0b1228}
.question{margin:12px 0;padding:10px;border:1px dashed #213457;border-radius:10px}
.question legend{font-weight:600;margin-bottom:6px}
.question label{display:block;padding:6px 8px;border-radius:8px;cursor:pointer}
.question input{margin-right:8px}
.question.correct{border-color:#194d32;background:rgba(34,197,94,.06)}
.question.wrong{border-color:#5a1f24;background:rgba(239,68,68,.06)}
.feedback{margin-top:6px;font-size:14px}
.feedback .ok{color:var(--accent)}
.feedback .ko{color:var(--danger)}
.quiz .score{margin-top:8px;font-weight:700}

.footer{margin:30px 0 60px;color:#cbd5e1;opacity:.8;text-align:center}
.k{background:#111827;border:1px solid var(--border);padding:2px 6px;border-radius:6px;font-size:.9em}
.badge{display:inline-block;background:#10233f;border:1px solid #1d3b6b;color:#cfe0ff;padding:2px 8px;border-radius:999px;font-size:12px}

@media (max-width:980px){ .layout{grid-template-columns:1fr} nav.toc{position:static;height:auto} }
`;

/* ---------- Contenu formation CSS ---------- */
const HTML_COURSE = `
<header class="top" role="banner">
  <div class="bar">
    <div class="brand">Formation CSS <small>Interactive – Débutant → Intermédiaire</small></div>
    <div class="actions" role="group" aria-label="Actions générales">
      <button class="btn warn" id="reset-progress" title="Effacer vos scores et brouillons">Réinitialiser</button>
      <button class="btn primary" id="expand-all" title="Déployer les astuces et corrigés">Tout déployer</button>
    </div>
  </div>
</header>

<div class="layout">
  <nav class="toc" aria-label="Table des matières">
    <h2>Sommaire</h2>
    #introIntroduction</a>
    <div class="group">
      #c11. Sélecteurs & spécificité</a>
      #c22. Couleurs & unités</a>
      #c33. Box model</a>
      #c44. Flexbox</a>
      #c55. Grid</a>
      #c66. Typo & responsive</a>
      #c77. Variables CSS</a>
      #c88. Transitions & animations</a>
      #c99. Bonnes pratiques</a>
    </div>
    <div class="group">
      #exosExercices</a>
      #projetMini‑projet</a>
    </div>
  </nav>

  <main id="content">
    <section id="intro" class="card">
      <h2>Introduction à CSS</h2>
      <p class="lead">CSS (Cascading Style Sheets) sert à <strong>présenter</strong> et <strong>mettre en forme</strong> le HTML : couleurs, tailles, positions, animations…</p>
      <div class="codebox">
        <div class="code-header">
          <span class="badge">Exemple</span>
          <span class="hint">Ctrl+Entrée pour exécuter</span>
        </div>
<textarea class="editor" data-key="css-intro" data-runner="css">
/* Change la couleur et l'alignement */
body{ font-family: system-ui; margin: 24px; }
h1{ color:#22c55e; text-align:center; }
.button{ background:#60a5fa; color:#0b1020; padding:10px 16px; border-radius:10px; border:none; }
.button:hover{ filter:brightness(1.1); }
</textarea>
        <div class="runbar">
          runAfficher</button>
          <button class="btn" dataon>
        </div>
        <iframe class="sandbox" title="aperçu CSS" sandbox="allow-scripts allow-same-origin"></iframe>
      </div>

      <div class="quiz" data-quiz-id="q-css-intro">
        <h3>Quiz – Bases</h3>
        <form>
          <fieldset class="question">
            <legend>Où s’applique la cascade “Cascading” de CSS ?</legend>
            <label><input type="radio" name="qi1" data-correct="true"> Sur le calcul final du style via héritage, spécificité et ordre</label>
            <label><input type="radio" name="qi1"> Seulement dans les animations</label>
            <label><input type="radio" name="qi1"> Uniquement au survol</label>
          </fieldset>
          <div class="runbar"><button class="btn" type="button" data-quiz="check">Corriger</button><span class="score"></span></div>
        </form>
      </div>
    </section>

    <section id="c1" class="card">
      <h2>1 — Sélecteurs & spécificité</h2>
      <p>Sélecteurs courants : élément (<code>p</code>), classe (<code>.btn</code>), id (<code>#main</code>), combinés (<code>nav a</code>), attributs (<code>input[type="email"]</code>), pseudo‑classes (<code>a:hover</code>), pseudo‑éléments (<code>p::first-line</code>).</p>
      <details class="hint"><summary>Spécificité</summary>
        <p>Ordre : <code>!important</code> &gt; inline &gt; id &gt; classes/attributs/pseudo‑classes &gt; éléments/pseudo‑éléments (à prioriser : classes).</p>
      </details>
      <div class="codebox">
<textarea class="editor" data-key="css-selectors" data-runner="css">
/* Teste les sélecteurs et l'effet de la spécificité */
#title{ color:#60a5fa; }
.title{ color:#22c55e; }
/* La règle id gagne (spécificité plus forte) */
.card{ border:2px solid #334155; padding:12px; border-radius:10px; }
.card p::first-line{ font-weight:700; }
a:hover{ text-decoration:underline; }
</textarea>
        <div class="runbar">runAfficher</button>resetRéinitialiser</button></div>
        <iframe class="sandbox" sandbox="allow-scripts allow-same-origin"></iframe>
      </div>
    </section>

    <section id="c2" class="card">
      <h2>2 — Couleurs & unités</h2>
      <p>Couleurs : <code>#hex</code>, <code>rgb()</code>, <code>hsl()</code> (recommandé). Unités : <code>px</code>, <code>em</code>, <code>rem</code>, <code>%</code>, <code>vh</code>/<code>vw</code>, <code>ch</code>.</p>
      <div class="codebox">
<textarea class="editor" data-key="css-colors" data-runner="css">
:root{ --accent: hsl(145 70% 50%); }
h2{ color: var(--accent); }
.box{ width: min(90vw, 420px); height: 120px; background: linear-gradient(90deg, hsl(200 100% 60%), hsl(280 80% 60%)); border-radius: 14px; }
p{ font-size: clamp(14px, 2.5vw, 20px); }
</textarea>
        <div class="runbar">runAfficher</button><button class="btn" data-action="
        <iframe class="sandbox" sandbox="allow-scripts allow-same-origin"></iframe>
      </div>
    </section>

    <section id="c3" class="card">
      <h2>3 — Box model</h2>
      <p>Comprend <strong>content</strong>, <strong>padding</strong>, <strong>border</strong>, <strong>margin</strong>. Utilisez <code>box-sizing: border-box</code> pour simplifier.</p>
      <div class="codebox">
<textarea class="editor" data-key="css-box" data-runner="css">
*{ box-sizing: border-box; }
.card{ width: 300px; padding: 16px; border: 4px solid #60a5fa; margin: 12px auto; background:#0b1228; border-radius: 12px; }
.card p{ margin: 0; }
</textarea>
        <div class="runbar"><button class="btnn><button class="btn" data-action="reset    <iframe class="sandbox" sandbox="allow-scripts allow-same-origin"></iframe>
      </div>
    </section>

    <section id="c4" class="card">
      <h2>4 — Flexbox</h2>
      <p>Disposition 1D : axe principal/croisé, propriétés clés : <code>display:flex</code>, <code>gap</code>, <code>justify-content</code>, <code>align-items</code>, <code>flex</code>.</p>
      <div class="codebox">
<textarea class="editor" data-key="css-flex" data-runner="css">
.container{ display:flex; gap:12px; justify-content:center; align-items:center; padding:12px; }
.item{ background:#1f2937; color:#e5e7eb; padding:10px 16px; border-radius:10px; }
.item.big{ flex:1; }
</textarea>
        <div class="runbar"><unAfficher</button><button class="btn" data-action="reset    <iframe class="sandbox" sandbox="allow-scripts allow-same-origin"></iframe>
      </div>
    </section>

    <section id="c5" class="card">
      <h2>5 — Grid</h2>
      <p>Disposition 2D puissante : <code>display:grid</code>, <code>grid-template-columns</code>, <code>gap</code>, <code>grid-area</code>.</p>
      <div class="codebox">
<textarea class="editor" data-key="css-grid" data-runner="css">
.grid{ display:grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap:12px; }
.cell{ background:#1f2937; padding:14px; border-radius:10px; color:#e5e7eb; }
</textarea>
        <div class="runbar"><button class="btn" data-action="runer</button></div>
        <iframe class="sandbox" sandbox="allow-scripts allow-same-origin"></iframe>
      </div>
    </section>

    <section id="c6" class="card">
      <h2>6 — Typo & responsive</h2>
      <p>Utilisez des échelles fluides (<code>clamp()</code>), et des media queries simples.</p>
      <div class="codebox">
<textarea class="editor" data-key="css-responsive" data-runner="css">
:root{ --fs: clamp(16px, 2vw, 20px);}
body{ font-size: var(--fs); line-height:1.6; }
.card{ padding:16px; }
@media (min-width: 640px){
  .card{ display:flex; gap:16px; }
}
</textarea>
        <div class="runbar"><button class="btn" data-action="runer</button></div>
        <iframe class="sandbox" sandbox="allow-scripts allow-same-origin"></iframe>
      </div>
    </section>

    <section id="c7" class="card">
      <h2>7 — Variables CSS (Custom Properties)</h2>
      <p>Centralisez vos couleurs, tailles, ombres dans <code>:root</code>.</p>
      <div class="codebox">
<textarea class="editor" data-key="css-vars" data-runner="css">
:root{ --brand: hsl(210 90% 60%); --radius: 12px; }
.button{ background: var(--brand); border-radius: var(--radius); color:#0b1020; padding:10px 16px; border:none; }
.button.alt{ --brand: hsl(140 70% 45%); }
</textarea>
        <div class="runbar"><button class="btn" data-action="runer</button></div>
        <iframe class="sandbox" sandbox="allow-scripts allow-same-origin"></iframe>
      </div>
    </section>

    <section id="c8" class="card">
      <h2>8 — Transitions & animations</h2>
      <div class="codebox">
<textarea class="editor" data-key="css-anim" data-runner="css">
.box{ width:120px; height:120px; background:#60a5fa; border-radius:16px; transition: transform .3s ease, filter .3s ease; }
.box:hover{ transform: translateY(-6px) scale(1.05); filter:brightness(1.1); }
@keyframes pulse{ 0%,100%{ transform:scale(1); } 50%{ transform:scale(1.08); } }
.pulse{ animation: pulse 1.6s infinite; }
</textarea>
        <div class="runbar">runAfficher</button>resetRéinitialiser</button></div>
        <iframe class="sandbox" sandbox="allow-scripts allow-same-origin"></iframe>
      </div>
    </section>

    <section id="c9" class="card">
      <h2>9 — Bonnes pratiques</h2>
      <ul>
        <li>Préférez classes (non ids) pour le style ; nommez en BEM ou utilitaire.</li>
        <li>Évitez <code>!important</code> (sauf exceptions locales).</li>
        <li>Utilisez variables, tokens, et un reset/normalize léger.</li>
      </ul>
      <div class="quiz" data-quiz-id="q-css-best">
        <h3>Quiz – Bonnes pratiques</h3>
        <form>
          <fieldset class="question">
            <legend>Que faut‑il préférer pour cibler en CSS à grande échelle ?</legend>
            <label><input type="radio" name="q1" data-correct="true"> Des classes dédiées</label>
            <label><input type="radio" name="q1"> Des ids pour chaque élément</label>
            <label><input type="radio" name="q1"> Des sélecteurs universels *</label>
          </fieldset>
          <div class="runbar"><button class="btn" type="button" data-quiz="check">Corriger</button><span class="score"></span></div>
        </form>
      </div>
    </section>

    <section id="exos" class="card">
      <h2>Exercices</h2>
      <ol>
        <li>Créer une carte produit responsive avec image, titre, prix, bouton.</li>
        <li>Mettre en page une grille 2D (3 colonnes → 1 colonne sur mobile).</li>
        <li>Créer un header sticky avec nav + état actif.</li>
      </ol>
    </section>

    <section id="projet" class="card">
      <h2>Mini‑projet : Landing page</h2>
      <ul>
        <li>Hero (titre, bouton), section features (grid), témoignages, footer.</li>
        <li>Palette + variables, typographie fluide, responsive, hover states.</li>
      </ul>
    </section>

    <p class="footer">Ajoute ton propre design system et continue avec des frameworks si besoin (sans oublier les bases).</p>
  </main>
</div>
`;

/* ---------- Utilitaires communs ---------- */
function $all<T extends Element>(sel: string, ctx: ParentNode = document): T[] {
  return Array.from(ctx.querySelectorAll<T>(sel));
}
const STORAGE_EDITORS = 'css-course-editors';
const STORAGE_SCORES = 'css-course-scores';
let editorsCache: EditorCache = {};
let scoresCache: ScoresCache = {};

function injectStyle(css: string){ const s=document.createElement('style'); s.textContent=css; s.setAttribute('data-css-course','style'); document.head.appendChild(s); }
function injectHtml(container: HTMLElement){ container.innerHTML = HTML_COURSE; }
function initCaches(){
  try{ editorsCache = JSON.parse(localStorage.getItem(STORAGE_EDITORS)||'{}'); }catch{ editorsCache = {}; }
  try{ scoresCache  = JSON.parse(localStorage.getItem(STORAGE_SCORES)||'{}'); }catch{ scoresCache  = {}; }
}
function saveEditors(){ localStorage.setItem(STORAGE_EDITORS, JSON.stringify(editorsCache)); }
function saveScores(){ localStorage.setItem(STORAGE_SCORES, JSON.stringify(scoresCache)); }

/* Runner CSS → wrap dans un document de prévisualisation */
function runCssInIframe(cssCode: string, iframe: HTMLIFrameElement){
  const demo = `
<!doctype html><html lang="fr"><meta charset="utf-8">
<head><meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  body{font-family:system-ui;margin:18px;background:#0b1228;color:#e5e7eb}
  .demo{display:grid;gap:12px;grid-template-columns:1fr;max-width:860px;margin:auto}
  .row{display:flex;gap:12px;flex-wrap:wrap}
  .button{background:#60a5fa;color:#0b1020;padding:10px 16px;border:none;border-radius:10px;font-weight:700}
  input{padding:8px 10px;border-radius:8px;border:1px solid #334155;background:#111827;color:#e5e7eb}
  /* --- User CSS below --- */
${cssCode}
</style>
</head>
<body>
  <h1 id="title" class="title">Aperçu CSS</h1>
  <div class="demo">
    <div class="card"><p>Une carte avec texte. Modifie la <em>classe</em> .card ou le sélecteur <code>#title</code>.</p></div>
    <div class="row">
      <button class="button">Bouton</button>
      <input placeholder="Champ de saisie" />
    </div>
    <div class="box pulse"></div>
    <div class="container">
      <div class="item">Item 1</div>
      <div class="item big">Item 2</div>
      <div class="item">Item 3</div>
    </div>
    <div class="grid">
      <div class="cell">A</div><div class="cell">B</div><div class="cell">C</div>
    </div>
  </div>
</body></html>`;
  iframe.srcdoc = demo;
}

/* Éditeurs */
function initCodebox(box: HTMLElement){
  const ta   = box.querySelector<HTMLTextAreaElement>('textarea.editor');
  const ifr  = box.querySelector<HTMLIFrameElement>('iframe.sandbox');
  const run  = box.querySelector<HTMLButtonElement>('[data-action="run"]');
  const reset= box.querySelector<HTMLButtonElement>('[data-action="reset"]');
  if(!ta || !ifr) return;

  const key = ta.dataset['key'] || '';
  if(!ta.dataset['original']) ta.dataset['original'] = ta.value.trim();
  if(key && Object.prototype.hasOwnProperty.call(editorsCache, key)){ ta.value = editorsCache[key]; }
  runCssInIframe(ta.value, ifr);

  const doRun = ()=>{ runCssInIframe(ta.value, ifr); if(key){ editorsCache[key]=ta.value; saveEditors(); } };
  const doReset = ()=>{
    const original = ta.dataset['original'] ?? '';
    if(confirm('Réinitialiser cet éditeur ?')){ ta.value = original; runCssInIframe(original, ifr); if(key){ editorsCache[key]=original; saveEditors(); } }
  };
  run?.addEventListener('click', doRun);
  reset?.addEventListener('click', doReset);
  ta.addEventListener('keydown', (e:KeyboardEvent)=>{ if((e.ctrlKey||e.metaKey) && e.key==='Enter'){ e.preventDefault(); doRun(); }});
}

/* Quiz */
function checkQuiz(quiz: HTMLElement){
  const qs = $all<HTMLElement>('.question', quiz);
  qs.forEach(q=>{
    const inputs = $all<HTMLInputElement>('input', q);
    const hasCb  = inputs.some(i=>i.type==='checkbox');
    let ok = true;
    if(hasCb){
      inputs.forEach(i=>{ const should=i.hasAttribute('data-correct'); if(should!==i.checked) ok=false; });
    }else{
      const chosen = inputs.find(i=>i.checked);
      ok = !!(chosen && chosen.hasAttribute('data-correct'));
    }
    q.classList.toggle('correct', ok);
    q.classList.toggle('wrong', !ok);
    let fb = q.querySelector<HTMLDivElement>('.feedback');
    if(!fb){ fb=document.createElement('div'); fb.className='feedback'; q.appendChild(fb); }
    fb.innerHTML = ok ? `<span class="ok">✅ Correct</span>` : `<span class="ko">❌ Incorrect</span>`;
  });
  const correct = $all('.question.correct', quiz).length;
  const total = qs.length;
  const pct = total?Math.round(correct*100/total):0;
  const score = quiz.querySelector<HTMLElement>('.score'); if(score) score.textContent = `Score : ${correct}/${total} (${pct}%)`;
  const id = quiz.dataset['quizId'] || `quiz-${Math.random().toString(36).slice(2)}`;
  scoresCache[id] = { correct, total, ts: Date.now() }; saveScores();
}

function initAll(root: ParentNode){
  $all<HTMLElement>('.codebox', root).forEach(initCodebox);
  $all<HTMLElement>('.quiz', root).forEach(q=>{
    q.querySelector<HTMLButtonElement>('[data-quiz="check"]')?.addEventListener('click', ()=>checkQuiz(q));
  });
  // Scrollspy
  const tocLinks = $all<HTMLAnchorElement>('.toc a');
  const sections = $all<HTMLElement>('#content > section');
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ const id='#'+e.target.id; tocLinks.forEach(a=>a.classList.toggle('active', a.getAttribute('href')===id)); }});
  },{rootMargin:'-40% 0px -55% 0px', threshold:[0,1]});
  sections.forEach(s=>obs.observe(s));

  // Header actions
  document.getElementById('expand-all')?.addEventListener('click', ()=>{ $all<HTMLDetailsElement>('details.hint', root).forEach(d=>d.open=true); });
  document.getElementById('reset-progress')?.addEventListener('click', ()=>{
    if(confirm('Réinitialiser vos brouillons et scores ?')){
      localStorage.removeItem(STORAGE_EDITORS); localStorage.removeItem(STORAGE_SCORES);
      editorsCache={}; scoresCache={};
      $all<HTMLElement>('.codebox', root).forEach(b=>{
        const ta=b.querySelector<HTMLTextAreaElement>('textarea.editor'); const ifr=b.querySelector<HTMLIFrameElement>('iframe.sandbox');
        if(ta && ifr){ const orig=ta.dataset['original'] ?? ''; ta.value=orig; runCssInIframe(orig, ifr); }
      });
      $all<HTMLElement>('.quiz', root).forEach(q=>{
        q.querySelectorAll<HTMLInputElement>('input').forEach(i=>i.checked=false);
        q.querySelectorAll<HTMLElement>('.question').forEach(el=>el.classList.remove('correct','wrong'));
        const s=q.querySelector<HTMLElement>('.score'); if(s) s.textContent='';
      });
      alert('Progression réinitialisée.');
    }
  });
}

/* API publique */
export function renderCssCourse(container?: HTMLElement){
  if(!document.querySelector('style[data-css-course="style"]')) injectStyle(CSS_SKIN);
  const target = container ?? document.body;
  const wrapper = document.createElement('div');
  wrapper.className = 'css-course-wrapper';
  target.appendChild(wrapper);
  injectHtml(wrapper);
  initCaches();
  initAll(wrapper);
}

/* Auto-run */
if(typeof window!=='undefined'){
  const run = ()=>renderCssCourse();
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', run, {once:true}); else run();
}