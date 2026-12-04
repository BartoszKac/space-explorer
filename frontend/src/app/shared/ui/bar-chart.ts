import { Component, computed, input } from '@angular/core';

export type BarTone = 'default' | 'muted' | 'warning' | 'danger';

export interface ChartBar {
  readonly key: string;
  readonly value: number;
  readonly tooltip: string;
  readonly tick?: string;
  readonly tone?: BarTone;
}

interface PositionedBar extends ChartBar {
  readonly heightPercent: number;
}

@Component({
  selector: 'app-bar-chart',
  template: `
    <figure class="chart" role="img" [attr.aria-label]="label()">
      <div class="plot" [style.height.px]="height()">
        @for (line of gridLines(); track line) {
          <span class="grid-line" [style.bottom.%]="(line / scaleMax()) * 100">
            <span class="grid-label tabular">{{ line }}</span>
          </span>
        }
        <div class="bars">
          @for (bar of positioned(); track bar.key) {
            <div class="slot">
              <div class="bar" [class]="bar.tone ?? 'default'" [style.height.%]="bar.heightPercent"></div>
              <span class="tooltip tabular">{{ bar.tooltip }}</span>
            </div>
          }
        </div>
      </div>
      <div class="ticks">
        @for (bar of positioned(); track bar.key) {
          <span class="tick">{{ bar.tick ?? '' }}</span>
        }
      </div>
    </figure>
  `,
  styles: `
    .chart {
      margin: 0;
      display: grid;
      gap: 6px;
    }

    .plot {
      position: relative;
      margin-left: 28px;
    }

    .grid-line {
      position: absolute;
      left: 0;
      right: 0;
      border-top: 1px solid color-mix(in srgb, var(--border) 70%, transparent);
    }

    .grid-label {
      position: absolute;
      left: -28px;
      top: -0.6em;
      width: 22px;
      text-align: right;
      font-size: 0.7rem;
      color: var(--text-muted);
    }

    .bars {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: flex-end;
      gap: 2px;
    }

    .slot {
      position: relative;
      flex: 1;
      height: 100%;
      display: flex;
      align-items: flex-end;
      min-width: 0;
    }

    .bar {
      width: 100%;
      min-height: 2px;
      border-radius: 4px 4px 0 0;
      background: var(--accent);
      transition: opacity 120ms ease-out;
    }

    .muted {
      background: color-mix(in srgb, var(--accent) 45%, var(--surface));
    }

    .warning {
      background: var(--warning);
    }

    .danger {
      background: var(--danger);
    }

    .tooltip {
      position: absolute;
      bottom: calc(100% + 6px);
      left: 50%;
      z-index: 5;
      transform: translateX(-50%);
      padding: 4px 8px;
      border: 1px solid var(--border);
      border-radius: 6px;
      background: var(--surface-raised);
      color: var(--text);
      font-size: 0.75rem;
      white-space: nowrap;
      pointer-events: none;
      opacity: 0;
      transition: opacity 100ms ease-out;
    }

    .slot:hover .tooltip {
      opacity: 1;
    }

    .bars:hover .bar {
      opacity: 0.55;
    }

    .bars .slot:hover .bar {
      opacity: 1;
    }

    .ticks {
      display: flex;
      gap: 2px;
      margin-left: 28px;
    }

    .tick {
      flex: 1;
      min-width: 0;
      overflow: visible;
      white-space: nowrap;
      font-size: 0.7rem;
      color: var(--text-muted);
    }
  `,
})
export class BarChart {
  readonly bars = input.required<readonly ChartBar[]>();
  readonly label = input.required<string>();
  readonly height = input(160);
  readonly minScale = input(0);

  protected readonly scaleMax = computed(() => {
    const max = Math.max(this.minScale(), ...this.bars().map((bar) => bar.value));
    return max > 0 ? niceCeiling(max) : 1;
  });

  protected readonly gridLines = computed(() => {
    const max = this.scaleMax();
    return [0, max / 2, max].map((value) => Math.round(value * 10) / 10);
  });

  protected readonly positioned = computed<PositionedBar[]>(() =>
    this.bars().map((bar) => ({ ...bar, heightPercent: (bar.value / this.scaleMax()) * 100 })),
  );
}

function niceCeiling(value: number): number {
  const magnitude = 10 ** Math.floor(Math.log10(value));
  const normalized = value / magnitude;
  const step = normalized <= 1 ? 1 : normalized <= 2 ? 2 : normalized <= 5 ? 5 : 10;
  return step * magnitude;
}
