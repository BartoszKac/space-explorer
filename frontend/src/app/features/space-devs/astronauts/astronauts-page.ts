import { Component, computed, inject } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';

import { RequestState } from '../../../shared/ui/request-state';
import { StatCard } from '../../../shared/ui/stat-card';
import { currentTime, daysBetween } from '../../../shared/util/clock';
import { countryFlag } from '../../../shared/util/flags';
import { viewOf } from '../../../shared/util/resource-view';
import { AstronautsApi } from './astronauts.api';

const CLOCK_INTERVAL_MS = 60_000;

@Component({
  selector: 'app-astronauts-page',
  imports: [DatePipe, DecimalPipe, RequestState, StatCard],
  templateUrl: './astronauts-page.html',
  styleUrl: './astronauts-page.scss',
})
export class AstronautsPage {
  protected readonly view = viewOf(inject(AstronautsApi).inSpace());
  protected readonly now = currentTime(CLOCK_INTERVAL_MS);
  protected readonly flag = countryFlag;
  protected readonly daysSince = daysBetween;

  protected readonly agencies = computed(() => {
    const counts = new Map<string, number>();
    (this.view.data() ?? []).forEach((astronaut) => {
      const agency = astronaut.agencyAbbrev ?? astronaut.agency ?? '—';
      counts.set(agency, (counts.get(agency) ?? 0) + 1);
    });
    return [...counts.entries()].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count);
  });

  protected readonly mostExperienced = computed(() =>
    [...(this.view.data() ?? [])].sort((a, b) => b.daysInSpace - a.daysInSpace)[0],
  );
}
