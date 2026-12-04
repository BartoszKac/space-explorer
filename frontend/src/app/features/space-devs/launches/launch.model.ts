export interface Launch {
  readonly id: string;
  readonly name: string;
  readonly status: string | null;
  readonly statusCode: string | null;
  readonly net: string;
  readonly windowStart: string | null;
  readonly windowEnd: string | null;
  readonly probability: number | null;
  readonly weatherConcerns: string | null;
  readonly provider: string | null;
  readonly providerType: string | null;
  readonly rocket: string | null;
  readonly missionName: string | null;
  readonly missionDescription: string | null;
  readonly missionType: string | null;
  readonly orbit: string | null;
  readonly padName: string | null;
  readonly location: string | null;
  readonly countryCode: string | null;
  readonly mapUrl: string | null;
  readonly imageUrl: string | null;
  readonly webcastLive: boolean;
}
