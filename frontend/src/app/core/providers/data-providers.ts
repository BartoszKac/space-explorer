export interface ProviderPage {
  readonly path: string;
  readonly label: string;
}

export interface DataProvider {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly apiUrl: string;
  readonly requiresKey: boolean;
  readonly pages: readonly ProviderPage[];
}

export const DATA_PROVIDERS: readonly DataProvider[] = [
  {
    id: 'nasa',
    name: 'NASA',
    description: 'Open APIs NASA, Image Library i Exoplanet Archive',
    apiUrl: 'api.nasa.gov',
    requiresKey: true,
    pages: [
      { path: 'asteroids', label: 'Asteroidy' },
      { path: 'space-weather', label: 'Pogoda kosmiczna' },
      { path: 'exoplanets', label: 'Egzoplanety' },
      { path: 'epic', label: 'Ziemia' },
      { path: 'gallery', label: 'Galeria' },
      { path: 'apod', label: 'Zdjęcie dnia' },
    ],
  },
  {
    id: 'noaa',
    name: 'NOAA',
    description: 'Space Weather Prediction Center — Kp, zorze, wiatr słoneczny',
    apiUrl: 'services.swpc.noaa.gov',
    requiresKey: false,
    pages: [{ path: 'aurora', label: 'Zorze polarne' }],
  },
  {
    id: 'iss',
    name: 'ISS',
    description: 'Where the ISS at (zapas: Open Notify) — pozycja stacji na żywo',
    apiUrl: 'api.wheretheiss.at',
    requiresKey: false,
    pages: [{ path: 'live', label: 'ISS na żywo' }],
  },
  {
    id: 'space-devs',
    name: 'The Space Devs',
    description: 'Launch Library 2 — starty rakiet i astronauci',
    apiUrl: 'll.thespacedevs.com',
    requiresKey: false,
    pages: [
      { path: 'launches', label: 'Starty rakiet' },
      { path: 'astronauts', label: 'Ludzie w kosmosie' },
    ],
  },
];
