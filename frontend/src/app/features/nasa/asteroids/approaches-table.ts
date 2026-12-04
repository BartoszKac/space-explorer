import { Component, input } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';

import { Approach } from './asteroid.model';

@Component({
  selector: 'app-approaches-table',
  imports: [DatePipe, DecimalPipe],
  template: `
    <div class="table-wrapper">
      <table class="data-table">
        <thead>
          <tr>
            <th>Data</th>
            <th>Ciało</th>
            <th class="numeric">Prędkość (km/h)</th>
            <th class="numeric">Odległość (km)</th>
            <th class="numeric">Odległość (LD)</th>
          </tr>
        </thead>
        <tbody>
          @for (approach of approaches(); track approach.date + approach.orbitingBody) {
            <tr>
              <td class="tabular">{{ approach.date | date: 'dd.MM.yyyy' }}</td>
              <td>{{ approach.orbitingBody }}</td>
              <td class="numeric tabular">{{ approach.velocityKmPerHour | number: '1.0-0' }}</td>
              <td class="numeric tabular">{{ approach.missDistanceKm | number: '1.0-0' }}</td>
              <td class="numeric tabular">{{ approach.missDistanceLunar | number: '1.1-1' }}</td>
            </tr>
          } @empty {
            <tr>
              <td class="empty" colspan="5">Brak danych.</td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
})
export class ApproachesTable {
  readonly approaches = input.required<readonly Approach[]>();
}
