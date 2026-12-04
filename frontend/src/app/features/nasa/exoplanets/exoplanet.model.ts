export type ExoplanetSort = 'NEWEST' | 'NEAREST' | 'LARGEST' | 'SMALLEST' | 'HEAVIEST';

export interface Exoplanet {
  readonly name: string;
  readonly hostStar: string;
  readonly discoveryYear: number | null;
  readonly discoveryMethod: string | null;
  readonly discoveryFacility: string | null;
  readonly orbitalPeriodDays: number | null;
  readonly radiusEarth: number | null;
  readonly massEarth: number | null;
  readonly equilibriumTemperatureKelvin: number | null;
  readonly distanceLightYears: number | null;
  readonly starsInSystem: number | null;
  readonly planetsInSystem: number | null;
  readonly potentiallyHabitable: boolean;
}

export interface CategoryCount {
  readonly name: string;
  readonly count: number;
}

export interface YearCount {
  readonly year: number;
  readonly count: number;
}

export interface ExoplanetStats {
  readonly totalPlanets: number;
  readonly potentiallyHabitable: number;
  readonly nearest: Exoplanet | null;
  readonly latestDiscoveryYear: number | null;
  readonly discoveryMethods: readonly CategoryCount[];
  readonly discoveriesByYear: readonly YearCount[];
}

export interface ExoplanetPage {
  readonly stats: ExoplanetStats;
  readonly page: number;
  readonly pageSize: number;
  readonly totalMatching: number;
  readonly planets: readonly Exoplanet[];
}

export interface ExoplanetFilters {
  readonly search: string;
  readonly method: string;
  readonly habitableOnly: boolean;
  readonly sort: ExoplanetSort;
  readonly page: number;
}
