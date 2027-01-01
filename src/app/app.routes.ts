import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./shows/show-list/show-list').then((m) => m.ShowList),
  },
];
