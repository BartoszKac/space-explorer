export interface SizeEstimate {
  readonly minMeters: number;
  readonly maxMeters: number;
  readonly typicalMeters: number;
  readonly measured: boolean;
}

const DARK_ALBEDO = 0.05;
const TYPICAL_ALBEDO = 0.14;
const BRIGHT_ALBEDO = 0.25;

export function estimateSize(absoluteMagnitude: number, measuredDiameterKm: number | null): SizeEstimate {
  if (measuredDiameterKm !== null) {
    const meters = measuredDiameterKm * 1000;
    return { minMeters: meters, maxMeters: meters, typicalMeters: meters, measured: true };
  }
  return {
    minMeters: diameterMeters(absoluteMagnitude, BRIGHT_ALBEDO),
    maxMeters: diameterMeters(absoluteMagnitude, DARK_ALBEDO),
    typicalMeters: diameterMeters(absoluteMagnitude, TYPICAL_ALBEDO),
    measured: false,
  };
}

function diameterMeters(absoluteMagnitude: number, albedo: number): number {
  return (1329 / Math.sqrt(albedo)) * 10 ** (-absoluteMagnitude / 5) * 1000;
}

export function formatMeters(meters: number): string {
  if (meters >= 1000) {
    return `${(meters / 1000).toLocaleString('pl-PL', { maximumFractionDigits: 1 })} km`;
  }
  return `${Math.round(meters).toLocaleString('pl-PL')} m`;
}

export function formatSize(size: SizeEstimate): string {
  return size.measured ? formatMeters(size.typicalMeters) : `${formatMeters(size.minMeters)}–${formatMeters(size.maxMeters)}`;
}
