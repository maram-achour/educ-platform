import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ChatResponse {
  reponse: string;
  sources?: any[];
  language?: string;      
  conversationId?: string;
  timestamp?: Date;
}

export interface ChatContext {
  currentUrl?: string;  
  pageCourante?: string;
  langage?: string;
  coursSlug?: string;
  coursId?: string;
  tpId?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ChatbotService {
  private apiUrl = 'http://localhost:5000/api/chat'; 

  constructor(private http: HttpClient) { }

  /**
   * Récupère le token d'authentification depuis le localStorage
   */
  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    let headers = new HttpHeaders();
    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }
    return headers;
  }

  /**
   * Envoie un message au chatbot RAG avec le contexte du cours.
   * @param message Le message de l'utilisateur.
   * @param contexte Le contexte du cours (langage, slug, URL, etc.).
   * @param conversationId L'ID de la conversation (optionnel).
   * @returns Un Observable de la réponse du chatbot.
   */
  sendMessage(message: string, contexte: ChatContext, conversationId?: string): Observable<ChatResponse> {
    const body = {
      message: message,
      contexte: contexte,
      conversationId: conversationId
    };
    
    return this.http.post<ChatResponse>(`${this.apiUrl}/message`, body, {
      headers: this.getAuthHeaders()
    });
  }

  /**
   * Récupère l'historique des messages
   */
  getHistory(conversationId?: string, limit: number = 50): Observable<any> {
    let url = `${this.apiUrl}/history?limit=${limit}`;
    if (conversationId) {
      url += `&conversationId=${conversationId}`;
    }
    return this.http.get(url, {
      headers: this.getAuthHeaders()
    });
  }

  /**
   * Récupère la liste des conversations
   */
  getConversations(): Observable<any> {
    return this.http.get(`${this.apiUrl}/conversations`, {
      headers: this.getAuthHeaders()
    });
  }

  /**
   * Supprime une conversation
   */
  deleteConversation(conversationId: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/conversation/${conversationId}`, {
      headers: this.getAuthHeaders()
    });
  }
}