import { Component, input } from '@angular/core';

export type StatTone = 'default' | 'danger' | 'success';

@Component({
  selector: 'app-stat-card',
  template: `
    <span class="label">{{ label() }}</span>
    <span class="value tabular" [class]="tone()">{{ value() }}</span>
    @if (hint()) {
      <span class="hint">{{ hint() }}</span>
    }
  `,
  styles: `
    :host {
      display: grid;
      align-content: start;
      gap: 4px;
      padding: 16px;
      border: 1px solid var(--border);
      border-radius: var(--radius);
      background: var(--surface);
      min-width: 0;
    }

    .label {
      font-size: 0.8rem;
      color: var(--text-muted);
    }

    .value {
      font-size: 1.5rem;
      font-weight: 600;
      overflow-wrap: anywhere;
    }

    .danger {
      color: var(--danger);
    }

    .success {
      color: var(--success);
    }

    .hint {
      font-size: 0.8rem;
      color: var(--text-muted);
      overflow-wrap: anywhere;
    }
  `,
})
export class StatCard {
  readonly label = input.required<string>();
  readonly value = input.required<string | number | null>();
  readonly hint = input<string | null>(null);
  readonly tone = input<StatTone>('default');
}
