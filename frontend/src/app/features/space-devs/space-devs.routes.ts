import { Routes } from '@angular/router';

export const SPACE_DEVS_ROUTES: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'launches' },
  {
    path: 'launches',
    title: 'Starty rakiet · The Space Devs',
    loadComponent: () => import('./launches/launches-page').then((m) => m.LaunchesPage),
  },
  {
    path: 'astronauts',
    title: 'Ludzie w kosmosie · The Space Devs',
    loadComponent: () => import('./astronauts/astronauts-page').then((m) => m.AstronautsPage),
  },
];
