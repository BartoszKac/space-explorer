import { Pipe, PipeTransform } from '@angular/core';

export type CmeSpeedLevel = 'slow' | 'fast' | 'extreme';

const FAST_THRESHOLD_KM_S = 1000;
const EXTREME_THRESHOLD_KM_S = 2000;

@Pipe({ name: 'cmeSpeedLevel' })
export class CmeSpeedLevelPipe implements PipeTransform {
  transform(speed: number | null): CmeSpeedLevel {
    if (speed === null || speed < FAST_THRESHOLD_KM_S) {
      return 'slow';
    }
    return speed < EXTREME_THRESHOLD_KM_S ? 'fast' : 'extreme';
  }
}
