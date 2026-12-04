import { toRadians } from '../../../shared/util/units';

export interface OrbitElements {
  readonly semiMajorAxisAu: number;
  readonly eccentricity: number;
  readonly inclinationDeg: number;
  readonly ascendingNodeDeg: number;
  readonly perihelionArgumentDeg: number;
  readonly meanAnomalyDeg: number;
  readonly meanMotionDegPerDay: number;
  readonly epochJulian: number;
}

export interface Vector3 {
  readonly x: number;
  readonly y: number;
  readonly z: number;
}

const J2000 = 2_451_545;
const KEPLER_ITERATIONS = 12;

export const PLANETS = {
  venus: planet(0.72333566, 0.00677672, 3.39467605, 76.67984255, 131.60246718, 181.9790995, 1.60213034),
  earth: planet(1.00000261, 0.01671123, 0, 0, 102.93768193, 100.46457166, 0.98560912),
  mars: planet(1.52371034, 0.0933941, 1.84969142, 49.55953891, -23.94362959, -4.55343205, 0.52402068),
} as const;

function planet(a: number, e: number, i: number, node: number, longitudeOfPerihelion: number, meanLongitude: number, n: number): OrbitElements {
  return {
    semiMajorAxisAu: a,
    eccentricity: e,
    inclinationDeg: i,
    ascendingNodeDeg: node,
    perihelionArgumentDeg: longitudeOfPerihelion - node,
    meanAnomalyDeg: meanLongitude - longitudeOfPerihelion,
    meanMotionDegPerDay: n,
    epochJulian: J2000,
  };
}

export function orbitPath(elements: OrbitElements, segments = 256): Vector3[] {
  return Array.from({ length: segments + 1 }, (_, index) => pointAtEccentricAnomaly(elements, (index / segments) * 2 * Math.PI));
}

export function positionAt(elements: OrbitElements, julian: number): Vector3 {
  const meanAnomaly = toRadians(elements.meanAnomalyDeg + elements.meanMotionDegPerDay * (julian - elements.epochJulian));
  return pointAtEccentricAnomaly(elements, solveKepler(meanAnomaly, elements.eccentricity));
}

export function aphelionAu(elements: OrbitElements): number {
  return elements.semiMajorAxisAu * (1 + elements.eccentricity);
}

function solveKepler(meanAnomaly: number, eccentricity: number): number {
  let eccentricAnomaly = eccentricity < 0.8 ? meanAnomaly : Math.PI;
  for (let step = 0; step < KEPLER_ITERATIONS; step++) {
    eccentricAnomaly -= (eccentricAnomaly - eccentricity * Math.sin(eccentricAnomaly) - meanAnomaly) / (1 - eccentricity * Math.cos(eccentricAnomaly));
  }
  return eccentricAnomaly;
}

function pointAtEccentricAnomaly(elements: OrbitElements, eccentricAnomaly: number): Vector3 {
  const a = elements.semiMajorAxisAu;
  const e = elements.eccentricity;
  const xOrbit = a * (Math.cos(eccentricAnomaly) - e);
  const yOrbit = a * Math.sqrt(1 - e * e) * Math.sin(eccentricAnomaly);
  const node = toRadians(elements.ascendingNodeDeg);
  const argument = toRadians(elements.perihelionArgumentDeg);
  const inclination = toRadians(elements.inclinationDeg);
  const cosNode = Math.cos(node);
  const sinNode = Math.sin(node);
  const cosArgument = Math.cos(argument);
  const sinArgument = Math.sin(argument);
  const cosInclination = Math.cos(inclination);
  return {
    x: (cosNode * cosArgument - sinNode * sinArgument * cosInclination) * xOrbit + (-cosNode * sinArgument - sinNode * cosArgument * cosInclination) * yOrbit,
    y: (sinNode * cosArgument + cosNode * sinArgument * cosInclination) * xOrbit + (-sinNode * sinArgument + cosNode * cosArgument * cosInclination) * yOrbit,
    z: sinArgument * Math.sin(inclination) * xOrbit + cosArgument * Math.sin(inclination) * yOrbit,
  };
}
