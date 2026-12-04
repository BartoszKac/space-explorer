export type KpKind = 'observed' | 'estimated' | 'predicted';

export interface KpPoint {
  readonly time: Date;
  readonly kp: number;
  readonly kind: KpKind;
}

export interface AuroraGrid {
  readonly observedAt: Date;
  readonly forecastFor: Date;
  readonly probabilityAt: (latitude: number, longitude: number) => number;
}

export interface AuroraOutlook {
  readonly overhead: number;
  readonly onHorizon: number;
  readonly chance: number;
  readonly forecastFor: Date;
}
