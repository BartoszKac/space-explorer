import { Injectable, Signal } from '@angular/core';
import { httpResource } from '@angular/common/http';

import { nonEmptyParams } from '../../../shared/util/query-params';
import { Apod } from './apod.model';

@Injectable({ providedIn: 'root' })
export class ApodApi {
  pictureOfTheDay(date: Signal<string>) {
    return httpResource<Apod>(() => ({
      url: '/api/nasa/apod',
      params: nonEmptyParams({ date: date() }),
    }));
  }
}
