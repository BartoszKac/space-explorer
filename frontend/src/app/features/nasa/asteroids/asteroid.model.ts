export interface Asteroid {
  readonly id: string;
  readonly name: string;
  readonly jplUrl: string;
  readonly absoluteMagnitude: number;
  readonly minDiameterMeters: number;
  readonly maxDiameterMeters: number;
  readonly hazardous: boolean;
  readonly approachDate: string;
  readonly velocityKmPerHour: number;
  readonly missDistanceKm: number;
  readonly missDistanceLunar: number;
}

export interface AsteroidFeed {
  readonly startDate: string;
  readonly endDate: string;
  readonly total: number;
  readonly hazardousCount: number;
  readonly closest: Asteroid | null;
  readonly fastest: Asteroid | null;
  readonly largest: Asteroid | null;
  readonly asteroids: readonly Asteroid[];
}

export interface Orbit {
  readonly classType: string;
  readonly classDescription: string;
  readonly periodDays: number;
  readonly eccentricity: number;
  readonly inclinationDegrees: number;
  readonly semiMajorAxisAu: number;
  readonly perihelionAu: number;
  readonly aphelionAu: number;
  readonly minimumOrbitIntersectionAu: number;
  readonly firstObservation: string;
  readonly lastObservation: string;
  readonly observationsUsed: number;
}

export interface Approach {
  readonly date: string;
  readonly orbitingBody: string;
  readonly velocityKmPerHour: number;
  readonly missDistanceKm: number;
  readonly missDistanceLunar: number;
}

export interface AsteroidDetails {
  readonly id: string;
  readonly name: string;
  readonly designation: string;
  readonly jplUrl: string;
  readonly absoluteMagnitude: number;
  readonly minDiameterMeters: number;
  readonly maxDiameterMeters: number;
  readonly hazardous: boolean;
  readonly sentryObject: boolean;
  readonly orbit: Orbit;
  readonly recentApproaches: readonly Approach[];
  readonly upcomingApproaches: readonly Approach[];
}
