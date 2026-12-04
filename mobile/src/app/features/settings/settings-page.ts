import { Component, inject, signal } from '@angular/core';

import { LocationStore } from '../../core/location/location.store';
import { POLISH_CITIES } from '../../core/location/place';
import { AlertSettings, AlertSettingsStore } from '../../core/notifications/alert-settings.store';
import { Notifier } from '../../core/notifications/notifier';

@Component({
  selector: 'app-settings-page',
  templateUrl: './settings-page.html',
  styleUrl: './settings-page.scss',
})
export class SettingsPage {
  protected readonly location = inject(LocationStore);
  protected readonly cities = POLISH_CITIES;
  protected readonly settings = inject(AlertSettingsStore).settings;
  protected readonly permissionDenied = signal(false);

  private readonly alertSettings = inject(AlertSettingsStore);
  private readonly notifier = inject(Notifier);

  protected chooseCity(event: Event): void {
    const city = this.cities.find((candidate) => candidate.name === (event.target as HTMLSelectElement).value);
    if (city) {
      this.location.choose(city);
    }
  }

  protected async toggle(key: 'auroraAlerts' | 'issAlerts', event: Event): Promise<void> {
    const enabled = (event.target as HTMLInputElement).checked;
    if (enabled && !(await this.notifier.ensurePermission())) {
      this.permissionDenied.set(true);
      (event.target as HTMLInputElement).checked = false;
      return;
    }
    this.permissionDenied.set(false);
    this.alertSettings.update({ [key]: enabled } as Partial<AlertSettings>);
  }

  protected setNumber(key: 'auroraThreshold' | 'issLeadMinutes', event: Event): void {
    this.alertSettings.update({ [key]: Number((event.target as HTMLInputElement).value) } as Partial<AlertSettings>);
  }
}
