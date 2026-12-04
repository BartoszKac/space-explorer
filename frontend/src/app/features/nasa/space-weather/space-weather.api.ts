import { Injectable, Signal } from '@angular/core';
import { httpResource } from '@angular/common/http';

import { SpaceWeatherReport } from './space-weather.model';

@Injectable({ providedIn: 'root' })
export class SpaceWeatherApi {
  report(startDate: Signal<string>, endDate: Signal<string>) {
    return httpResource<SpaceWeatherReport>(() => ({
      url: '/api/nasa/space-weather',
      params: { startDate: startDate(), endDate: endDate() },
    }));
  }
}
