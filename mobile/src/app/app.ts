import { Component, DestroyRef, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { App as CapacitorApp } from '@capacitor/app';

import { SkyAlerts } from './features/sky/alerts/sky-alerts';
import { SkyStore } from './features/sky/sky.store';

interface Tab {
  readonly path: string;
  readonly label: string;
  readonly icon: string;
  readonly exact: boolean;
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="status-scrim" aria-hidden="true"></div>
    <main class="screen">
      <router-outlet />
    </main>
    <nav class="tabbar" aria-label="Główna nawigacja">
      @for (tab of tabs; track tab.path) {
        <a class="tab" [routerLink]="tab.path" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: tab.exact }">
          <span class="tab-icon" aria-hidden="true">{{ tab.icon }}</span>
          {{ tab.label }}
        </a>
      }
    </nav>
  `,
  styles: `
    :host {
      display: block;
      min-height: 100dvh;
    }

    .screen {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: 14px;
      max-width: 640px;
      margin: 0 auto;
      padding: calc(var(--inset-top) + 16px) 16px calc(var(--inset-bottom) + 88px);
    }

    .status-scrim {
      position: fixed;
      inset: 0 0 auto;
      z-index: 10;
      height: var(--inset-top);
      background: rgb(7 10 18 / 92%);
      backdrop-filter: blur(14px);
    }

    .tabbar {
      position: fixed;
      inset: auto 0 0;
      z-index: 10;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      padding: 6px 8px calc(var(--inset-bottom) + 6px);
      border-top: 1px solid var(--border);
      background: rgb(7 10 18 / 92%);
      backdrop-filter: blur(14px);
    }

    .tab {
      display: grid;
      justify-items: center;
      gap: 2px;
      padding: 6px 0;
      border-radius: 12px;
      color: var(--text-muted);
      font-size: 0.7rem;
      text-decoration: none;
      transition: color 150ms ease-out;

      &.active {
        color: var(--accent);
      }

      &:active {
        background: var(--surface);
      }
    }

    .tab-icon {
      font-size: 1.3rem;
      line-height: 1;
    }
  `,
})
export class App {
  protected readonly tabs: readonly Tab[] = [
    { path: '/', label: 'Dziś w nocy', icon: '✦', exact: true },
    { path: '/asteroids', label: 'Asteroidy', icon: '☄', exact: false },
    { path: '/settings', label: 'Ustawienia', icon: '⚙', exact: false },
  ];

  constructor() {
    inject(SkyAlerts);
    const sky = inject(SkyStore);
    const listener = CapacitorApp.addListener('resume', () => sky.reload());
    inject(DestroyRef).onDestroy(() => void listener.then((handle) => handle.remove()));
  }
}
