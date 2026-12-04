import { OrbitElements } from '../orbit/orbit-elements';

export interface AsteroidDetails {
  readonly fullName: string;
  readonly shortName: string;
  readonly potentiallyHazardous: boolean;
  readonly orbitClassCode: string;
  readonly orbitClassName: string;
  readonly minimumOrbitDistanceAu: number | null;
  readonly orbit: OrbitElements;
  readonly periodDays: number | null;
  readonly absoluteMagnitude: number | null;
  readonly diameterKm: number | null;
  readonly albedo: number | null;
  readonly rotationHours: number | null;
}
