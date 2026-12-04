import { Injectable, Signal } from '@angular/core';
import { httpResource } from '@angular/common/http';

import { AsteroidDetails, AsteroidFeed } from './asteroid.model';

@Injectable({ providedIn: 'root' })
export class AsteroidsApi {
  feed(startDate: Signal<string>, endDate: Signal<string>) {
    return httpResource<AsteroidFeed>(() => ({
      url: '/api/nasa/asteroids',
      params: { startDate: startDate(), endDate: endDate() },
    }));
  }

  details(id: Signal<string>) {
    return httpResource<AsteroidDetails>(() => `/api/nasa/asteroids/${encodeURIComponent(id())}`);
  }
}
