import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FilterPipe } from './filter-pipe';
import { TruncatePipe } from './truncate-pipe';

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule, FilterPipe, TruncatePipe],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  recherche: string = '';
  list: string[] = ['Tomate','Pamplemousse', 'Banane', 'Fraise', 'Mandarine','Papaye'];
}
