import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { getAllCourses, getLanguages, CourseData } from '../../data/courses.data';


@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './courses.component.html',
  styleUrls: ['./courses.component.css']
})

export class CoursesComponent implements OnInit {
  courses: CourseData[] = [];
  filteredCourses: CourseData[] = [];
  isLoading = false;
  selectedCategory = '';
  selectedLevel = '';

  langages: string[] = [];
  levels = ['débutant', 'intermédiaire', 'avancé'];

  constructor(
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // Vérifier les query params pour filtrer par langage
    this.route.queryParams.subscribe(params => {
      if (params['langage']) {
        this.selectedCategory = params['langage'];
      }
      this.loadLanguages();
      this.loadCourses();
    });
  }

  loadLanguages(): void {
    this.langages = getLanguages();
  }

  loadCourses(): void {
    this.courses = getAllCourses(
      this.selectedCategory || undefined,
      this.selectedLevel || undefined
    );
    this.filteredCourses = this.courses;
  }

  onFilterChange(): void {
    this.loadCourses();
  }

  onLangageSelected(langage: string): void {
    this.selectedCategory = langage;
    this.loadCourses();
  }

}