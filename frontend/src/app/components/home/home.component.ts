import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { getLanguages } from '../../data/courses.data';

interface Feature {
  icon: string;
  title: string;
  description: string;
  color: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  langages: string[] = [];
  isLoading = false;

  features: Feature[] = [
    {
      icon: '📚',
      title: 'Cours Structurés',
      description: 'Parcours d\'apprentissage progressifs avec exercices pratiques et projets réels',
      color: 'purple'
    },
    {
      icon: '🤖',
      title: 'EduBot IA',
      description: 'Assistant intelligent disponible 24/7 pour vous aider dans votre apprentissage',
      color: 'green'
    }
  ];

  // Mapping des logos via CDN
  private languageIcons: { [key: string]: string } = {
    'HTML': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
    'CSS': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
    'JavaScript': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
    'Python': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
    'React': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
    'Node.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
    'TypeScript': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
    'Java': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg',
    'PHP': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg',
    'Ruby': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ruby/ruby-original.svg',
    'C++': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg',
    'C#': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg',
    'Go': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg',
    'Rust': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/rust/rust-plain.svg',
    'Swift': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swift/swift-original.svg',
    'Kotlin': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg'
  };

  private languageLevels: { [key: string]: string } = {
    'HTML': 'Débutant',
    'CSS': 'Débutant',
    'JavaScript': 'Intermédiaire',
    'Python': 'Tous niveaux',
    'React': 'Avancé',
    'Node.js': 'Intermédiaire',
    'TypeScript': 'Intermédiaire',
    'Java': 'Intermédiaire',
    'PHP': 'Intermédiaire',
    'Ruby': 'Intermédiaire',
    'C++': 'Avancé',
    'C#': 'Intermédiaire',
    'Go': 'Intermédiaire',
    'Rust': 'Avancé',
    'Swift': 'Intermédiaire',
    'Kotlin': 'Intermédiaire'
  };

  private languageCourseCounts: { [key: string]: number } = {
    'HTML': 12,
    'CSS': 15,
    'JavaScript': 24,
    'Python': 20,
    'React': 18,
    'Node.js': 16,
    'TypeScript': 14,
    'Java': 22,
    'PHP': 18,
    'Ruby': 16,
    'C++': 19,
    'C#': 17,
    'Go': 13,
    'Rust': 11,
    'Swift': 15,
    'Kotlin': 14
  };

  ngOnInit() {
    this.loadLanguages();
  }

  loadLanguages() {
    this.langages = getLanguages();
  }

  getLanguageIcon(language: string): string {
    return this.languageIcons[language] || 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/devicon/devicon-original.svg';
  }

  getLanguageLevel(language: string): string {
    return this.languageLevels[language] || 'Tous niveaux';
  }

  getLanguageCourses(language: string): number {
    return this.languageCourseCounts[language] || 10;
  }
}