import { Component, computed, input, signal } from '@angular/core';

export type BarTone = 'default' | 'muted' | 'warning' | 'danger' | 'good';

export interface MiniBar {
  readonly key: string;
  readonly value: number;
  readonly caption: string;
  readonly tick?: string;
  readonly tone?: BarTone;
}

@Component({
  selector: 'app-mini-bars',
  template: `
    <p class="readout" aria-live="polite">{{ active()?.caption ?? hint() }}</p>
    <div class="plot" [style.height.px]="height()" role="img" [attr.aria-label]="label()">
      @for (bar of bars(); track bar.key) {
        <button
          type="button"
          class="bar"
          [class]="bar.tone ?? 'default'"
          [class.selected]="active()?.key === bar.key"
          [style.--fill]="(bar.value / scale()) * 100 + '%'"
          [attr.aria-label]="bar.caption"
          (click)="select(bar)"
          (pointerenter)="select(bar)"
        ></button>
      }
    </div>
    <div class="ticks" aria-hidden="true">
      @for (bar of bars(); track bar.key) {
        <span>{{ bar.tick ?? '' }}</span>
      }
    </div>
  `,
  styles: `
    :host {
      display: grid;
      gap: 6px;
    }

    .readout {
      margin: 0;
      min-height: 1.3em;
      font-size: 0.8rem;
      color: var(--text-muted);
      font-variant-numeric: tabular-nums;
    }

    .plot,
    .ticks {
      display: grid;
      grid-auto-flow: column;
      grid-auto-columns: minmax(0, 1fr);
      gap: 2px;
    }

    .plot {
      align-items: end;
      border-bottom: 1px solid var(--border);
    }

    .bar {
      height: 100%;
      padding: 0;
      border: 0;
      background: linear-gradient(to top, var(--bar-color) var(--fill), transparent var(--fill));
      border-radius: 4px 4px 0 0;
      cursor: pointer;
      --bar-color: var(--accent);

      &.muted {
        --bar-color: color-mix(in srgb, var(--accent) 45%, var(--surface-raised));
      }

      &.warning {
        --bar-color: var(--warning);
      }

      &.danger {
        --bar-color: var(--danger);
      }

      &.good {
        --bar-color: var(--good);
      }

      &.selected {
        outline: 1px solid var(--text);
        outline-offset: 1px;
      }
    }

    .ticks span {
      font-size: 0.65rem;
      color: var(--text-muted);
      text-align: center;
      white-space: nowrap;
      overflow: visible;
    }
  `,
})
export class MiniBars {
  readonly bars = input.required<readonly MiniBar[]>();
  readonly label = input.required<string>();
  readonly hint = input('Dotknij słupka, żeby zobaczyć wartość');
  readonly height = input(90);
  readonly maxValue = input<number | null>(null);

  protected readonly scale = computed(() => this.maxValue() ?? Math.max(1, ...this.bars().map((bar) => bar.value)));
  protected readonly selected = signal<string | null>(null);
  protected readonly active = computed(() => this.bars().find((bar) => bar.key === this.selected()));

  protected select(bar: MiniBar): void {
    this.selected.set(bar.key);
  }
}
