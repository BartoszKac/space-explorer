export interface Astronaut {
  readonly id: number;
  readonly name: string;
  readonly agency: string | null;
  readonly agencyAbbrev: string | null;
  readonly nationality: string | null;
  readonly countryCode: string | null;
  readonly age: number | null;
  readonly imageUrl: string | null;
  readonly daysInSpace: number;
  readonly evaHours: number;
  readonly bio: string | null;
  readonly wikiUrl: string | null;
  readonly firstFlight: string | null;
  readonly currentMissionLaunch: string | null;
}
