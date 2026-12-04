export type AuroraVerdict = 'HIGH' | 'POSSIBLE' | 'LOW';
export type KpKind = 'OBSERVED' | 'ESTIMATED' | 'PREDICTED';

export interface RegionChance {
  readonly maxProbability: number;
  readonly averageProbability: number;
  readonly verdict: AuroraVerdict;
}

export interface CityChance {
  readonly name: string;
  readonly latitude: number;
  readonly longitude: number;
  readonly probability: number;
}

export interface KpPoint {
  readonly time: string;
  readonly kp: number;
  readonly kind: KpKind;
  readonly scale: string | null;
}

export interface SolarWind {
  readonly speedKmPerSecond: number | null;
  readonly btNanotesla: number | null;
  readonly bzNanotesla: number | null;
}

export interface NoaaScales {
  readonly geomagnetic: string | null;
  readonly solarRadiation: string | null;
  readonly radioBlackout: string | null;
}

export interface AuroraReport {
  readonly observationTime: string;
  readonly forecastTime: string;
  readonly poland: RegionChance;
  readonly cities: readonly CityChance[];
  readonly currentKp: number | null;
  readonly maxPredictedKpNext24h: number | null;
  readonly kpTimeline: readonly KpPoint[];
  readonly solarWind: SolarWind;
  readonly scales: NoaaScales;
}
