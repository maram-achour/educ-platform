/* formation-js.ts
 * Formation JavaScript Interactive – Débutant → Intermédiaire
 * Autonome (style + HTML + comportements), sans dépendance externe.
 */

type EditorCache = Record<string, string>;
type ScoreRecord = { correct: number; total: number; ts: number };
type ScoresCache = Record<string, ScoreRecord>;

const CSS_SKIN = `
/* même thème que CSS course */
:root{ --bg:#0f172a; --panel:#111827; --muted:#1f2937; --text:#e5e7eb; --accent:#22c55e; --accent-2:#60a5fa; --danger:#ef4444; --warn:#f59e0b; --code-bg:#0b1020; --border:#334155; --shadow:0 8px 30px rgba(0,0,0,.25); --radius:12px; --radius-sm:8px; }
*{box-sizing:border-box} html,body{margin:0;padding:0;background:var(--bg);color:var(--text);font:16px/1.55 system-ui,-apple-system,Segoe UI,Roboto,Ubuntu,Arial}
a{color:var(--accent-2);text-decoration:none} a:hover{text-decoration:underline}
code,kbd,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,Monaco,monospace}
header.top{position:sticky;top:0;z-index:30;background:linear-gradient(180deg,#0b1228 0%,#0f172a 100%);border-bottom:1px solid var(--border);box-shadow:var(--shadow)}
.bar{display:flex;gap:12px;align-items:center;padding:14px 20px}
.brand{font-weight:700}.brand small{opacity:.7}
.actions{margin-left:auto;display:flex;gap:10px}
.btn{background:var(--muted);border:1px solid var(--border);color:var(--text);padding:8px 12px;border-radius:10px;cursor:pointer}
.btn.primary{background:var(--accent-2);border-color:transparent;color:#0b1020;font-weight:700}
.btn.warn{background:#1b2437;border-color:#1b3255}
.layout{display:grid;grid-template-columns:280px 1fr;gap:18px;max-width:1400px;margin:24px auto;padding:0 18px}
nav.toc{position:sticky;top:74px;height:calc(100vh - 90px);overflow:auto;padding:14px;background:var(--panel);border:1px solid var(--border);border-radius:var(--radius)}
.toc a{display:block;padding:8px 10px;border-radius:8px;color:#dbeafe}.toc a.active,.toc a:hover{background:#0b1228}
main{min-width:0;display:flex;flex-direction:column;gap:22px}
section.card{background:var(--panel);border:1px solid var(--border);border-radius:var(--radius);box-shadow:var(--shadow);padding:18px 18px 10px}
.codebox{background:var(--code-bg);border:1px solid #122347;border-radius:var(--radius-sm);padding:12px;margin:10px 0}
.editor{width:100%;min-height:140px;background:#050a16;color:#cbd5e1;border:1px solid #13213f;border-radius:10px;padding:10px;resize:vertical}
.runbar{display:flex;gap:10px;margin-top:10px;flex-wrap:wrap}
iframe.sandbox{width:100%;height:260px;border:1px solid #203255;background:white;border-radius:10px;margin-top:10px}
details.hint{background:#0b1228;border:1px dashed #1e2f56;border-radius:10px;padding:10px;margin:10px 0}
.quiz{margin-top:12px;padding:12px;border:1px solid var(--border);border-radius:10px;background:#0b1228}
.question{margin:12px 0;padding:10px;border:1px dashed #213457;border-radius:10px}
.question.correct{border-color:#194d32;background:rgba(34,197,94,.06)}
.question.wrong{border-color:#5a1f24;background:rgba(239,68,68,.06)}
.quiz .score{margin-top:8px;font-weight:700}
@media (max-width:980px){.layout{grid-template-columns:1fr}nav.toc{position:static;height:auto}}
`;

const HTML_COURSE = `
<header class="top"><div class="bar">
  <div class="brand">Formation JavaScript <small>Interactive – Débutant → Intermédiaire</small></div>
  <div class="actions"><button id="reset-progress" class="btn warn">Réinitialiser</button><button id="expand-all" class="btn primary">Tout déployer</button></div>
</div></header>

<div class="layout">
  <nav class="toc" aria-label="Sommaire">
    <h2>Sommaire</h2>
    <a href="#introion</a>
    #c11. Variables & types</a>
    #c22. Conditions & boucles</a>
    #c33. Fonctions</a>
    #c44. Tableaux & objets</a>
    #c55. DOM & événements</a>
    #c66. Fetch API</a>
    #c77. localStorage</a>
    #c88. Bonnes pratiques</a>
  </nav>

  <main id="content">
    <section id="intro" class="card">
      <h2>Introduction</h2>
      <p class="lead">JavaScript permet d’ajouter des <strong>interactions</strong> : modifier le DOM, écouter des événements, appeler des APIs, stocker des données…</p>
      <div class="codebox">
        <div class="code-header"><span class="badge">Console</span></div>
<textarea class="editor" data-key="js-intro" data-runner="js">
// Les logs s'affichent dans l'aperçu à droite
console.log("Bonjour JS 👋");
const x = 2 + 3;
console.log("2 + 3 =", x);
</textarea>
        <div class="runbar">runExécuter</button><button class="btn" dataon></div>
        <iframe class="sandbox" title="aperçu JS" sandbox="allow-scripts allow-same-origin"></iframe>
      </div>
    </section>

    <section id="c1" class="card">
      <h2>1 — Variables & types</h2>
      <p><code>let</code> (mutable), <code>const</code> (immuable), types : number, string, boolean, null, undefined, object, symbol, bigint.</p>
      <div class="codebox">
<textarea class="editor" data-key="js-vars" data-runner="js">
const nom = "Maram";   // string
let age = 20;          // number
const actif = true;    // boolean
console.log(typeof nom, typeof age, typeof actif);
age += 1;
console.log("Age +1 =", age);
</textarea>
        <div class="runbar">runExécuter</button><button class="btn" data-action="reset    <iframe class="sandbox" sandbox="allow-scripts allow-same-origin"></iframe>
      </div>

      <div class="quiz" data-quiz-id="q-js-1">
        <h3>Quiz</h3>
        <form>
          <fieldset class="question"><legend>Quelle déclaration évite la réassignation ?</legend>
            <label><input type="radio" name="q1" data-correct="true"> const</label>
            <label><input type="radio" name="q1"> let</label>
            <label><input type="radio" name="q1"> var</label>
          </fieldset>
          <div class="runbar"><button class="btn" type="button" data-quiz="check">Corriger</button><span class="score"></span></div>
        </form>
      </div>
    </section>

    <section id="c2" class="card">
      <h2>2 — Conditions & boucles</h2>
      <div class="codebox">
<textarea class="editor" data-key="js-flow" data-runner="js">
const n = 7;
if(n % 2 === 0){ console.log(n, "est pair"); } else { console.log(n, "est impair"); }

for(let i=1;i<=3;i++){ console.log("i =", i); }

let j = 3;
while(j>0){ console.log("j =", j); j--; }
</textarea>
        <div class="runbar">runExécuter</button>resetRéinitialiser</button></div>
        <iframe class="sandbox" sandbox="allow-scripts allow-same-origin"></iframe>
      </div>
    </section>

    <section id="c3" class="card">
      <h2>3 — Fonctions</h2>
      <div class="codebox">
<textarea class="editor" data-key="js-fn" data-runner="js">
function carre(x){ return x*x; }
const double = (x)=>x*2;
console.log("carre(5) =", carre(5));
console.log("double(6) =", double(6));
</textarea>
        <div class="runbar">runExécuter</button>resetRéinitialiser</button></div>
        <iframe class="sandbox" sandbox="allow-scripts allow-same-origin"></iframe>
      </div>
    </section>

    <section id="c4" class="card">
      <h2>4 — Tableaux & objets</h2>
      <div class="codebox">
<textarea class="editor" data-key="js-arr-obj" data-runner="js">
const notes = [12, 15, 18];
const moy = notes.reduce((a,b)=>a+b,0)/notes.length;
const user = { nom:"Maram", techno:["HTML","CSS","JS"] };
console.log("moyenne =", moy.toFixed(2));
console.log("user.techno[1] =", user.techno[1]);
</textarea>
        <div class="runbar">runExécuter</button>resetRéinitialiser</button></div>
        <iframe class="sandbox" sandbox="allow-scripts allow-same-origin"></iframe>
      </div>
    </section>

    <section id="c5" class="card">
      <h2>5 — DOM & événements</h2>
      <div class="codebox">
<textarea class="editor" data-key="js-dom" data-runner="js">
const btn = document.createElement('button');
btn.textContent = "Clique-moi";
btn.style.padding = "10px 14px";
document.body.appendChild(btn);
btn.addEventListener('click', ()=>{ console.log("Bouton cliqué"); alert("Salut !"); });
</textarea>
        <div class="runbar">runExécuter</button>resetRéinitialiser</button></div>
        <iframe class="sandbox" sandbox="allow-scripts allow-same-origin allow-modals"></iframe>
      </div>
    </section>

    <section id="c6" class="card">
      <h2>6 — Fetch API</h2>
      <div class="codebox">
<textarea class="editor" data-key="js-fetch" data-runner="js">
(async ()=>{
  console.log("Appel de l'API…");
  try{
    const res = await fetch('https://jsonplaceholder.typicode.com/todos/1');
    const data = await res.json();
    console.log("Titre:", data.title);
  }catch(e){ console.log("Erreur fetch:", e); }
})();
</textarea>
        <div class="runbar">runExécuter</button>resetRéinitialiser</button></div>
        <iframe class="sandbox" sandbox="allow-scripts allow-same-origin"></iframe>
      </div>
      <details class="hint"><summary>Note CORS / réseau</summary>Selon le contexte réseau ou les politiques CORS, l’exemple peut échouer – c’est normal, le code gère l’erreur.</details>
    </section>

    <section id="c7" class="card">
      <h2>7 — localStorage</h2>
      <div class="codebox">
<textarea class="editor" data-key="js-storage" data-runner="js">
localStorage.setItem('cle', JSON.stringify({a:1,b:2}));
const obj = JSON.parse(localStorage.getItem('cle')||'{}');
console.log("lu depuis localStorage:", obj);
</textarea>
        <div class="runbar">runExécuter</button>resetRéinitialiser</button></div>
        <iframe class="sandbox" sandbox="allow-scripts allow-same-origin"></iframe>
      </div>
    </section>

    <section id="c8" class="card">
      <h2>8 — Bonnes pratiques</h2>
      <ul>
        <li>Utilisez <code>const</code> par défaut, puis <code>let</code> si nécessaire.</li>
        <li>Découpez en fonctions pures testables, évitez les variables globales.</li>
        <li>Gérez les erreurs async (<code>try/catch</code>), validez les entrées.</li>
      </ul>
      <div class="quiz" data-quiz-id="q-js-best">
        <h3>Quiz</h3>
        <form>
          <fieldset class="question"><legend>Pour une valeur non réassignée, utilisez…</legend>
            <label><input type="radio" name="q" data-correct="true"> const</label>
            <label><input type="radio" name="q"> let</label>
            <label><input type="radio" name="q"> var</label>
          </fieldset>
          <div class="runbar"><button class="btn" type="button" data-quiz="check">Corriger</button><span class="score"></span></div>
        </form>
      </div>
    </section>
  </main>
</div>
`;

/* Utils */
function $all<T extends Element>(sel:string, ctx:ParentNode=document){ return Array.from(ctx.querySelectorAll<T>(sel)); }
const STORAGE_EDITORS='js-course-editors', STORAGE_SCORES='js-course-scores';
let editorsCache: EditorCache = {}, scoresCache: ScoresCache = {};

function injectStyle(css:string){ const s=document.createElement('style'); s.textContent=css; s.setAttribute('data-js-course','style'); document.head.appendChild(s); }
function injectHtml(container: HTMLElement){ container.innerHTML = HTML_COURSE; }
function initCaches(){ try{editorsCache=JSON.parse(localStorage.getItem(STORAGE_EDITORS)||'{}')}catch{editorsCache={}} try{scoresCache=JSON.parse(localStorage.getItem(STORAGE_SCORES)||'{}')}catch{scoresCache={}} }
function saveEditors(){ localStorage.setItem(STORAGE_EDITORS, JSON.stringify(editorsCache)); }
function saveScores(){ localStorage.setItem(STORAGE_SCORES, JSON.stringify(scoresCache)); }

function jsHarness(code:string){
  // Capture console.log dans #console
  return `
<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<body><style>body{font-family:system-ui;margin:0} .wrap{display:grid;grid-template-columns:1fr;min-height:100vh} #console{padding:10px 14px;font-family:ui-monospace;white-space:pre-wrap;border-top:1px solid #ddd}</style>
<div class="wrap"><main id="app" style="padding:12px"><h1>Aperçu JS</h1><p>Les logs s’affichent ci‑dessous.</p></main><div id="console"></div></div>
<script>(function(){const c=document.getElementById('console');const orig=console.log;console.log=function(...a){orig.apply(console,a);const s=a.map(x=>typeof x==='object'?JSON.stringify(x):String(x)).join(' ');c.innerHTML+=s+"\\n";};})();</script>
<script>
${code}
</script>
</body></html>`;
}

function initCodebox(box: HTMLElement){
  const ta = box.querySelector<HTMLTextAreaElement>('textarea.editor');
  const ifr= box.querySelector<HTMLIFrameElement>('iframe.sandbox');
  const run= box.querySelector<HTMLButtonElement>('[data-action="run"]');
  const rst= box.querySelector<HTMLButtonElement>('[data-action="reset"]');
  if(!ta||!ifr) return;
  const key = ta.dataset['key'] || '';
  if(!ta.dataset['original']) ta.dataset['original'] = ta.value.trim();
  if(key && Object.prototype.hasOwnProperty.call(editorsCache, key)) ta.value = editorsCache[key];
  ifr.srcdoc = jsHarness(ta.value);

  const doRun=()=>{ ifr.srcdoc = jsHarness(ta.value); if(key){ editorsCache[key]=ta.value; saveEditors(); } };
  const doReset=()=>{ const orig=ta.dataset['original']??''; if(confirm('Réinitialiser cet éditeur ?')){ ta.value=orig; ifr.srcdoc=jsHarness(orig); if(key){ editorsCache[key]=orig; saveEditors(); } } };
  run?.addEventListener('click', doRun); rst?.addEventListener('click', doReset);
  ta.addEventListener('keydown', (e:KeyboardEvent)=>{ if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){ e.preventDefault(); doRun(); }});
}

function checkQuiz(quiz: HTMLElement){
  const qs = $all<HTMLElement>('.question', quiz);
  qs.forEach(q=>{
    const inputs=$all<HTMLInputElement>('input', q);
    const hasCb=inputs.some(i=>i.type==='checkbox');
    let ok=true;
    if(hasCb){ inputs.forEach(i=>{const should=i.hasAttribute('data-correct'); if(should!==i.checked) ok=false;}); }
    else{ const chosen=inputs.find(i=>i.checked); ok=!!(chosen && chosen.hasAttribute('data-correct')); }
    q.classList.toggle('correct', ok); q.classList.toggle('wrong', !ok);
  });
  const correct=$all('.question.correct',quiz).length; const total=qs.length; const pct=total?Math.round(correct*100/total):0;
  const score=quiz.querySelector<HTMLElement>('.score'); if(score) score.textContent=`Score : ${correct}/${total} (${pct}%)`;
  const id = quiz.dataset['quizId'] || `quiz-${Math.random().toString(36).slice(2)}`; scoresCache[id]={correct,total,ts:Date.now()}; saveScores();
}

function initAll(root: ParentNode){
  $all<HTMLElement>('.codebox', root).forEach(initCodebox);
  $all<HTMLElement>('.quiz', root).forEach(q=>q.querySelector<HTMLButtonElement>('[data-quiz="check"]')?.addEventListener('click', ()=>checkQuiz(q)));
  // Scrollspy
  const tocLinks=$all<HTMLAnchorElement>('.toc a'); const sections=$all<HTMLElement>('#content > section');
  const obs=new IntersectionObserver((entries)=>{ entries.forEach(e=>{ if(e.isIntersecting){ const id='#'+e.target.id; tocLinks.forEach(a=>a.classList.toggle('active', a.getAttribute('href')===id)); } }); }, {rootMargin:'-40% 0px -55% 0px',threshold:[0,1]});
  sections.forEach(s=>obs.observe(s));
  // Actions
  document.getElementById('expand-all')?.addEventListener('click', ()=>{ $all<HTMLDetailsElement>('details.hint', root).forEach(d=>d.open=true); });
  document.getElementById('reset-progress')?.addEventListener('click', ()=>{
    if(confirm('Réinitialiser vos brouillons et scores ?')){
      localStorage.removeItem(STORAGE_EDITORS); localStorage.removeItem(STORAGE_SCORES);
      editorsCache={}; scoresCache={};
      $all<HTMLElement>('.codebox', root).forEach(b=>{ const ta=b.querySelector<HTMLTextAreaElement>('textarea.editor'); const ifr=b.querySelector<HTMLIFrameElement>('iframe.sandbox'); if(ta&&ifr){ const orig=ta.dataset['original']??''; ta.value=orig; ifr.srcdoc=jsHarness(orig);} });
      $all<HTMLElement>('.quiz', root).forEach(q=>{ q.querySelectorAll<HTMLInputElement>('input').forEach(i=>i.checked=false); q.querySelectorAll<HTMLElement>('.question').forEach(el=>el.classList.remove('correct','wrong')); const s=q.querySelector<HTMLElement>('.score'); if(s) s.textContent=''; });
      alert('Progression réinitialisée.');
    }
  });
}

/* API publique */
export function renderJsCourse(container?: HTMLElement){
  if(!document.querySelector('style[data-js-course="style"]')){ const s=document.createElement('style'); s.textContent=CSS_SKIN; s.setAttribute('data-js-course','style'); document.head.appendChild(s); }
  const target=container??document.body; const wrap=document.createElement('div'); wrap.className='js-course-wrapper'; target.appendChild(wrap);
  wrap.innerHTML = HTML_COURSE;
  initCaches(); initAll(wrap);
}

/* Auto-run */
if(typeof window!=='undefined'){ const run=()=>renderJsCourse(); if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', run, {once:true}); else run(); }