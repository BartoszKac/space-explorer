import { Component, computed, inject, signal } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';

import { RequestState } from '../../../shared/ui/request-state';
import { viewOf } from '../../../shared/util/resource-view';
import { GalleryApi } from './gallery.api';
import { GalleryImage } from './gallery.model';

const DEFAULT_QUERY = 'nebula';
const MAX_PAGE = 100;

@Component({
  selector: 'app-gallery-page',
  imports: [DatePipe, DecimalPipe, RequestState],
  templateUrl: './gallery-page.html',
  styleUrl: './gallery-page.scss',
  host: { '(document:keydown.escape)': 'selected.set(null)' },
})
export class GalleryPage {
  protected readonly suggestions = ['nebula', 'saturn', 'apollo 11', 'hubble', 'mars', 'iss', 'black hole', 'aurora'];
  protected readonly query = signal(DEFAULT_QUERY);
  protected readonly page = signal(1);
  protected readonly selected = signal<GalleryImage | null>(null);
  protected readonly result = inject(GalleryApi).search(this.query, this.page);
  protected readonly view = viewOf(this.result);
  protected readonly lastPage = computed(() => {
    const data = this.view.data();
    return data ? Math.min(MAX_PAGE, Math.max(1, Math.ceil(data.totalHits / data.pageSize))) : 1;
  });

  protected search(event: SubmitEvent, input: HTMLInputElement): void {
    event.preventDefault();
    this.searchFor(input.value);
  }

  protected searchFor(value: string): void {
    const trimmed = value.trim();
    if (trimmed) {
      this.page.set(1);
      this.query.set(trimmed);
    }
  }

  protected goToPage(page: number): void {
    this.page.set(page);
  }
}
