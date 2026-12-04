import { Component, computed, inject, linkedSignal, signal } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';

import { RequestState } from '../../../shared/ui/request-state';
import { StatCard } from '../../../shared/ui/stat-card';
import { currentTime, every } from '../../../shared/util/clock';
import { distanceKm, formatCoordinate } from '../../../shared/util/geo';
import { viewOf } from '../../../shared/util/resource-view';
import { IssApi } from './iss.api';
import { IssMap } from './iss-map';
import { IssPosition } from './iss.model';

const POSITION_REFRESH_MS = 5000;
const TRACK_REFRESH_MS = 5 * 60 * 1000;
const WARSAW = { latitude: 52.23, longitude: 21.01 };

@Component({
  selector: 'app-iss-live-page',
  imports: [DatePipe, DecimalPipe, RequestState, StatCard, IssMap],
  templateUrl: './iss-live-page.html',
  styleUrl: './iss-live-page.scss',
})
export class IssLivePage {
  private readonly api = inject(IssApi);
  private readonly positionResource = this.api.position();
  private readonly trackResource = this.api.track();

  protected readonly positionView = viewOf(this.positionResource);
  protected readonly trackView = viewOf(this.trackResource);
  protected readonly follow = signal(true);
  protected readonly now = currentTime();

  protected readonly position = linkedSignal<IssPosition | undefined, IssPosition | undefined>({
    source: this.positionView.data,
    computation: (next, previous) => next ?? previous?.value,
  });

  protected readonly latitudeLabel = computed(() => {
    const position = this.position();
    return position ? formatCoordinate(position.latitude, 'N', 'S') : '—';
  });

  protected readonly longitudeLabel = computed(() => {
    const position = this.position();
    return position ? formatCoordinate(position.longitude, 'E', 'W') : '—';
  });

  protected readonly distanceFromWarsaw = computed(() => {
    const position = this.position();
    return position ? distanceKm(position, WARSAW) : null;
  });

  protected readonly secondsAgo = computed(() => {
    const position = this.position();
    return position ? Math.max(0, Math.round((this.now() - new Date(position.timestamp).getTime()) / 1000)) : null;
  });

  constructor() {
    every(POSITION_REFRESH_MS, () => this.positionResource.reload());
    every(TRACK_REFRESH_MS, () => this.trackResource.reload());
  }

  protected toggleFollow(event: Event): void {
    this.follow.set((event.target as HTMLInputElement).checked);
  }
}
