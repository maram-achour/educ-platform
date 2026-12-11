import { CourseData } from '../../models/course.model';

export const ANGULAR_COURSE: CourseData = {
    slug: 'formation-angular',
    titre: 'Formation Angular - Créez des Applications Web Robustes',
    description: 'Apprenez à développer des applications SPA performantes avec Angular : composants, services, routing, formulaires et observables.',
    langage: 'Angular',
    niveau: 'intermédiaire',
    duree: '30h',
    contenu: `
<h2>Introduction à Angular</h2>

<div class="info-box">
  <h4>Qu'est-ce que Angular ?</h4>
  <p><strong>Angular</strong> est une plateforme de développement bâtie sur TypeScript. Elle inclut un framework à base de composants, une collection de bibliothèques bien intégrées et une suite d'outils pour développer, tester et mettre à jour votre code.</p>
</div>

<h2>Architecture</h2>

<h3>Modules (NgModules)</h3>
<p>Les NgModules configurent l'injecteur et le compilateur et aident à organiser les éléments liés ensemble.</p>

<h3>Composants</h3>
<p>Chaque application Angular a au moins un composant, le composant racine.</p>

<div class="example-box">
  <pre><code>import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'mon-app';
}</code></pre>
</div>

<h2>Templates et Data Binding</h2>

<ul>
  <li><code>{{ value }}</code> : Interpolation</li>
  <li><code>[property]="value"</code> : Property binding</li>
  <li><code>(event)="handler()"</code> : Event binding</li>
  <li><code>[(ngModel)]="property"</code> : Two-way binding</li>
</ul>

<h2>Directives</h2>

<h3>Structurelles</h3>
<ul>
  <li><code>*ngIf</code> : Conditionnel</li>
  <li><code>*ngFor</code> : Boucle</li>
</ul>

<div class="example-box">
  <pre><code>&lt;div *ngIf="isLoggedIn"&gt;Bienvenue !&lt;/div&gt;

&lt;ul&gt;
  &lt;li *ngFor="let item of items"&gt;{{ item.name }}&lt;/li&gt;
&lt;/ul&gt;</code></pre>
</div>

<h2>Services et Injection de Dépendances</h2>

<p>Les services permettent de partager des données et de la logique entre les composants.</p>

<div class="example-box">
  <pre><code>import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  getUsers() {
    return ['User1', 'User2'];
  }
}</code></pre>
</div>

<h2>Routing</h2>

<p>Le routeur Angular permet la navigation entre les vues.</p>

<div class="example-box">
  <pre><code>const routes: Routes = [
  { path: 'home', component: HomeComponent },
  { path: 'users', component: UsersComponent },
  { path: '', redirectTo: '/home', pathMatch: 'full' },
];</code></pre>
</div>
`,
    blocsCode: [
        {
            code: `// Composant avec Input/Output
import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-item',
  template: \`
    &lt;div class="item"&gt;
      {{ name }}
      &lt;button (click)="onDelete()"&gt;Supprimer&lt;/button&gt;
    &lt;/div&gt;
  \`
})
export class ItemComponent {
  @Input() name: string = '';
  @Output() delete = new EventEmitter&lt;void&gt;();

  onDelete() {
    this.delete.emit();
  }
}`,
            langage: 'typescript',
            description: 'Composant Angular avec communication'
        },
        {
            code: `// Service avec HttpClient et Observable
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private apiUrl = 'https://api.example.com/data';

  constructor(private http: HttpClient) {}

  getData(): Observable&lt;any[]&gt; {
    return this.http.get&lt;any[]&gt;(this.apiUrl);
  }
}`,
            langage: 'typescript',
            description: 'Service HTTP avec RxJS'
        }
    ],
    quiz: [
        {
            id: 1,
            question: "Quel décorateur est utilisé pour définir un composant ?",
            options: ["@Module", "@Directive", "@Component", "@Injectable"],
            correctAnswer: 2,
            explanation: "Le décorateur @Component marque une classe comme un composant Angular."
        },
        {
            id: 2,
            question: "Quelle syntaxe est utilisée pour le Two-Way Binding ?",
            options: ["{{ }}", "[ ]", "( )", "[( )]"],
            correctAnswer: 3,
            explanation: "La syntaxe 'banane dans une boîte' [( )] est utilisée pour le binding bidirectionnel."
        },
        {
            id: 3,
            question: "Quelle directive est utilisée pour boucler sur une liste ?",
            options: ["*ngIf", "*ngFor", "*ngLoop", "*ngRepeat"],
            correctAnswer: 1,
            explanation: "*ngFor est la directive structurelle pour itérer sur une collection."
        },
        {
            id: 4,
            question: "Qu'est-ce qu'un Service dans Angular ?",
            options: [
                "Un composant visuel",
                "Une classe partageant des données ou de la logique",
                "Une directive personnalisée",
                "Un module de routage"
            ],
            correctAnswer: 1,
            explanation: "Les services sont utilisés pour partager des données et de la logique métier entre les composants."
        },
        {
            id: 5,
            question: "Quelle bibliothèque est utilisée pour la programmation réactive dans Angular ?",
            options: ["React", "Redux", "RxJS", "NgRx"],
            correctAnswer: 2,
            explanation: "RxJS (Reactive Extensions for JavaScript) est la bibliothèque utilisée pour les Observables."
        }
    ]
};
