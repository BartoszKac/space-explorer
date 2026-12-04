import { Injectable, Signal } from '@angular/core';
import { httpResource } from '@angular/common/http';

import { nonEmptyParams } from '../../../shared/util/query-params';
import { ExoplanetFilters, ExoplanetPage } from './exoplanet.model';

@Injectable({ providedIn: 'root' })
export class ExoplanetsApi {
  find(filters: Signal<ExoplanetFilters>) {
    return httpResource<ExoplanetPage>(() => {
      const { search, method, habitableOnly, sort, page } = filters();
      return {
        url: '/api/nasa/exoplanets',
        params: nonEmptyParams({ search, method, habitableOnly: String(habitableOnly), sort, page: String(page) }),
      };
    });
  }
}
