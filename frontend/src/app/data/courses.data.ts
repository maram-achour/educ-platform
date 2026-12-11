import { CourseData, QuizQuestion } from '../models/course.model';
import { HTML_COURSE } from './courses/html';
import { CSS_COURSE } from './courses/css';
import { JAVASCRIPT_COURSE } from './courses/javascript';
import { PYTHON_COURSE } from './courses/python';
import { JAVASCRIPT_ADVANCED_COURSE } from './courses/javascript-advanced';
import { TYPESCRIPT_COURSE } from './courses/typescript';
import { ANGULAR_COURSE } from './courses/angular';

export type { CourseData, QuizQuestion };

export const COURSES: CourseData[] = [
  HTML_COURSE,
  CSS_COURSE,
  JAVASCRIPT_COURSE,
  PYTHON_COURSE,
  JAVASCRIPT_ADVANCED_COURSE,
  TYPESCRIPT_COURSE,
  ANGULAR_COURSE
];

export function getCourseBySlug(slug: string): CourseData | undefined {
  return COURSES.find(course => course.slug === slug);
}

export function getAllCourses(langage?: string, niveau?: string): CourseData[] {
  let courses = COURSES;

  if (langage) {
    courses = courses.filter(c => c.langage === langage);
  }

  if (niveau) {
    courses = courses.filter(c => c.niveau === niveau);
  }

  return courses;
}

export function getLanguages(): string[] {
  return [...new Set(COURSES.map(c => c.langage))].sort();
}