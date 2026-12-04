import { Component, input } from '@angular/core';

@Component({
  selector: 'app-request-state',
  template: `
    @if (loading()) {
      <p class="state" role="status">Ładowanie danych…</p>
    } @else if (error()) {
      <p class="state error" role="alert">{{ error() }}</p>
    } @else {
      <ng-content />
    }
  `,
  styles: `
    :host {
      display: grid;
      gap: 24px;
    }

    .state {
      margin: 0;
      padding: 32px;
      border: 1px dashed var(--border);
      border-radius: var(--radius);
      color: var(--text-muted);
      text-align: center;
    }

    .error {
      color: var(--danger);
      border-color: color-mix(in srgb, var(--danger) 40%, transparent);
    }
  `,
})
export class RequestState {
  readonly loading = input(false);
  readonly error = input<string | null>(null);
}
