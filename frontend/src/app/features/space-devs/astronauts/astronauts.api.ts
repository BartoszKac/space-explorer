import { Injectable } from '@angular/core';
import { httpResource } from '@angular/common/http';

import { Astronaut } from './astronaut.model';

@Injectable({ providedIn: 'root' })
export class AstronautsApi {
  inSpace() {
    return httpResource<Astronaut[]>(() => '/api/space-devs/astronauts');
  }
}
