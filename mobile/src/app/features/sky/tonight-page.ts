import { Component, computed, inject } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

import { MiniBar, MiniBars } from '../../shared/ui/mini-bars';
import { RequestState } from '../../shared/ui/request-state';
import { compassDirection } from '../../shared/util/compass';
import { kpDescription } from './aurora/aurora-outlook';
import { SkyStore } from './sky.store';

const HOUR_FORMAT: Intl.DateTimeFormatOptions = { hour: '2-digit', minute: '2-digit' };

@Component({
  selector: 'app-tonight-page',
  imports: [DatePipe, DecimalPipe, RouterLink, MiniBars, RequestState],
  templateUrl: './tonight-page.html',
  styleUrl: './tonight-page.scss',
})
export class TonightPage {
  protected readonly sky = inject(SkyStore);
  protected readonly direction = compassDirection;
  protected readonly kpDescription = kpDescription;
  protected readonly today = new Date();

  protected readonly cloudBars = computed<MiniBar[]>(() =>
    (this.sky.night.data()?.hours ?? []).map((hour, index) => ({
      key: hour.time.toISOString(),
      value: hour.cloudCover,
      caption: `${hour.time.toLocaleTimeString('pl-PL', HOUR_FORMAT)} — zachmurzenie ${hour.cloudCover}%`,
      tick: index % 3 === 0 ? `${hour.time.getHours()}:00` : undefined,
    })),
  );

  protected readonly kpBars = computed<MiniBar[]>(() =>
    this.sky.kpTonight().map((point) => ({
      key: point.time.toISOString(),
      value: point.kp,
      caption: `${point.time.toLocaleTimeString('pl-PL', HOUR_FORMAT)} — Kp ${point.kp.toFixed(1)}${point.kind === 'predicted' ? ' (prognoza)' : ''}`,
      tick: `${point.time.getHours()}:00`,
      tone: point.kp >= 7 ? 'danger' : point.kp >= 5 ? 'warning' : 'default',
    })),
  );

  protected readonly scoreTone = computed(() => {
    const value = this.sky.score()?.value ?? 0;
    return value >= 6 ? 'good' : value >= 4 ? 'fair' : 'poor';
  });

  protected percent(value: number): number {
    return Math.round(value * 100);
  }

  protected refresh(): void {
    this.sky.reload();
  }
}
