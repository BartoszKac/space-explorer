import { Component, computed, inject, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';

import { BarChart, ChartBar } from '../../../shared/ui/bar-chart';
import { RequestState } from '../../../shared/ui/request-state';
import { StatCard } from '../../../shared/ui/stat-card';
import { viewOf } from '../../../shared/util/resource-view';
import { ExoplanetFilters, ExoplanetSort } from './exoplanet.model';
import { ExoplanetsApi } from './exoplanets.api';

const TICK_EVERY_YEARS = 5;

@Component({
  selector: 'app-exoplanets-page',
  imports: [DecimalPipe, BarChart, RequestState, StatCard],
  templateUrl: './exoplanets-page.html',
  styleUrl: './exoplanets-page.scss',
})
export class ExoplanetsPage {
  protected readonly sortOptions: readonly { value: ExoplanetSort; label: string }[] = [
    { value: 'NEWEST', label: 'Najnowsze odkrycia' },
    { value: 'NEAREST', label: 'Najbliższe' },
    { value: 'LARGEST', label: 'Największe' },
    { value: 'SMALLEST', label: 'Najmniejsze' },
    { value: 'HEAVIEST', label: 'Najcięższe' },
  ];

  protected readonly filters = signal<ExoplanetFilters>({
    search: '',
    method: '',
    habitableOnly: false,
    sort: 'NEWEST',
    page: 1,
  });

  protected readonly view = viewOf(inject(ExoplanetsApi).find(this.filters));

  protected readonly lastPage = computed(() => {
    const data = this.view.data();
    return data ? Math.max(1, Math.ceil(data.totalMatching / data.pageSize)) : 1;
  });

  protected readonly discoveryBars = computed<ChartBar[]>(() =>
    (this.view.data()?.stats.discoveriesByYear ?? []).map((entry) => ({
      key: String(entry.year),
      value: entry.count,
      tooltip: `${entry.year}: ${entry.count} planet`,
      tick: entry.year % TICK_EVERY_YEARS === 0 ? String(entry.year) : undefined,
    })),
  );

  protected readonly methodShares = computed(() => {
    const stats = this.view.data()?.stats;
    if (!stats) {
      return [];
    }
    return stats.discoveryMethods.map((method) => ({
      ...method,
      percent: (method.count / stats.totalPlanets) * 100,
    }));
  });

  protected update(change: Partial<ExoplanetFilters>): void {
    this.filters.update((current) => ({ ...current, page: 1, ...change }));
  }

  protected search(event: SubmitEvent, input: HTMLInputElement): void {
    event.preventDefault();
    this.update({ search: input.value.trim() });
  }

  protected goToPage(page: number): void {
    this.filters.update((current) => ({ ...current, page }));
  }

  protected selectValue(event: Event): string {
    return (event.target as HTMLSelectElement).value;
  }

  protected changeSort(event: Event): void {
    this.update({ sort: this.selectValue(event) as ExoplanetSort });
  }

  protected isChecked(event: Event): boolean {
    return (event.target as HTMLInputElement).checked;
  }
}
