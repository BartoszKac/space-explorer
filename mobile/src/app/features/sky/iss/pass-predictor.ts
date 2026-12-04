import {
  degreesToRadians,
  ecfToLookAngles,
  eciToEcf,
  GeodeticLocation,
  gstime,
  jday,
  propagate,
  SatRec,
  shadowFraction,
  sunPos,
  twoline2satrec,
} from 'satellite.js';

import { Place } from '../../../core/location/place';
import { KM_PER_AU, toDegrees } from '../../../shared/util/units';
import { IssPass, Tle } from './iss-pass.model';

const STEP_MS = 20_000;
const MIN_ELEVATION_DEGREES = 10;
const CIVIL_TWILIGHT_DEGREES = -6;
const SUNLIT_SHADOW_FRACTION = 0.5;
const ISS_STANDARD_MAGNITUDE = -1.8;
const STANDARD_RANGE_KM = 1000;

interface Sample {
  readonly time: Date;
  readonly elevation: number;
  readonly azimuth: number;
  readonly rangeKm: number;
  readonly visible: boolean;
}

export function predictPasses(tle: Tle, place: Place, from: Date, hours: number): IssPass[] {
  const satellite = twoline2satrec(tle.line1, tle.line2);
  const observer: GeodeticLocation = {
    latitude: degreesToRadians(place.latitude),
    longitude: degreesToRadians(place.longitude),
    height: 0.1,
  };
  const passes: IssPass[] = [];
  let current: Sample[] = [];
  const end = from.getTime() + hours * 60 * 60 * 1000;
  for (let time = from.getTime(); time <= end; time += STEP_MS) {
    const sample = observe(satellite, observer, new Date(time));
    if (sample && sample.elevation >= MIN_ELEVATION_DEGREES) {
      current.push(sample);
    } else if (current.length > 0) {
      passes.push(toPass(current));
      current = [];
    }
  }
  return passes;
}

function observe(satellite: SatRec, observer: GeodeticLocation, time: Date): Sample | null {
  const state = propagate(satellite, time);
  if (!state) {
    return null;
  }
  const gmst = gstime(time);
  const look = ecfToLookAngles(observer, eciToEcf(state.position, gmst));
  const elevation = toDegrees(look.elevation);
  if (elevation < MIN_ELEVATION_DEGREES) {
    return { time, elevation, azimuth: toDegrees(look.azimuth), rangeKm: look.rangeSat, visible: false };
  }
  const sun = sunPos(jday(time)).rsun;
  const sunKm = { x: sun.x * KM_PER_AU, y: sun.y * KM_PER_AU, z: sun.z * KM_PER_AU };
  const sunElevation = toDegrees(ecfToLookAngles(observer, eciToEcf(sunKm, gmst)).elevation);
  const sunlit = shadowFraction(sun, state.position) < SUNLIT_SHADOW_FRACTION;
  return {
    time,
    elevation,
    azimuth: toDegrees(look.azimuth),
    rangeKm: look.rangeSat,
    visible: sunlit && sunElevation < CIVIL_TWILIGHT_DEGREES,
  };
}

function toPass(samples: readonly Sample[]): IssPass {
  const peak = samples.reduce((best, sample) => (sample.elevation > best.elevation ? sample : best));
  const visibleSamples = samples.filter((sample) => sample.visible);
  const shown = visibleSamples.length > 0 ? visibleSamples : samples;
  const nearest = visibleSamples.reduce<Sample | null>((best, sample) => (!best || sample.rangeKm < best.rangeKm ? sample : best), null);
  return {
    start: samples[0].time,
    end: samples[samples.length - 1].time,
    peak: peak.time,
    maxElevation: Math.round(peak.elevation),
    visible: visibleSamples.length > 0,
    visibleFrom: visibleSamples[0]?.time ?? null,
    visibleTo: visibleSamples[visibleSamples.length - 1]?.time ?? null,
    appearAzimuth: shown[0].azimuth,
    vanishAzimuth: shown[shown.length - 1].azimuth,
    magnitude: nearest ? Math.round((ISS_STANDARD_MAGNITUDE + 5 * Math.log10(nearest.rangeKm / STANDARD_RANGE_KM)) * 10) / 10 : null,
  };
}
