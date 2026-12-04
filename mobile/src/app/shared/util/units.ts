export const KM_PER_AU = 149_597_870.7;
export const KM_PER_LUNAR_DISTANCE = 384_400;

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function toRadians(degrees: number): number {
  return (degrees * Math.PI) / 180;
}

export function toDegrees(radians: number): number {
  return (radians * 180) / Math.PI;
}

export function julianDate(date: Date): number {
  return date.getTime() / 86_400_000 + 2_440_587.5;
}

export function fromJulianDate(julian: number): Date {
  return new Date((julian - 2_440_587.5) * 86_400_000);
}
