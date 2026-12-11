import { Component, Input, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

export interface CourseSection {
  id: string;
  title: string;
  level: number; // 2 pour h2, 3 pour h3, etc.
}

@Component({
  selector: 'app-course-navigation',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './course-navigation.component.html',
  styleUrls: ['./course-navigation.component.css']
})
export class CourseNavigationComponent implements OnInit, OnChanges {
  @Input() content: string = '';
  @Input() courseSlug: string = '';

  sections: CourseSection[] = [];

  ngOnInit() {
    if (this.content) {
      this.sections = this.extractSections(this.content);
    }
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['content'] && this.content) {
      this.sections = this.extractSections(this.content);
    }
  }

  private extractSections(htmlContent: string): CourseSection[] {
    const sections: CourseSection[] = [];
    const parser = new DOMParser();
    const doc = parser.parseFromString(htmlContent, 'text/html');
    
    // Trouver tous les h2 et h3
    const headings = doc.querySelectorAll('h2, h3');
    
    headings.forEach((heading, index) => {
      const text = heading.textContent || '';
      const level = parseInt(heading.tagName.charAt(1)); // 2 ou 3
      const id = this.generateId(text, index);
      
      // Ajouter l'ID à l'élément dans le contenu original (sera fait dans le parent)
      sections.push({ id, title: text.trim(), level });
    });
    
    return sections;
  }

  private generateId(text: string, index: number): string {
    // Créer un ID à partir du texte
    return text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '') // Supprimer les accents
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || `section-${index}`;
  }

  scrollToSection(sectionId: string) {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}

