export interface Coordinates {
  readonly lat: number;
  readonly lon: number;
}

export interface EarthImage {
  readonly identifier: string;
  readonly caption: string;
  readonly takenAt: string;
  readonly imageUrl: string;
  readonly centroid: Coordinates;
}
