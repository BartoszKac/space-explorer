import { Injectable } from '@angular/core';
import { httpResource } from '@angular/common/http';

import { AuroraReport } from './aurora.model';

@Injectable({ providedIn: 'root' })
export class AuroraApi {
  report() {
    return httpResource<AuroraReport>(() => '/api/noaa/aurora');
  }
}
