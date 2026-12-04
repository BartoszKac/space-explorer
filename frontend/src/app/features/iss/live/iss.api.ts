import { Injectable } from '@angular/core';
import { httpResource } from '@angular/common/http';

import { IssPosition, IssTrack } from './iss.model';

@Injectable({ providedIn: 'root' })
export class IssApi {
  position() {
    return httpResource<IssPosition>(() => '/api/iss/position');
  }

  track() {
    return httpResource<IssTrack>(() => '/api/iss/track');
  }
}
