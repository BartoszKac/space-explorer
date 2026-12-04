import { Component, inject, signal } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

import { DateField } from '../../../shared/ui/date-field';
import { RequestState } from '../../../shared/ui/request-state';
import { StatCard } from '../../../shared/ui/stat-card';
import { today } from '../../../shared/util/dates';
import { viewOf } from '../../../shared/util/resource-view';
import { AsteroidsApi } from './asteroids.api';

@Component({
  selector: 'app-asteroids-page',
  imports: [DatePipe, DecimalPipe, RouterLink, DateField, RequestState, StatCard],
  templateUrl: './asteroids-page.html',
})
export class AsteroidsPage {
  protected readonly startDate = signal(today());
  protected readonly endDate = signal(today());
  protected readonly feed = inject(AsteroidsApi).feed(this.startDate, this.endDate);
  protected readonly view = viewOf(this.feed);
}
