import { Component, input, model } from '@angular/core';

@Component({
  selector: 'app-date-field',
  template: `
    <label class="field">
      <span class="label">{{ label() }}</span>
      <input type="date" [value]="value()" [min]="min()" [max]="max()" (change)="onChange($event)" />
    </label>
  `,
  styles: `
    .field {
      display: grid;
      gap: 4px;
    }

    .label {
      font-size: 0.8rem;
      color: var(--text-muted);
    }

    input {
      padding: 8px 10px;
      border: 1px solid var(--border);
      border-radius: 8px;
      background: var(--surface);
      color: var(--text);
      font: inherit;

      &:focus-visible {
        outline: 2px solid var(--accent);
        outline-offset: 1px;
      }
    }
  `,
})
export class DateField {
  readonly label = input.required<string>();
  readonly min = input<string>('');
  readonly max = input<string>('');
  readonly value = model<string>('');

  protected onChange(event: Event): void {
    this.value.set((event.target as HTMLInputElement).value);
  }
}
