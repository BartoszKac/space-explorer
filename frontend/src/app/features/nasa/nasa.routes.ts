import { Routes } from '@angular/router';

export const NASA_ROUTES: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'asteroids' },
  {
    path: 'asteroids',
    title: 'Asteroidy · NASA',
    loadComponent: () => import('./asteroids/asteroids-page').then((m) => m.AsteroidsPage),
  },
  {
    path: 'asteroids/:id',
    title: 'Asteroida · NASA',
    loadComponent: () => import('./asteroids/asteroid-details-page').then((m) => m.AsteroidDetailsPage),
  },
  {
    path: 'space-weather',
    title: 'Pogoda kosmiczna · NASA',
    loadComponent: () => import('./space-weather/space-weather-page').then((m) => m.SpaceWeatherPage),
  },
  {
    path: 'exoplanets',
    title: 'Egzoplanety · NASA',
    loadComponent: () => import('./exoplanets/exoplanets-page').then((m) => m.ExoplanetsPage),
  },
  {
    path: 'epic',
    title: 'Ziemia z kosmosu · NASA',
    loadComponent: () => import('./epic/epic-page').then((m) => m.EpicPage),
  },
  {
    path: 'gallery',
    title: 'Galeria · NASA',
    loadComponent: () => import('./gallery/gallery-page').then((m) => m.GalleryPage),
  },
  {
    path: 'apod',
    title: 'Zdjęcie dnia · NASA',
    loadComponent: () => import('./apod/apod-page').then((m) => m.ApodPage),
  },
];
