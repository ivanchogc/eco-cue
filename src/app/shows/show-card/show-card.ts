import { Component, input } from '@angular/core';
import { LucideChevronRight, LucideDynamicIcon } from '@lucide/angular';
import { RelativeDatePipe } from '../../../shared/pipes/relative-date-pipe';
import { Show } from '../show.model';

@Component({
  selector: 'app-show-card',
  templateUrl: 'show-card.html',
  styleUrl: 'show-card.css',
  imports: [LucideDynamicIcon, LucideChevronRight, RelativeDatePipe],
})
export class ShowCard {
  show = input.required<Show>();
}
