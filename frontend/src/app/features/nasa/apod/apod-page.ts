import { Component, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';

import { DateField } from '../../../shared/ui/date-field';
import { RequestState } from '../../../shared/ui/request-state';
import { today } from '../../../shared/util/dates';
import { viewOf } from '../../../shared/util/resource-view';
import { ApodApi } from './apod.api';

const FIRST_APOD_DATE = '1995-06-16';

@Component({
  selector: 'app-apod-page',
  imports: [DatePipe, DateField, RequestState],
  templateUrl: './apod-page.html',
  styleUrl: './apod-page.scss',
})
export class ApodPage {
  protected readonly minDate = FIRST_APOD_DATE;
  protected readonly maxDate = today();
  protected readonly date = signal('');
  protected readonly apod = inject(ApodApi).pictureOfTheDay(this.date);
  protected readonly view = viewOf(this.apod);
}
