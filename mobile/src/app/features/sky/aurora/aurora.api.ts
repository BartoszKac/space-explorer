import { Injectable } from '@angular/core';
import { httpResource } from '@angular/common/http';

import { API_URLS } from '../../../core/config/api-urls';
import { AuroraGrid, KpKind, KpPoint } from './aurora.model';

interface OvationPayload {
  readonly 'Observation Time': string;
  readonly 'Forecast Time': string;
  readonly coordinates: readonly (readonly [number, number, number])[];
}

interface KpPayload {
  readonly time_tag: string;
  readonly kp: number;
  readonly observed: KpKind;
}

const LONGITUDES = 360;
const LATITUDES = 181;

@Injectable({ providedIn: 'root' })
export class AuroraApi {
  ovation() {
    return httpResource(() => `${API_URLS.noaa}/json/ovation_aurora_latest.json`, {
      parse: (raw) => toGrid(raw as OvationPayload),
    });
  }

  kpForecast() {
    return httpResource(() => `${API_URLS.noaa}/products/noaa-planetary-k-index-forecast.json`, {
      parse: (raw) => (raw as KpPayload[]).map(toKpPoint),
    });
  }
}

function toGrid(payload: OvationPayload): AuroraGrid {
  const cells = new Uint8Array(LONGITUDES * LATITUDES);
  for (const [longitude, latitude, probability] of payload.coordinates) {
    cells[cellIndex(latitude, longitude)] = probability;
  }
  return {
    observedAt: new Date(payload['Observation Time']),
    forecastFor: new Date(payload['Forecast Time']),
    probabilityAt: (latitude, longitude) => cells[cellIndex(latitude, longitude)],
  };
}

function cellIndex(latitude: number, longitude: number): number {
  const lon = ((Math.round(longitude) % LONGITUDES) + LONGITUDES) % LONGITUDES;
  const lat = Math.min(90, Math.max(-90, Math.round(latitude))) + 90;
  return lon * LATITUDES + lat;
}

function toKpPoint(payload: KpPayload): KpPoint {
  return { time: new Date(`${payload.time_tag}Z`), kp: payload.kp, kind: payload.observed };
}
