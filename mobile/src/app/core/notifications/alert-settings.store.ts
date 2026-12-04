import { Injectable } from '@angular/core';

import { persistedSignal } from '../storage/persisted-signal';

export interface AlertSettings {
  readonly auroraAlerts: boolean;
  readonly auroraThreshold: number;
  readonly issAlerts: boolean;
  readonly issLeadMinutes: number;
}

const DEFAULT_SETTINGS: AlertSettings = {
  auroraAlerts: true,
  auroraThreshold: 10,
  issAlerts: true,
  issLeadMinutes: 5,
};

@Injectable({ providedIn: 'root' })
export class AlertSettingsStore {
  readonly settings = persistedSignal<AlertSettings>('alert-settings', DEFAULT_SETTINGS);

  update(change: Partial<AlertSettings>): void {
    this.settings.update((current) => ({ ...current, ...change }));
  }
}
