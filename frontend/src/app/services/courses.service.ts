import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Course } from '../models/course.model';

@Injectable({
  providedIn: 'root'
})
export class CoursesService {
  private apiUrl = 'http://localhost:5000/api/courses';

  constructor(private http: HttpClient) { }

  getAllCourses(langage?: string, niveau?: string): Observable<Course[]> {
    let params = new HttpParams();
    if (langage) params = params.set('langage', langage);
    if (niveau) params = params.set('niveau', niveau);

    return this.http.get<{courses: Course[], total: number}>(this.apiUrl, { params })
      .pipe(map(response => response.courses));
  }

  getCourseBySlug(slug: string): Observable<Course> {
    return this.http.get<Course>(`${this.apiUrl}/${slug}`);
  }

  getLanguages(): Observable<string[]> {
    return this.http.get<{langages: string[]}>(`${this.apiUrl}/langages`)
      .pipe(map(response => response.langages));
  }
}