import { Component, OnInit, AfterViewChecked, Input, Output, EventEmitter, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { ActivatedRoute, Router, RouterModule, NavigationEnd } from '@angular/router';
import { ChatbotService, ChatResponse, ChatContext } from '../../services/chat.service';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { getCourseBySlug, CourseData } from '../../data/courses.data';
import { filter, Subscription } from 'rxjs';

// Interface pour un message de chat
interface ChatMessage {
  text: string;
  isUser: boolean;
  timestamp?: Date;
  language?: string;
}

interface Conversation {
  id: string;
  titre: string;
  premierMessage: string;
  dateModification: Date;
  nbMessages: number;
}

@Component({
  selector: 'app-chatbot',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './chatbot.component.html',
  styleUrls: ['./chatbot.component.css']
})
export class ChatbotComponent implements OnInit, AfterViewChecked, OnDestroy {
  @Input() isOpen: boolean = true;
  @Output() closeChat = new EventEmitter<void>();
  @ViewChild('messagesContainer') messagesContainer!: ElementRef;

  messages: ChatMessage[] = [];
  newMessage: string = '';
  courseSlug: string = '';
  course: CourseData | null = null;
  isLoading: boolean = false;
  conversationId: string | null = null;
  isAuthenticated: boolean = false;
  showSidebar: boolean = false;
  conversations: Conversation[] = [];
  currentConversationId: string | null = null;
  detectedLanguage: string | null = null;
  private routeSubscription?: Subscription;
  private authSubscription?: Subscription;
  private shouldScrollToBottom = true;
  private lastMessageCount = 0;

  constructor(
    private chatbotService: ChatbotService,
    private authService: AuthService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.isAuthenticated = this.authService.isAuthenticated();
    this.authSubscription = this.authService.currentUser$.subscribe(user => {
      this.isAuthenticated = !!user;
      if (this.isAuthenticated) {
        this.loadConversations();
      }
    });

    this.routeSubscription = this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      this.detectCourseFromUrl();
    });
  }

  ngOnInit(): void {
    this.detectCourseFromUrl();
    this.initializeWelcomeMessage();
    if (this.isAuthenticated) {
      this.loadConversations();
    }
  }

  ngAfterViewChecked(): void {
    if (this.shouldScrollToBottom && this.messages.length !== this.lastMessageCount) {
      this.scrollToBottom();
      this.lastMessageCount = this.messages.length;
      this.shouldScrollToBottom = false;
    }
  }

  ngOnDestroy(): void {
    if (this.routeSubscription) {
      this.routeSubscription.unsubscribe();
    }
    if (this.authSubscription) {
      this.authSubscription.unsubscribe();
    }
  }

  private detectCourseFromUrl(): void {
    const currentUrl = this.router.url;
    const match = currentUrl.match(/\/course\/([^\/]+)/);

    if (match) {
      this.courseSlug = match[1];
      this.course = getCourseBySlug(this.courseSlug) || null;

      if (this.course) {
        this.detectedLanguage = this.course.langage;
        console.log(`✅ Cours détecté: ${this.courseSlug} (${this.detectedLanguage})`);
      }
    } else {
      this.courseSlug = '';
      this.course = null;
      this.detectedLanguage = null;
    }

    this.initializeWelcomeMessage();
  }

  private initializeWelcomeMessage(): void {
    if (this.currentConversationId && this.messages.length > 1) {
      return;
    }

    let welcomeText = '';

    if (this.course && this.detectedLanguage) {
      const titre = this.course.titre;
      welcomeText = `👋 Bonjour ! Je suis votre assistant pour le cours "${titre}".\n\n✨ Posez-moi une question !`;
    } else if (this.isAuthenticated) {
      welcomeText = `👋 Bonjour ! Bienvenue sur votre assistant pédagogique.\n\n📚 Pour commencer, accédez à un cours (HTML, CSS, JavaScript, etc.)\n🤖 Je m'adapterai automatiquement au langage du cours !\n\n💡 Une fois dans un cours, je pourrai répondre à toutes vos questions.`;
    } else {
      welcomeText = `👋 Bonjour ! Pour utiliser le chatbot :\n\n🔑 **Connectez-vous** pour accéder à l'assistant pédagogique\n📚 Puis accédez à un cours pour commencer à apprendre\n\n✨ Je vous aiderai avec des explications personnalisées !`;
    }

    const hasWelcomeMessage = this.messages.length > 0 &&
      this.messages[0].text.includes('👋 Bonjour');

    if (!hasWelcomeMessage) {
      this.messages = [{
        text: welcomeText,
        isUser: false,
        timestamp: new Date(),
        language: this.detectedLanguage || undefined
      }];
    } else {
      this.messages[0] = {
        text: welcomeText,
        isUser: false,
        timestamp: new Date(),
        language: this.detectedLanguage || undefined
      };
    }

    this.shouldScrollToBottom = true;
  }

  sendMessage(): void {
    if (!this.newMessage.trim() || this.isLoading || !this.isAuthenticated) return;

    const userMessage = this.newMessage.trim();

    this.messages.push({
      text: userMessage,
      isUser: true,
      timestamp: new Date()
    });

    this.newMessage = '';
    this.shouldScrollToBottom = true;
    this.isLoading = true;

    const currentUrl = window.location.href;

    const contexte: ChatContext = {
      currentUrl: window.location.href,
      pageCourante: this.router.url,
      langage: this.course?.langage || '',
      coursSlug: this.courseSlug
    };

    console.log('📤 Envoi au chatbot:', {
      message: userMessage.substring(0, 50),
      currentUrl: currentUrl,
      coursSlug: this.courseSlug,
      langage: contexte.langage
    });

    this.chatbotService.sendMessage(userMessage, contexte, this.conversationId || undefined).subscribe({
      next: (response: ChatResponse) => {
        console.log('✅ Réponse reçue:', {
          language: response.language,
          sources: response.sources?.length || 0
        });

        if (response.language) {
          this.detectedLanguage = response.language;
        }

        this.messages.push({
          text: response.reponse || "Je n'ai pas pu trouver de réponse, pouvez-vous reformuler ?",
          isUser: false,
          timestamp: new Date(),
          language: response.language
        });

        this.shouldScrollToBottom = true;
        this.isLoading = false;

        if (response.conversationId) {
          this.conversationId = response.conversationId;
          this.currentConversationId = response.conversationId;
          this.loadConversations();
        }
      },
      error: (err: any) => {
        console.error('❌ Erreur lors de la requête au chatbot :', err);
        let errorMessage = '😞 Désolé, une erreur est survenue.';

        if (err.status === 401) {
          errorMessage = '🔒 Vous devez être connecté pour utiliser le chatbot.';
        } else if (err.status === 500) {
          errorMessage = '😞 Erreur serveur. Veuillez réessayer.';
        }

        this.messages.push({
          text: errorMessage,
          isUser: false,
          timestamp: new Date()
        });

        this.shouldScrollToBottom = true;
        this.isLoading = false;
      }
    });
  }

  close(): void {
    this.closeChat.emit();
  }

  onKeyPress(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.sendMessage();
    }
  }

  loadConversations(): void {
    if (!this.isAuthenticated) return;

    this.chatbotService.getConversations().subscribe({
      next: (response) => {
        this.conversations = response.conversations || [];
      },
      error: (err) => {
        console.error('Erreur lors du chargement des conversations:', err);
      }
    });
  }

  newConversation(): void {
    this.conversationId = null;
    this.currentConversationId = null;
    this.messages = [];
    this.shouldScrollToBottom = true;
    this.initializeWelcomeMessage();
  }

  selectConversation(conversationId: string): void {
    this.conversationId = conversationId;
    this.currentConversationId = conversationId;
    this.messages = [];
    this.shouldScrollToBottom = true;

    this.chatbotService.getHistory(conversationId).subscribe({
      next: (response) => {
        if (response.messages && response.messages.length > 0) {
          const messageList: ChatMessage[] = [];

          response.messages.forEach((msg: any) => {
            if (msg.message) {
              messageList.push({
                text: msg.message,
                isUser: true,
                timestamp: new Date(msg.date)
              });
            }
            if (msg.reponse) {
              messageList.push({
                text: msg.reponse,
                isUser: false,
                timestamp: new Date(msg.date),
                language: msg.contexte?.languageDetecte
              });
            }
          });

          this.messages = messageList;
          this.shouldScrollToBottom = true;
        } else {
          this.initializeWelcomeMessage();
        }
      },
      error: (err) => {
        console.error('Erreur lors du chargement de l\'historique:', err);
        this.initializeWelcomeMessage();
      }
    });
  }

  deleteConversation(conversationId: string, event: Event): void {
    event.stopPropagation();

    this.chatbotService.deleteConversation(conversationId).subscribe({
      next: () => {
        this.conversations = this.conversations.filter(c => c.id !== conversationId);

        if (this.currentConversationId === conversationId) {
          this.newConversation();
        }
      },
      error: (err) => {
        console.error('Erreur lors de la suppression:', err);
      }
    });
  }

  private scrollToBottom(): void {
    try {
      if (this.messagesContainer && this.messagesContainer.nativeElement) {
        const container = this.messagesContainer.nativeElement;
        container.scrollTop = container.scrollHeight;
      }
    } catch (err) {
      console.error('Erreur scroll:', err);
    }
  }

  scrollToTop(): void {
    if (this.messagesContainer && this.messagesContainer.nativeElement) {
      this.messagesContainer.nativeElement.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  scrollToBottomManual(): void {
    if (this.messagesContainer && this.messagesContainer.nativeElement) {
      const container = this.messagesContainer.nativeElement;
      container.scrollTo({ top: container.scrollHeight, behavior: 'smooth' });
    }
  }

  isAtBottom(): boolean {
    if (!this.messagesContainer || !this.messagesContainer.nativeElement) return true;

    const container = this.messagesContainer.nativeElement;
    const threshold = 50;
    return container.scrollHeight - container.scrollTop - container.clientHeight < threshold;
  }

  isAtTop(): boolean {
    if (!this.messagesContainer || !this.messagesContainer.nativeElement) return true;

    return this.messagesContainer.nativeElement.scrollTop < 50;
  }

  getLanguageColor(language: string | undefined): string {
    if (!language) return 'bg-gray-500';

    const colors: { [key: string]: string } = {
      'HTML': 'bg-orange-500',
      'CSS': 'bg-blue-500',
      'JavaScript': 'bg-yellow-500',
      'Python': 'bg-green-500',
      'React': 'bg-cyan-500',
      'Angular': 'bg-red-500',
      'Vue.js': 'bg-emerald-500'
    };

    return colors[language] || 'bg-purple-500';
  }

  shouldShowLanguageBadge(message: ChatMessage): boolean {
    return !message.isUser && !!message.language && message.language !== this.detectedLanguage;
  }
}