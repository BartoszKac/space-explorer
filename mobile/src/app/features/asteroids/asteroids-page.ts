import { Component, computed, inject, signal } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

import { RequestState } from '../../shared/ui/request-state';
import { viewOf } from '../../shared/util/resource-view';
import { APPROACH_FILTERS, ApproachFilter, groupByMonth, matchesFilter } from './approaches/approach-filter';
import { CloseApproachesApi } from './approaches/close-approaches.api';
import { CloseApproach } from './approaches/close-approach.model';
import { formatSize } from './size/size-estimate';
import { compareSize, describeComparison } from './size/size-references';

const SCALE_LUNAR_DISTANCES = 20;

@Component({
  selector: 'app-asteroids-page',
  imports: [DatePipe, DecimalPipe, RouterLink, RequestState],
  templateUrl: './asteroids-page.html',
  styleUrl: './asteroids-page.scss',
})
export class AsteroidsPage {
  protected readonly view = viewOf(inject(CloseApproachesApi).upcomingYear(), 'Nie udało się pobrać danych z NASA JPL.');
  protected readonly filters = APPROACH_FILTERS;
  protected readonly filter = signal<ApproachFilter>('all');
  protected readonly moonPosition = (1 / SCALE_LUNAR_DISTANCES) * 100;

  protected readonly approaches = computed(() => (this.view.data() ?? []).filter((approach) => approach.date > new Date()));
  protected readonly months = computed(() => groupByMonth(this.approaches().filter((approach) => matchesFilter(approach, this.filter()))));
  protected readonly next = computed(() => this.approaches()[0]);
  protected readonly closest = computed(() => minBy(this.approaches(), (approach) => approach.distanceKm));
  protected readonly largest = computed(() => minBy(this.approaches(), (approach) => -approach.size.typicalMeters));
  protected readonly closerThanMoon = computed(() => this.approaches().filter((approach) => approach.distanceLunar < 1).length);

  protected likeness(approach: CloseApproach): string {
    return describeComparison(compareSize(approach.size.typicalMeters));
  }

  protected sizeText(approach: CloseApproach): string {
    return formatSize(approach.size);
  }

  protected distancePosition(approach: CloseApproach): number {
    return Math.min(100, (approach.distanceLunar / SCALE_LUNAR_DISTANCES) * 100);
  }

  protected whenLabel(date: Date): string {
    const days = Math.max(0, Math.round((startOfDay(date) - startOfDay(new Date())) / 86_400_000));
    if (days === 0) {
      return 'dziś';
    }
    return days === 1 ? 'jutro' : `za ${days} dni`;
  }
}

function startOfDay(date: Date): number {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
}

function minBy<T>(items: readonly T[], measure: (item: T) => number): T | undefined {
  return items.reduce<T | undefined>((best, item) => (best === undefined || measure(item) < measure(best) ? item : best), undefined);
}
