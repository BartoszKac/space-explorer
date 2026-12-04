import { Component, inject, signal } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';

import { DateField } from '../../../shared/ui/date-field';
import { RequestState } from '../../../shared/ui/request-state';
import { StatCard } from '../../../shared/ui/stat-card';
import { toIsoDate, today } from '../../../shared/util/dates';
import { viewOf } from '../../../shared/util/resource-view';
import { CmeSpeedLevelPipe } from './cme-speed';
import { SpaceWeatherApi } from './space-weather.api';

const DEFAULT_RANGE_DAYS = 30;

function daysAgo(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return toIsoDate(date);
}

@Component({
  selector: 'app-space-weather-page',
  imports: [DatePipe, DecimalPipe, DateField, RequestState, StatCard, CmeSpeedLevelPipe],
  templateUrl: './space-weather-page.html',
  styleUrl: './space-weather-page.scss',
})
export class SpaceWeatherPage {
  protected readonly maxDate = today();
  protected readonly startDate = signal(daysAgo(DEFAULT_RANGE_DAYS - 1));
  protected readonly endDate = signal(today());
  protected readonly report = inject(SpaceWeatherApi).report(this.startDate, this.endDate);
  protected readonly view = viewOf(this.report);
}
