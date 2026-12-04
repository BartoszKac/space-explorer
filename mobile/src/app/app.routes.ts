import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./features/sky/tonight-page').then((m) => m.TonightPage) },
  { path: 'asteroids', loadChildren: () => import('./features/asteroids/asteroids.routes').then((m) => m.ASTEROID_ROUTES) },
  { path: 'settings', loadComponent: () => import('./features/settings/settings-page').then((m) => m.SettingsPage) },
  { path: '**', redirectTo: '' },
];
