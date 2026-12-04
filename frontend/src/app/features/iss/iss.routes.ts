import { Routes } from '@angular/router';

export const ISS_ROUTES: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'live' },
  {
    path: 'live',
    title: 'ISS na żywo',
    loadComponent: () => import('./live/iss-live-page').then((m) => m.IssLivePage),
  },
];
