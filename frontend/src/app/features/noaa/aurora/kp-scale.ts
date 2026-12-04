import { BarTone } from '../../../shared/ui/bar-chart';
import { KpPoint } from './aurora.model';

const STORM_KP = 5;
const SEVERE_STORM_KP = 7;
const POLAND_NORTH_KP = 6;

export function kpTone(point: KpPoint): BarTone {
  if (point.kp >= SEVERE_STORM_KP) {
    return 'danger';
  }
  if (point.kp >= STORM_KP) {
    return 'warning';
  }
  return point.kind === 'PREDICTED' ? 'muted' : 'default';
}

export function kpDescription(kp: number | null): string {
  if (kp === null) {
    return 'brak danych';
  }
  if (kp >= SEVERE_STORM_KP) {
    return 'silna burza — zorza możliwa w całej Polsce';
  }
  if (kp >= POLAND_NORTH_KP) {
    return 'burza — zorza możliwa na północy Polski';
  }
  if (kp >= STORM_KP) {
    return 'słaba burza — zorza tylko przy idealnych warunkach';
  }
  return 'spokojnie — zorza raczej niewidoczna w Polsce';
}
