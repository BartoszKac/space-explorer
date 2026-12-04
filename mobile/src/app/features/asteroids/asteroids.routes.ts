import { Routes } from '@angular/router';

export const ASTEROID_ROUTES: Routes = [
  { path: '', loadComponent: () => import('./asteroids-page').then((m) => m.AsteroidsPage) },
  { path: ':designation', loadComponent: () => import('./details/asteroid-page').then((m) => m.AsteroidPage) },
];
