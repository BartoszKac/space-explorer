import { Injectable, Signal } from '@angular/core';
import { httpResource } from '@angular/common/http';

import { API_URLS } from '../../../core/config/api-urls';
import { fromJulianDate, KM_PER_AU, KM_PER_LUNAR_DISTANCE } from '../../../shared/util/units';
import { estimateSize } from '../size/size-estimate';
import { CloseApproach } from './close-approach.model';

interface CadPayload {
  readonly fields?: readonly string[];
  readonly data?: readonly (readonly (string | null)[])[];
}

const UPCOMING_QUERY = 'date-min=now&date-max=%2B365&dist-max=0.05&diameter=true&fullname=true&sort=date';
const OBJECT_HORIZON = 'date-min=now&date-max=2100-01-01&dist-max=0.2&diameter=true&fullname=true&sort=date';

@Injectable({ providedIn: 'root' })
export class CloseApproachesApi {
  upcomingYear() {
    return httpResource(() => `${API_URLS.jpl}/cad.api?${UPCOMING_QUERY}`, { parse: (raw) => toApproaches(raw as CadPayload) });
  }

  futureApproachesOf(designation: Signal<string>) {
    return httpResource(() => `${API_URLS.jpl}/cad.api?des=${encodeURIComponent(designation())}&${OBJECT_HORIZON}`, {
      parse: (raw) => toApproaches(raw as CadPayload),
    });
  }
}

function toApproaches(payload: CadPayload): CloseApproach[] {
  const fields = payload.fields ?? [];
  const column = (name: string) => fields.indexOf(name);
  const columns = {
    designation: column('des'),
    julianDate: column('jd'),
    distance: column('dist'),
    relativeVelocity: column('v_rel'),
    infinityVelocity: column('v_inf'),
    magnitude: column('h'),
    diameter: column('diameter'),
    fullName: column('fullname'),
  };
  return (payload.data ?? []).map((row) => {
    const distanceKm = Number(row[columns.distance]) * KM_PER_AU;
    const absoluteMagnitude = Number(row[columns.magnitude]);
    const diameter = row[columns.diameter];
    return {
      designation: String(row[columns.designation]),
      name: (row[columns.fullName] ?? String(row[columns.designation])).trim().replace(/^\((.*)\)$/, '$1'),
      date: fromJulianDate(Number(row[columns.julianDate])),
      distanceKm,
      distanceLunar: distanceKm / KM_PER_LUNAR_DISTANCE,
      relativeVelocityKmS: Number(row[columns.relativeVelocity]),
      infinityVelocityKmS: Number(row[columns.infinityVelocity]),
      absoluteMagnitude,
      size: estimateSize(absoluteMagnitude, diameter === null ? null : Number(diameter)),
    };
  });
}
