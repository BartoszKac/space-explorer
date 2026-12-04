import { Component, computed, inject } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';

import { BarChart, ChartBar } from '../../../shared/ui/bar-chart';
import { RequestState } from '../../../shared/ui/request-state';
import { StatCard } from '../../../shared/ui/stat-card';
import { every } from '../../../shared/util/clock';
import { viewOf } from '../../../shared/util/resource-view';
import { AuroraVerdict, KpPoint } from './aurora.model';
import { AuroraApi } from './aurora.api';
import { kpDescription, kpTone } from './kp-scale';

const REFRESH_MS = 5 * 60 * 1000;
const KP_SCALE_MAX = 9;

const VERDICT_LABELS: Record<AuroraVerdict, string> = {
  HIGH: 'Wysoka',
  POSSIBLE: 'Możliwa',
  LOW: 'Niska',
};

const KIND_LABELS: Record<KpPoint['kind'], string> = {
  OBSERVED: 'zmierzony',
  ESTIMATED: 'szacowany',
  PREDICTED: 'prognoza',
};

@Component({
  selector: 'app-aurora-page',
  imports: [DatePipe, DecimalPipe, BarChart, RequestState, StatCard],
  templateUrl: './aurora-page.html',
  styleUrl: './aurora-page.scss',
})
export class AuroraPage {
  private readonly report = inject(AuroraApi).report();

  protected readonly view = viewOf(this.report);
  protected readonly kpScaleMax = KP_SCALE_MAX;
  protected readonly verdictLabels = VERDICT_LABELS;
  protected readonly describeKp = kpDescription;

  protected readonly kpBars = computed<ChartBar[]>(() =>
    (this.view.data()?.kpTimeline ?? []).map((point) => {
      const date = new Date(point.time);
      const time = date.toLocaleString('pl-PL', { weekday: 'short', hour: '2-digit', minute: '2-digit', timeZone: 'UTC' });
      return {
        key: point.time,
        value: point.kp,
        tone: kpTone(point),
        tooltip: `${time} UTC · Kp ${point.kp.toFixed(2)} · ${KIND_LABELS[point.kind]}${point.scale ? ' · ' + point.scale : ''}`,
        tick: date.getUTCHours() === 0 ? date.toLocaleDateString('pl-PL', { day: '2-digit', month: '2-digit', timeZone: 'UTC' }) : undefined,
      };
    }),
  );

  constructor() {
    every(REFRESH_MS, () => this.report.reload());
  }
}
