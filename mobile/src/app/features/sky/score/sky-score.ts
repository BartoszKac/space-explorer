import { clamp } from '../../../shared/util/units';

export interface SkyScoreInput {
  readonly averageCloudCover: number;
  readonly auroraChance: number;
  readonly kpMax: number;
  readonly kpNeeded: number;
  readonly visibleIssPasses: number;
}

export interface SkyScore {
  readonly value: number;
  readonly verdict: string;
  readonly clearSky: number;
  readonly aurora: number;
  readonly iss: number;
}

const BASE_WEIGHT = 0.4;
const AURORA_WEIGHT = 0.35;
const ISS_WEIGHT = 0.25;
const FULL_AURORA_CHANCE = 20;
const FULL_ISS_PASSES = 2;

export function skyScore(input: SkyScoreInput): SkyScore {
  const clearSky = clamp(1 - input.averageCloudCover / 100, 0, 1);
  const aurora = clamp(Math.max(input.auroraChance / FULL_AURORA_CHANCE, (input.kpMax - input.kpNeeded + 1) / 2), 0, 1);
  const iss = clamp(input.visibleIssPasses / FULL_ISS_PASSES, 0, 1);
  const value = Math.round(10 * clearSky * (BASE_WEIGHT + AURORA_WEIGHT * aurora + ISS_WEIGHT * iss) * 10) / 10;
  return { value, verdict: verdictFor(value), clearSky, aurora, iss };
}

function verdictFor(value: number): string {
  if (value >= 8) {
    return 'Wyjątkowa noc — wychodź!';
  }
  if (value >= 6) {
    return 'Warto wyjść i spojrzeć w górę';
  }
  if (value >= 4) {
    return 'Gwiazdy będą, fajerwerków brak';
  }
  return value >= 2 ? 'Słabe warunki' : 'Chmury wygrywają — zostań w domu';
}
