export interface IssPosition {
  readonly latitude: number;
  readonly longitude: number;
  readonly altitudeKm: number | null;
  readonly velocityKmPerHour: number | null;
  readonly inSunlight: boolean | null;
  readonly footprintKm: number | null;
  readonly timestamp: string;
  readonly source: string;
}

export interface IssTrack {
  readonly past: readonly IssPosition[];
  readonly future: readonly IssPosition[];
}
