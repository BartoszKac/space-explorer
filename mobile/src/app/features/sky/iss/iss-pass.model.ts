export interface Tle {
  readonly line1: string;
  readonly line2: string;
}

export interface IssPass {
  readonly start: Date;
  readonly end: Date;
  readonly peak: Date;
  readonly maxElevation: number;
  readonly visible: boolean;
  readonly visibleFrom: Date | null;
  readonly visibleTo: Date | null;
  readonly appearAzimuth: number;
  readonly vanishAzimuth: number;
  readonly magnitude: number | null;
}
