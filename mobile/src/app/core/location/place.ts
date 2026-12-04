export interface Place {
  readonly name: string;
  readonly latitude: number;
  readonly longitude: number;
}

export const POLISH_CITIES: readonly Place[] = [
  { name: 'Warszawa', latitude: 52.23, longitude: 21.01 },
  { name: 'Kraków', latitude: 50.06, longitude: 19.94 },
  { name: 'Wrocław', latitude: 51.11, longitude: 17.03 },
  { name: 'Poznań', latitude: 52.41, longitude: 16.93 },
  { name: 'Gdańsk', latitude: 54.35, longitude: 18.65 },
  { name: 'Szczecin', latitude: 53.43, longitude: 14.55 },
  { name: 'Łódź', latitude: 51.76, longitude: 19.46 },
  { name: 'Lublin', latitude: 51.25, longitude: 22.57 },
  { name: 'Białystok', latitude: 53.13, longitude: 23.16 },
  { name: 'Olsztyn', latitude: 53.78, longitude: 20.49 },
  { name: 'Bydgoszcz', latitude: 53.12, longitude: 18.01 },
  { name: 'Katowice', latitude: 50.26, longitude: 19.02 },
  { name: 'Rzeszów', latitude: 50.04, longitude: 22.0 },
  { name: 'Kielce', latitude: 50.87, longitude: 20.63 },
  { name: 'Opole', latitude: 50.67, longitude: 17.93 },
  { name: 'Zielona Góra', latitude: 51.94, longitude: 15.51 },
  { name: 'Koszalin', latitude: 54.19, longitude: 16.17 },
  { name: 'Suwałki', latitude: 54.1, longitude: 22.93 },
  { name: 'Zakopane', latitude: 49.3, longitude: 19.95 },
];
