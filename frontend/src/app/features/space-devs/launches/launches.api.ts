import { Injectable } from '@angular/core';
import { httpResource } from '@angular/common/http';

import { Launch } from './launch.model';

@Injectable({ providedIn: 'root' })
export class LaunchesApi {
  upcoming() {
    return httpResource<Launch[]>(() => '/api/space-devs/launches');
  }
}
