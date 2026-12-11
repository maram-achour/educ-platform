import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule, ActivatedRoute, NavigationEnd } from '@angular/router';
import { AuthService } from './services/auth.service';
import { ChatbotComponent } from './components/chatbot/chatbot.component';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { ChatContexte } from './models/chat.model';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterModule, ChatbotComponent, HeaderComponent, FooterComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  isChatbotOpen: boolean = false;
  title = 'Plateforme Éducative';
  currentUser: any = null;
  currentRoute: string = '';

  constructor(
    public authService: AuthService, 
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });

    // Écouter les changements de route
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      this.currentRoute = event.url;
    });
  }

  toggleChatbot() {
    this.isChatbotOpen = !this.isChatbotOpen;
  }

  closeChatbot() {
    this.isChatbotOpen = false;
  }

  getChatContexte(): ChatContexte | null {
    // Extraire le contexte de la route actuelle
    if (this.currentRoute.startsWith('/course/')) {
      const slug = this.currentRoute.split('/course/')[1];
      return {
        pageCourante: this.currentRoute,
        langage: slug // On pourrait améliorer ça
      };
    }
    return {
      pageCourante: this.currentRoute
    };
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}