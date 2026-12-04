import { Injectable, Signal } from '@angular/core';
import { httpResource } from '@angular/common/http';

import { nonEmptyParams } from '../../../shared/util/query-params';
import { EarthImage } from './earth-image.model';

@Injectable({ providedIn: 'root' })
export class EpicApi {
  earthImages(date: Signal<string>) {
    return httpResource<EarthImage[]>(() => ({
      url: '/api/nasa/epic',
      params: nonEmptyParams({ date: date() }),
    }));
  }
}
