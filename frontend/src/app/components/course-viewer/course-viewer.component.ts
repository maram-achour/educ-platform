import { Component, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { getCourseBySlug, CourseData } from '../../data/courses.data';
import { ChatContexte } from '../../models/chat.model';
import { CourseNavigationComponent } from '../course-navigation/course-navigation.component';


@Component({
  selector: 'app-course-viewer',
  standalone: true,
  imports: [CommonModule, RouterModule, CourseNavigationComponent],
  templateUrl: './course-viewer.component.html',
  styleUrls: ['./course-viewer.component.css']
})
export class CourseViewerComponent implements OnInit, AfterViewInit {
  course: CourseData | null = null;
  isLoading = false;
  error: string | null = null;
  chatContexte: ChatContexte | null = null;
  processedContent: string = '';

  // Quiz State
  currentQuestionIndex = 0;
  score = 0;
  showResults = false;
  selectedOption: number | null = null;
  quizStarted = false;
  answerSubmitted = false;

  constructor(
    private route: ActivatedRoute
  ) { }

  ngOnInit() {
    this.route.params.subscribe(params => {
      const slug = params['slug'];
      if (slug) {
        this.loadCourse(slug);
      }
    });
  }

  ngAfterViewInit() {
    // Ajouter les IDs aux sections après le rendu
    setTimeout(() => this.addSectionIds(), 100);
  }

  loadCourse(slug: string) {
    this.error = null;
    this.resetQuiz();

    const course = getCourseBySlug(slug);

    if (course) {
      this.course = course;
      this.processedContent = this.processContent(course.contenu);
      this.chatContexte = {
        pageCourante: `/course/${slug}`,
        langage: course.langage,
        coursSlug: course.slug
      };
    } else {
      this.error = 'Cours non trouvé';
    }
  }

  private processContent(content: string): string {
    // Parser le HTML et ajouter des IDs aux titres
    const parser = new DOMParser();
    const doc = parser.parseFromString(content, 'text/html');

    const headings = doc.querySelectorAll('h2, h3');
    headings.forEach((heading, index) => {
      const text = heading.textContent || '';
      const id = this.generateId(text, index);
      heading.id = id;
    });

    return doc.body.innerHTML;
  }

  private generateId(text: string, index: number): string {
    return text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || `section-${index}`;
  }

  private addSectionIds() {
    // S'assurer que les IDs sont bien ajoutés dans le DOM
    const headings = document.querySelectorAll('.course-content h2, .course-content h3');
    headings.forEach((heading, index) => {
      if (!heading.id) {
        const text = heading.textContent || '';
        heading.id = this.generateId(text, index);
      }
    });
  }

  formatContent(content: string | undefined): string {
    if (!content) return '';
    return this.processedContent || content;
  }

  copyCode(code: string) {
    navigator.clipboard.writeText(code).then(() => {
      // Feedback visuel (vous pourriez ajouter un toast ici)
      console.log('Code copié !');
    });
  }

  // Quiz Methods
  startQuiz() {
    this.quizStarted = true;
    this.resetQuiz();
  }

  selectOption(index: number) {
    if (this.answerSubmitted) return;
    this.selectedOption = index;
  }

  submitAnswer() {
    if (this.selectedOption === null || !this.course?.quiz) return;

    this.answerSubmitted = true;
    const currentQuestion = this.course.quiz[this.currentQuestionIndex];

    if (this.selectedOption === currentQuestion.correctAnswer) {
      this.score++;
    }
  }

  nextQuestion() {
    if (!this.course?.quiz) return;

    if (this.currentQuestionIndex < this.course.quiz.length - 1) {
      this.currentQuestionIndex++;
      this.selectedOption = null;
      this.answerSubmitted = false;
    } else {
      this.showResults = true;
    }
  }

  resetQuiz() {
    this.currentQuestionIndex = 0;
    this.score = 0;
    this.showResults = false;
    this.selectedOption = null;
    this.answerSubmitted = false;
    // quizStarted stays true if we are just restarting
  }

  restartQuiz() {
    this.resetQuiz();
  }
}

