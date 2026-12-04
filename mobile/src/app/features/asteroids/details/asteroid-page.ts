import { Component, computed, inject, input, signal } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

import { RequestState } from '../../../shared/ui/request-state';
import { viewOf } from '../../../shared/util/resource-view';
import { julianDate, KM_PER_AU, KM_PER_LUNAR_DISTANCE } from '../../../shared/util/units';
import { CloseApproachesApi } from '../approaches/close-approaches.api';
import { ImpactCard } from '../impact/impact-card';
import { OrbitView } from '../orbit/orbit-view';
import { estimateSize } from '../size/size-estimate';
import { SizeComparison } from '../size/size-comparison';
import { orbitClassDescription } from './orbit-class';
import { SbdbApi } from './sbdb.api';

type OrbitMoment = 'now' | 'approach';

const VISIBLE_APPROACHES = 6;

@Component({
  selector: 'app-asteroid-page',
  imports: [DatePipe, DecimalPipe, RouterLink, RequestState, SizeComparison, ImpactCard, OrbitView],
  templateUrl: './asteroid-page.html',
  styleUrl: './asteroid-page.scss',
})
export class AsteroidPage {
  readonly designation = input.required<string>();

  protected readonly details = viewOf(inject(SbdbApi).details(this.designation), 'Nie znaleziono tej asteroidy w bazie JPL.');
  protected readonly approachesView = viewOf(inject(CloseApproachesApi).futureApproachesOf(this.designation));
  protected readonly moment = signal<OrbitMoment>('now');

  protected readonly approaches = computed(() => (this.approachesView.data() ?? []).slice(0, VISIBLE_APPROACHES));
  protected readonly next = computed(() => this.approaches()[0]);

  protected readonly size = computed(() => {
    const details = this.details.data();
    const next = this.next();
    if (details?.absoluteMagnitude != null) {
      return estimateSize(details.absoluteMagnitude, details.diameterKm);
    }
    return next?.size;
  });

  protected readonly orbitJulian = computed(() => {
    const next = this.next();
    return julianDate(this.moment() === 'approach' && next ? next.date : new Date());
  });

  protected readonly orbitClass = computed(() => {
    const details = this.details.data();
    return details ? orbitClassDescription(details.orbitClassCode, details.orbitClassName) : '';
  });

  protected readonly minimumOrbitDistanceLunar = computed(() => {
    const moid = this.details.data()?.minimumOrbitDistanceAu;
    return moid == null ? null : (moid * KM_PER_AU) / KM_PER_LUNAR_DISTANCE;
  });
}
