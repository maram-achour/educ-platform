export interface User {
  _id?: string;
  id?: string;
  nom: string;
  email: string;
  niveau: string;
  dateInscription?: Date;
  coursInscrits?: string[];
}

export interface AuthResponse {
  token: string;
  user: User;
}