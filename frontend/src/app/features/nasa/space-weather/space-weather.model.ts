export type StormScale = 'G0' | 'G1' | 'G2' | 'G3' | 'G4' | 'G5';

export interface CoronalMassEjection {
  readonly id: string;
  readonly startTime: string;
  readonly speedKmPerSecond: number | null;
  readonly halfAngleDegrees: number | null;
  readonly latitude: number | null;
  readonly longitude: number | null;
  readonly type: string | null;
  readonly sourceLocation: string | null;
  readonly note: string | null;
  readonly instruments: readonly string[];
  readonly link: string;
}

export interface GeomagneticStorm {
  readonly id: string;
  readonly startTime: string;
  readonly maxKpIndex: number;
  readonly scale: StormScale;
  readonly readings: number;
  readonly link: string;
}

export interface SpaceWeatherReport {
  readonly startDate: string;
  readonly endDate: string;
  readonly fastestCmeKmPerSecond: number | null;
  readonly strongestKpIndex: number;
  readonly coronalMassEjections: readonly CoronalMassEjection[];
  readonly geomagneticStorms: readonly GeomagneticStorm[];
}
