import { SizeEstimate } from '../size/size-estimate';

export interface CloseApproach {
  readonly designation: string;
  readonly name: string;
  readonly date: Date;
  readonly distanceKm: number;
  readonly distanceLunar: number;
  readonly relativeVelocityKmS: number;
  readonly infinityVelocityKmS: number;
  readonly absoluteMagnitude: number;
  readonly size: SizeEstimate;
}
