/* formation-python.ts
 * Formation Python Interactive – Débutant
 * Utilise Pyodide (CDN) dans l'iframe pour exécuter le code Python. Sans Pyodide, l'exécution est désactivée.
 */

type EditorCache = Record<string, string>;
type ScoreRecord = { correct: number; total: number; ts: number };
type ScoresCache = Record<string, ScoreRecord>;

/** 🔗 CDN Pyodide — remplacez par un mirroir local si besoin */
const PYODIDE_CDN = 'https://cdn.jsdelivr.net/pyodide/v0.26.2/full/pyodide.js';

const CSS_SKIN = `
:root{ --bg:#0f172a; --panel:#111827; --muted:#1f2937; --text:#e5e7eb; --accent:#22c55e; --accent-2:#60a5fa; --danger:#ef4444; --code-bg:#0b1020; --border:#334155; --shadow:0 8px 30px rgba(0,0,0,.25); --radius:12px; --radius-sm:8px; }
*{box-sizing:border-box} html,body{margin:0;padding:0;background:var(--bg);color:var(--text);font:16px/1.55 system-ui,-apple-system,Segoe UI,Roboto,Ubuntu,Arial}
header.top{position:sticky;top:0;z-index:30;background:linear-gradient(180deg,#0b1228 0%,#0f172a 100%);border-bottom:1px solid var(--border);box-shadow:var(--shadow)}
.bar{display:flex;gap:12px;align-items:center;padding:14px 20px}.brand{font-weight:700}.brand small{opacity:.7}
.actions{margin-left:auto;display:flex;gap:10px}
.btn{background:var(--muted);border:1px solid var(--border);color:var(--text);padding:8px 12px;border-radius:10px;cursor:pointer}
.btn.primary{background:var(--accent-2);border-color:transparent;color:#0b1020;font-weight:700}
.layout{display:grid;grid-template-columns:280px 1fr;gap:18px;max-width:1400px;margin:24px auto;padding:0 18px}
nav.toc{position:sticky;top:74px;height:calc(100vh - 90px);overflow:auto;padding:14px;background:var(--panel);border:1px solid var(--border);border-radius:var(--radius)}
.toc a{display:block;padding:8px 10px;border-radius:8px;color:#dbeafe}.toc a.active,.toc a:hover{background:#0b1228}
main{min-width:0;display:flex;flex-direction:column;gap:22px}
section.card{background:var(--panel);border:1px solid var(--border);border-radius:var(--radius);box-shadow:var(--shadow);padding:18px 18px 10px}
.codebox{background:var(--code-bg);border:1px solid #122347;border-radius:var(--radius-sm);padding:12px;margin:10px 0}
.editor{width:100%;min-height:140px;background:#050a16;color:#cbd5e1;border:1px solid #13213f;border-radius:10px;padding:10px;resize:vertical}
.runbar{display:flex;gap:10px;margin-top:10px;flex-wrap:wrap}
iframe.sandbox{width:100%;height:280px;border:1px solid #203255;background:white;border-radius:10px;margin-top:10px}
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
  <div class="brand">Formation Python <small>Interactive – Débutant</small></div>
  <div class="actions"><button id="reset-progress" class="btn">Réinitialiser</button><button id="expand-all" class="btn primary">Tout déployer</button></div>
</div></header>

<div class="layout">
  <nav class="toc" aria-label="Sommaire">
    <h2>Sommaire</h2>
    <a href="#introion</a>
    #c11. Types & variables</a>
    #c22. Conditions & boucles</a>
    #c33. Fonctions</a>
    #c44. Listes & dicts</a>
    #c55. Fichiers & exceptions</a>
    #c66. Bonnes pratiques</a>
  </nav>

  <main id="content">
    <section id="intro" class="card">
      <h2>Introduction</h2>
      <p class="lead">Python est un langage simple et lisible, idéal pour débuter, faire des scripts, de la data, du web, etc.</p>
      <div class="codebox">
<textarea class="editor" data-key="py-intro" data-runner="py">
print("Bonjour Python 👋")
x = 2 + 3
print("2 + 3 =", x)
</textarea>
        <div class="runbar">runExécuter</button><button class="btn" data-action="reset    <iframe class="sandbox" title="aperçu Python" sandbox="allow-scripts allow-same-origin"></iframe>
      </div>
      <details class="hint"><summary>Exécution</summary>Ce cours utilise <strong>Pyodide</strong> (Python dans le navigateur). Si le réseau est bloqué, l’exécution sera désactivée (affichage d’un message).</details>
    </section>

    <section id="c1" class="card">
      <h2>1 — Types & variables</h2>
      <div class="codebox">
<textarea class="editor" data-key="py-types" data-runner="py">
nom = "Maram"         # str
age = 20              # int
actif = True          # bool
print(type(nom), type(age), type(actif))
age += 1
print("Age +1 =", age)
</textarea>
        <div class="runbar">runExécuter</button>resetRéinitialiser</button></div>
        <iframe class="sandbox" sandbox="allow-scripts allow-same-origin"></iframe>
      </div>
    </section>

    <section id="c2" class="card">
      <h2>2 — Conditions & boucles</h2>
      <div class="codebox">
<textarea class="editor" data-key="py-flow" data-runner="py">
n = 7
if n % 2 == 0:
    print(n, "est pair")
else:
    print(n, "est impair")

for i in range(1,4):
    print("i =", i)

j = 3
while j > 0:
    print("j =", j)
    j -= 1
</textarea>
        <div class="runbar">runExécuter</button>resetRéinitialiser</button></div>
        <iframe class="sandbox" sandbox="allow-scripts allow-same-origin"></iframe>
      </div>
    </section>

    <section id="c3" class="card">
      <h2>3 — Fonctions</h2>
      <div class="codebox">
<textarea class="editor" data-key="py-fn" data-runner="py">
def carre(x):
    return x*x

def bonjour(nom="ami"):
    print(f"Salut, {nom}!")

print("carre(5) =", carre(5))
bonjour("Maram")
</textarea>
        <div class="runbar"><button class="btn" data-action="runtn" data-action="reset    <iframe class="sandbox" sandbox="allow-scripts allow-same-origin"></iframe>
      </div>
    </section>

    <section id="c4" class="card">
      <h2>4 — Listes & dictionnaires</h2>
      <div class="codebox">
<textarea class="editor" data-key="py-collections" data-runner="py">
notes = [12, 15, 18]
moy = sum(notes) / len(notes)
user = { "nom": "Maram", "techno": ["HTML","CSS","JS"] }
print("moyenne =", round(moy,2))
print("2ème techno =", user["techno"][1])
</textarea>
        <div class="runbar">runExécuter</button><button class="btn" data-action="reset    <iframe class="sandbox" sandbox="allow-scripts allow-same-origin"></iframe>
      </div>
    </section>

    <section id="c5" class="card">
      <h2>5 — Fichiers & exceptions</h2>
      <details class="hint"><summary>Note</summary>Dans le navigateur (Pyodide), l’accès au système de fichiers est virtuel et limité.</details>
      <div class="codebox">
<textarea class="editor" data-key="py-files" data-runner="py">
try:
    with open("demo.txt","w",encoding="utf-8") as f:
        f.write("Hello via Pyodide!\\n")
    with open("demo.txt","r",encoding="utf-8") as f:
        contenu = f.read()
    print(contenu)
except Exception as e:
    print("Erreur fichier:", e)
</textarea>
        <div class="runbar"><button class="btn" data-action="runer</button></div>
        <iframe class="sandbox" sandbox="allow-scripts allow-same-origin"></iframe>
      </div>
    </section>

    <section id="c6" class="card">
      <h2>6 — Bonnes pratiques</h2>
      <ul>
        <li>Nommez clairement (snake_case), fonctions courtes, testez vos blocs.</li>
        <li>Gérez les erreurs (<code>try/except</code>), validez les entrées.</li>
        <li>Respectez PEP 8 (lisibilité avant tout).</li>
      </ul>
      <div class="quiz" data-quiz-id="q-py-best">
        <h3>Quiz</h3>
        <form>
          <fieldset class="question"><legend>Convention de nommage recommandée ?</legend>
            <label><input type="radio" name="q" data-correct="true"> snake_case</label>
            <label><input type="radio" name="q"> camelCase</label>
            <label><input type="radio" name="q"> PascalCase pour tout</label>
          </fieldset>
          <div class="runbar"><button class="btn" type="button" data-quiz="check">Corriger</button><span class="score"></span></div>
        </form>
      </div>
    </section>
  </main>
</div>
`;

function $all<T extends Element>(sel:string, ctx:ParentNode=document){ return Array.from(ctx.querySelectorAll<T>(sel)); }
const STORAGE_EDITORS='py-course-editors', STORAGE_SCORES='py-course-scores';
let editorsCache: EditorCache = {}, scoresCache: ScoresCache = {};

function injectStyle(css:string){ const s=document.createElement('style'); s.textContent=css; s.setAttribute('data-py-course','style'); document.head.appendChild(s); }
function injectHtml(container: HTMLElement){ container.innerHTML = HTML_COURSE; }
function initCaches(){ try{editorsCache=JSON.parse(localStorage.getItem(STORAGE_EDITORS)||'{}')}catch{editorsCache={}} try{scoresCache=JSON.parse(localStorage.getItem(STORAGE_SCORES)||'{}')}catch{scoresCache={}} }
function saveEditors(){ localStorage.setItem(STORAGE_EDITORS, JSON.stringify(editorsCache)); }
function saveScores(){ localStorage.setItem(STORAGE_SCORES, JSON.stringify(scoresCache)); }

/* Runner Python via Pyodide */
function pyHarness(pyCode: string){
  // Charge Pyodide depuis CDN puis exécute le code en capturant stdout
  const escaped = pyCode.replace(/<\/script>/g, '<\\/script>');
  return `
<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<body>
<style>body{font-family:system-ui;margin:0} #status{padding:8px 12px;background:#eef;border-bottom:1px solid #ccd;color:#123} #out{white-space:pre-wrap;padding:12px 14px}</style>
<div id="status">Chargement de Pyodide…</div>
<pre id="out"></pre>
<script>
(function(){
  const STATUS = document.getElementById('status');
  const OUT = document.getElementById('out');
  function log(s){ OUT.textContent += s + "\\n"; }
  function fail(msg){ STATUS.textContent = msg; STATUS.style.background = '#fee'; }
  try{
    var s = document.createElement('script');
    s.src = '${PYODIDE_CDN}';
    s.onload = async () => {
      try{
        const pyodide = await loadPyodide({stdin:()=>null});
        STATUS.textContent = 'Exécution du script Python…';
        // Rediriger stdout vers un buffer
        await pyodide.runPythonAsync(\`
import sys, io
_buf = io.StringIO()
_sys_stdout = sys.stdout
sys.stdout = _buf
\`);
        await pyodide.runPythonAsync(\`${escaped}\`);
        const output = await pyodide.runPythonAsync('sys.stdout = _sys_stdout; _buf.getvalue()');
        log(output || '(aucune sortie)');
        STATUS.textContent = 'Terminé ✔';
      }catch(e){
        fail('Erreur Python : ' + e);
      }
    };
    s.onerror = ()=> fail('Impossible de charger Pyodide (réseau/CDN).');
    document.head.appendChild(s);
  }catch(e){
    fail('Initialisation impossible : ' + e);
  }
})();
</script>
</body></html>`;
}

/* Éditeur */
function initCodebox(box: HTMLElement){
  const ta = box.querySelector<HTMLTextAreaElement>('textarea.editor');
  const ifr= box.querySelector<HTMLIFrameElement>('iframe.sandbox');
  const run= box.querySelector<HTMLButtonElement>('[data-action="run"]');
  const rst= box.querySelector<HTMLButtonElement>('[data-action="reset"]');
  if(!ta||!ifr) return;
  const key = ta.dataset['key'] || '';
  if(!ta.dataset['original']) ta.dataset['original'] = ta.value.trim();
  if(key && Object.prototype.hasOwnProperty.call(editorsCache, key)) ta.value = editorsCache[key];
  ifr.srcdoc = pyHarness(ta.value);

  const doRun=()=>{ ifr.srcdoc = pyHarness(ta.value); if(key){ editorsCache[key]=ta.value; saveEditors(); } };
  const doReset=()=>{ const orig = ta.dataset['original'] ?? ''; if(confirm('Réinitialiser cet éditeur ?')){ ta.value=orig; ifr.srcdoc=pyHarness(orig); if(key){ editorsCache[key]=orig; saveEditors(); } } };
  run?.addEventListener('click', doRun); rst?.addEventListener('click', doReset);
  ta.addEventListener('keydown', (e:KeyboardEvent)=>{ if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){ e.preventDefault(); doRun(); }});
}

/* Quiz */
function checkQuiz(quiz: HTMLElement){
  const qs=$all<HTMLElement>('.question', quiz);
  qs.forEach(q=>{
    const inputs=$all<HTMLInputElement>('input', q);
    let ok=true;
    const hasCb=inputs.some(i=>i.type==='checkbox');
    if(hasCb){ inputs.forEach(i=>{const should=i.hasAttribute('data-correct'); if(should!==i.checked) ok=false;}); }
    else{ const chosen=inputs.find(i=>i.checked); ok=!!(chosen && chosen.hasAttribute('data-correct')); }
    q.classList.toggle('correct', ok); q.classList.toggle('wrong', !ok);
  });
  const correct=$all('.question.correct', quiz).length, total=qs.length, pct=total?Math.round(correct*100/total):0;
  const score=quiz.querySelector<HTMLElement>('.score'); if(score) score.textContent=`Score : ${correct}/${total} (${pct}%)`;
  const id = quiz.dataset['quizId'] || `quiz-${Math.random().toString(36).slice(2)}`; scoresCache[id] = {correct,total,ts:Date.now()}; saveScores();
}

function initAll(root: ParentNode){
  $all<HTMLElement>('.codebox', root).forEach(initCodebox);
  $all<HTMLElement>('.quiz', root).forEach(q=>q.querySelector<HTMLButtonElement>('[data-quiz="check"]')?.addEventListener('click', ()=>checkQuiz(q)));

  const tocLinks=$all<HTMLAnchorElement>('.toc a'); const sections=$all<HTMLElement>('#content > section');
  const obs=new IntersectionObserver((entries)=>{ entries.forEach(e=>{ if(e.isIntersecting){ const id='#'+e.target.id; tocLinks.forEach(a=>a.classList.toggle('active', a.getAttribute('href')===id)); } }); }, {rootMargin:'-40% 0px -55% 0px',threshold:[0,1]});
  sections.forEach(s=>obs.observe(s));

  document.getElementById('expand-all')?.addEventListener('click', ()=>{ $all<HTMLDetailsElement>('details.hint', root).forEach(d=>d.open=true); });
  document.getElementById('reset-progress')?.addEventListener('click', ()=>{
    if(confirm('Réinitialiser vos brouillons et scores ?')){
      localStorage.removeItem(STORAGE_EDITORS); localStorage.removeItem(STORAGE_SCORES);
      editorsCache={}; scoresCache={};
      $all<HTMLElement>('.codebox', root).forEach(b=>{ const ta=b.querySelector<HTMLTextAreaElement>('textarea.editor'); const ifr=b.querySelector<HTMLIFrameElement>('iframe.sandbox'); if(ta&&ifr){ const orig=ta.dataset['original']??''; ta.value=orig; ifr.srcdoc=pyHarness(orig);} });
      $all<HTMLElement>('.quiz', root).forEach(q=>{ q.querySelectorAll<HTMLInputElement>('input').forEach(i=>i.checked=false); q.querySelectorAll<HTMLElement>('.question').forEach(el=>el.classList.remove('correct','wrong')); const s=q.querySelector<HTMLElement>('.score'); if(s) s.textContent=''; });
      alert('Progression réinitialisée.');
    }
  });
}

/* API publique */
export function renderPythonCourse(container?: HTMLElement){
  if(!document.querySelector('style[data-py-course="style"]')){ const s=document.createElement('style'); s.textContent=CSS_SKIN; s.setAttribute('data-py-course','style'); document.head.appendChild(s); }
  const target=container??document.body; const wrap=document.createElement('div'); wrap.className='py-course-wrapper'; target.appendChild(wrap);
  wrap.innerHTML = HTML_COURSE;
  initCaches(); initAll(wrap);
}

/* Auto-run */
if(typeof window!=='undefined'){ const run=()=>renderPythonCourse(); if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', run, {once:true}); else run(); }