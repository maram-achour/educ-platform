export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
}

export interface CourseData {
  slug: string;
  titre: string;
  description: string;
  langage: string;
  niveau: string;
  duree: string;
  contenu: string;
  blocsCode?: Array<{
    code: string;
    langage: string;
    description?: string;
  }>;
  quiz?: QuizQuestion[];
}