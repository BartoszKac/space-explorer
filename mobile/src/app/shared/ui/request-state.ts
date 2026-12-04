import { Component, input } from '@angular/core';

@Component({
  selector: 'app-request-state',
  template: `
    @if (loading()) {
      <div class="state" role="status">
        <span class="spinner" aria-hidden="true"></span>
        {{ loadingText() }}
      </div>
    } @else if (error(); as message) {
      <div class="state error" role="alert">{{ message }}</div>
    } @else {
      <ng-content />
    }
  `,
  styles: `
    :host {
      display: contents;
    }

    .state {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 18px;
      border-radius: var(--radius);
      background: var(--surface);
      color: var(--text-muted);
      font-size: 0.9rem;
    }

    .error {
      color: var(--danger);
    }

    .spinner {
      width: 16px;
      height: 16px;
      border: 2px solid var(--border);
      border-top-color: var(--accent);
      border-radius: 50%;
      animation: spin 800ms linear infinite;
    }

    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .spinner {
        animation-duration: 2400ms;
      }
    }
  `,
})
export class RequestState {
  readonly loading = input(false);
  readonly error = input<string | null>(null);
  readonly loadingText = input('Ładowanie…');
}
