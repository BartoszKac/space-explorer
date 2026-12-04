import { Injectable, Signal } from '@angular/core';
import { httpResource } from '@angular/common/http';

import { API_URLS } from '../../../core/config/api-urls';
import { AsteroidDetails } from './asteroid-details.model';

interface NamedValue {
  readonly name: string;
  readonly value: string | null;
}

interface SbdbPayload {
  readonly object?: {
    readonly fullname: string;
    readonly shortname?: string;
    readonly des: string;
    readonly pha: boolean;
    readonly orbit_class: { readonly code: string; readonly name: string };
  };
  readonly orbit?: {
    readonly epoch: string;
    readonly moid: string | null;
    readonly elements: readonly NamedValue[];
  };
  readonly phys_par?: readonly NamedValue[];
}

@Injectable({ providedIn: 'root' })
export class SbdbApi {
  details(designation: Signal<string>) {
    return httpResource(() => `${API_URLS.jpl}/sbdb.api?sstr=${encodeURIComponent(designation())}&phys-par=true`, {
      parse: (raw) => toDetails(raw as SbdbPayload),
    });
  }
}

function toDetails(payload: SbdbPayload): AsteroidDetails {
  if (!payload.object || !payload.orbit) {
    throw new Error('Object not found');
  }
  const element = valueReader(payload.orbit.elements);
  const physical = valueReader(payload.phys_par ?? []);
  return {
    fullName: payload.object.fullname.trim().replace(/^\((.*)\)$/, '$1'),
    shortName: payload.object.shortname ?? payload.object.des,
    potentiallyHazardous: payload.object.pha,
    orbitClassCode: payload.object.orbit_class.code,
    orbitClassName: payload.object.orbit_class.name,
    minimumOrbitDistanceAu: numberOrNull(payload.orbit.moid),
    orbit: {
      semiMajorAxisAu: element('a') ?? 1,
      eccentricity: element('e') ?? 0,
      inclinationDeg: element('i') ?? 0,
      ascendingNodeDeg: element('om') ?? 0,
      perihelionArgumentDeg: element('w') ?? 0,
      meanAnomalyDeg: element('ma') ?? 0,
      meanMotionDegPerDay: element('n') ?? 0,
      epochJulian: Number(payload.orbit.epoch),
    },
    periodDays: element('per'),
    absoluteMagnitude: physical('H'),
    diameterKm: physical('diameter'),
    albedo: physical('albedo'),
    rotationHours: physical('rot_per'),
  };
}

function valueReader(values: readonly NamedValue[]): (name: string) => number | null {
  return (name) => numberOrNull(values.find((entry) => entry.name === name)?.value ?? null);
}

function numberOrNull(value: string | null): number | null {
  if (value === null || value === '') {
    return null;
  }
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}
