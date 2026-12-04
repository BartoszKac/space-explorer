import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'nasa' },
  { path: 'nasa', loadChildren: () => import('./features/nasa/nasa.routes').then((m) => m.NASA_ROUTES) },
  { path: 'noaa', loadChildren: () => import('./features/noaa/noaa.routes').then((m) => m.NOAA_ROUTES) },
  { path: 'iss', loadChildren: () => import('./features/iss/iss.routes').then((m) => m.ISS_ROUTES) },
  {
    path: 'space-devs',
    loadChildren: () => import('./features/space-devs/space-devs.routes').then((m) => m.SPACE_DEVS_ROUTES),
  },
  { path: '**', redirectTo: 'nasa' },
];
