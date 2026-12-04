import { Place } from '../../../core/location/place';
import { AuroraGrid, AuroraOutlook, KpPoint } from './aurora.model';

const HORIZON_REACH_DEGREES = 6;
const LONGITUDE_SPREAD_DEGREES = 4;

export function auroraOutlook(grid: AuroraGrid, place: Place): AuroraOutlook {
  const overhead = grid.probabilityAt(place.latitude, place.longitude);
  let onHorizon = 0;
  for (let latitude = place.latitude + 1; latitude <= place.latitude + HORIZON_REACH_DEGREES; latitude++) {
    for (let longitude = place.longitude - LONGITUDE_SPREAD_DEGREES; longitude <= place.longitude + LONGITUDE_SPREAD_DEGREES; longitude++) {
      onHorizon = Math.max(onHorizon, grid.probabilityAt(latitude, longitude));
    }
  }
  return { overhead, onHorizon, chance: Math.max(overhead, onHorizon), forecastFor: grid.forecastFor };
}

export function kpNeededAt(latitude: number): number {
  if (latitude >= 54) {
    return 5;
  }
  return latitude >= 52 ? 6 : 7;
}

export function kpDuring(points: readonly KpPoint[], from: Date, to: Date): readonly KpPoint[] {
  const slotMs = 3 * 60 * 60 * 1000;
  return points.filter((point) => point.time.getTime() + slotMs > from.getTime() && point.time.getTime() < to.getTime());
}

export function kpDescription(kp: number): string {
  if (kp >= 7) {
    return 'silna burza geomagnetyczna';
  }
  if (kp >= 5) {
    return 'burza geomagnetyczna';
  }
  return kp >= 4 ? 'podwyższona aktywność' : 'spokojnie';
}
