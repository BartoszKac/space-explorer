import { Injectable, Signal } from '@angular/core';
import { httpResource } from '@angular/common/http';

import { GallerySearchResult } from './gallery.model';

@Injectable({ providedIn: 'root' })
export class GalleryApi {
  search(query: Signal<string>, page: Signal<number>) {
    return httpResource<GallerySearchResult>(() => ({
      url: '/api/nasa/gallery',
      params: { query: query(), page: page() },
    }));
  }
}
