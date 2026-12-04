import { Component, computed, inject, input } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

import { RequestState } from '../../../shared/ui/request-state';
import { StatCard } from '../../../shared/ui/stat-card';
import { viewOf } from '../../../shared/util/resource-view';
import { ApproachesTable } from './approaches-table';
import { AsteroidsApi } from './asteroids.api';

const DAYS_IN_YEAR = 365.25;

@Component({
  selector: 'app-asteroid-details-page',
  imports: [DatePipe, DecimalPipe, RouterLink, RequestState, StatCard, ApproachesTable],
  templateUrl: './asteroid-details-page.html',
  styleUrl: './asteroid-details-page.scss',
})
export class AsteroidDetailsPage {
  readonly id = input.required<string>();

  protected readonly details = inject(AsteroidsApi).details(this.id);
  protected readonly view = viewOf(this.details);
  protected readonly periodYears = computed(() => (this.view.data()?.orbit.periodDays ?? 0) / DAYS_IN_YEAR);
}
