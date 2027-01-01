import { Component, input, model } from '@angular/core';
import { LucideSearch } from '@lucide/angular';

@Component({
  selector: 'app-search-input',
  templateUrl: 'search-input.html',
  styleUrl: 'search-input.css',
  imports: [LucideSearch],
})
export class SearchInput {
  readonly value = model('');
  readonly label = input('Buscar');
}
