export interface ChatMessage {
  _id?: string;
  utilisateur: string;
  message: string;
  reponse: string;
  contexte?: {
    pageCourante?: string;
    coursId?: any;
  };
  sources?: Array<{
    resourceType: string;
    id: string;
    score: number;
    extrait: string;
  }>;
  date: Date;
  sessionId?: string;
}

export interface ChatResponse {
  reponse: string;
  sources: Array<{
    resourceType: string;
    id: string;
    score: number;
    extrait: string;
  }>;
  sessionId?: string;
  conversationId?: string;
  timestamp: Date;
}

export interface ChatSession {
  sessionId: string;
  premierMessage: string;
  dernierMessage: string;
  dateDebut: Date;
  dateFin: Date;
  nbMessages: number;
}

export interface ChatContexte {
  pageCourante?: string;
  coursId?: string;
  coursSlug?: string;
  langage?: string;
}

export interface Conversation {
  id: string;
  titre: string;
  premierMessage: string;
  dateCreation: Date;
  dateModification: Date;
  nbMessages: number;
}