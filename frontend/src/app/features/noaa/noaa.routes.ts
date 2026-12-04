import { Routes } from '@angular/router';

export const NOAA_ROUTES: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'aurora' },
  {
    path: 'aurora',
    title: 'Zorze polarne · NOAA',
    loadComponent: () => import('./aurora/aurora-page').then((m) => m.AuroraPage),
  },
];
