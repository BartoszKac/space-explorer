import { Component, inject, signal } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';

import { DateField } from '../../../shared/ui/date-field';
import { RequestState } from '../../../shared/ui/request-state';
import { today } from '../../../shared/util/dates';
import { viewOf } from '../../../shared/util/resource-view';
import { EpicApi } from './epic.api';

@Component({
  selector: 'app-epic-page',
  imports: [DatePipe, DecimalPipe, DateField, RequestState],
  templateUrl: './epic-page.html',
  styleUrl: './epic-page.scss',
})
export class EpicPage {
  protected readonly maxDate = today();
  protected readonly date = signal('');
  protected readonly images = inject(EpicApi).earthImages(this.date);
  protected readonly view = viewOf(this.images);
}
