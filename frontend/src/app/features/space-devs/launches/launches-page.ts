import { Component, computed, inject } from '@angular/core';
import { DatePipe } from '@angular/common';

import { RequestState } from '../../../shared/ui/request-state';
import { StatCard } from '../../../shared/ui/stat-card';
import { countdown, currentTime } from '../../../shared/util/clock';
import { countryFlag } from '../../../shared/util/flags';
import { viewOf } from '../../../shared/util/resource-view';
import { LaunchStatusTonePipe } from './launch-status';
import { LaunchesApi } from './launches.api';

@Component({
  selector: 'app-launches-page',
  imports: [DatePipe, RequestState, StatCard, LaunchStatusTonePipe],
  templateUrl: './launches-page.html',
  styleUrl: './launches-page.scss',
})
export class LaunchesPage {
  protected readonly view = viewOf(inject(LaunchesApi).upcoming());
  protected readonly now = currentTime();
  protected readonly countdown = countdown;
  protected readonly flag = countryFlag;

  protected readonly upcoming = computed(() => (this.view.data() ?? []).filter((launch) => new Date(launch.net).getTime() > this.now()));

  protected readonly next = computed(() => this.upcoming()[0]);

  protected readonly providersCount = computed(() => new Set((this.view.data() ?? []).map((launch) => launch.provider)).size);
}
