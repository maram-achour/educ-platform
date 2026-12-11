import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { getLanguages } from '../../data/courses.data';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent implements OnInit {
  @Input() isOpen = true;
  @Input() currentLangage: string | null = null;
  @Output() langageSelected = new EventEmitter<string>();
  @Output() closeSidebar = new EventEmitter<void>();

  langages: string[] = [];
  isLoading = false;

  ngOnInit() {
    this.loadLanguages();
  }

  loadLanguages() {
    this.langages = getLanguages();
  }

  selectLangage(langage: string) {
    this.langageSelected.emit(langage);
  }

  toggleSidebar() {
    this.isOpen = !this.isOpen;
    if (!this.isOpen) {
      this.closeSidebar.emit();
    }
  }
}

