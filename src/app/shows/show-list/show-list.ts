import { A11yModule } from '@angular/cdk/a11y';
import { Component, computed, inject, signal } from '@angular/core';
import { LucideFolderOpen, LucidePlus } from '@lucide/angular';
import { SearchInput } from '../../../shared/ui/search-input/search-input';
import { NewShowDialog } from '../new-show-dialog/new-show-dialog';
import { ShowCard } from '../show-card/show-card';
import { ShowStore } from '../show-store';

@Component({
  selector: 'app-show-list',
  templateUrl: 'show-list.html',
  styleUrl: 'show-list.css',
  imports: [ShowCard, LucidePlus, LucideFolderOpen, SearchInput, A11yModule, NewShowDialog],
})
export class ShowList {
  showStore = inject(ShowStore);

  protected readonly query = signal('');
  protected readonly isNewShowOpen = signal(false);

  protected readonly filteredShows = computed(() => {
    const text = this.query().trim().toLowerCase();
    return this.showStore.shows().filter((show) => show.name.toLowerCase().includes(text));
  });

  ngOnInit() {
    this.showStore.load();
  }
}
