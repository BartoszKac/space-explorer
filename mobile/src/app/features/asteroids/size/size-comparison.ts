import { Component, computed, input } from '@angular/core';

import { SizeEstimate, formatMeters, formatSize } from './size-estimate';
import { compareSize, describeComparison, SIZE_REFERENCES } from './size-references';

interface Row {
  readonly label: string;
  readonly value: string;
  readonly widthPercent: number;
  readonly rangeStartPercent: number;
  readonly highlight: boolean;
}

@Component({
  selector: 'app-size-comparison',
  template: `
    <p class="summary">
      <strong>{{ comparison() }}</strong>
      <span>{{ sizeText() }}{{ size().measured ? '' : ' (szacunek z jasności)' }}</span>
    </p>
    <div class="rows" role="list">
      @for (row of rows(); track row.label) {
        <div class="row" role="listitem" [class.highlight]="row.highlight">
          <span class="label">{{ row.label }}</span>
          <span class="track">
            <span class="range" [style.left.%]="row.rangeStartPercent" [style.width.%]="row.widthPercent - row.rangeStartPercent"></span>
            <span class="fill" [style.width.%]="row.rangeStartPercent"></span>
          </span>
          <span class="value">{{ row.value }}</span>
        </div>
      }
    </div>
  `,
  styles: `
    :host {
      display: grid;
      gap: 12px;
    }

    .summary {
      display: grid;
      margin: 0;

      strong {
        font-size: 1.3rem;
      }

      span {
        font-size: 0.85rem;
        color: var(--text-muted);
      }
    }

    .rows {
      display: grid;
      gap: 8px;
    }

    .row {
      display: grid;
      grid-template-columns: 110px 1fr 64px;
      align-items: center;
      gap: 8px;
      font-size: 0.78rem;
      color: var(--text-muted);
      --row-color: color-mix(in srgb, var(--text-muted) 60%, var(--surface-raised));

      &.highlight {
        color: var(--text);
        --row-color: var(--asteroid);
      }
    }

    .label {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .track {
      position: relative;
      height: 10px;
    }

    .fill,
    .range {
      position: absolute;
      top: 0;
      bottom: 0;
      border-radius: 0 4px 4px 0;
    }

    .fill {
      left: 0;
      background: var(--row-color);
    }

    .range {
      background: repeating-linear-gradient(135deg, var(--row-color) 0 3px, transparent 3px 6px);
      opacity: 0.7;
    }

    .value {
      text-align: right;
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class SizeComparison {
  readonly size = input.required<SizeEstimate>();

  protected readonly sizeText = computed(() => formatSize(this.size()));
  protected readonly comparison = computed(() => describeComparison(compareSize(this.size().typicalMeters)));

  protected readonly rows = computed<Row[]>(() => {
    const size = this.size();
    const nearest = SIZE_REFERENCES.indexOf(compareSize(size.typicalMeters).reference);
    const neighbours = SIZE_REFERENCES.slice(Math.max(0, nearest - 1), nearest + 2);
    const largest = Math.max(size.maxMeters, ...neighbours.map((reference) => reference.meters));
    const scale = (meters: number) => (meters / largest) * 100;
    const references = neighbours.map((reference) => ({
      label: reference.name,
      value: formatMeters(reference.meters),
      widthPercent: scale(reference.meters),
      rangeStartPercent: scale(reference.meters),
      highlight: false,
      meters: reference.meters,
    }));
    const asteroid = {
      label: 'ta asteroida',
      value: formatMeters(size.typicalMeters),
      widthPercent: scale(size.maxMeters),
      rangeStartPercent: scale(size.minMeters),
      highlight: true,
      meters: size.typicalMeters,
    };
    return [...references, asteroid].sort((a, b) => a.meters - b.meters);
  });
}
