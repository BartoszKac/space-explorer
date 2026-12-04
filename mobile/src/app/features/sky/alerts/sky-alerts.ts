import { effect, inject, Injectable, untracked } from '@angular/core';

import { Place } from '../../../core/location/place';
import { AlertSettings, AlertSettingsStore } from '../../../core/notifications/alert-settings.store';
import { Notifier, ScheduledNotification } from '../../../core/notifications/notifier';
import { compassDirection } from '../../../shared/util/compass';
import { AuroraOutlook } from '../aurora/aurora.model';
import { IssPass } from '../iss/iss-pass.model';
import { SkyStore } from '../sky.store';

const ISS_IDS: readonly [number, number] = [1000, 1099];
const AURORA_IDS: readonly [number, number] = [2000, 2000];
const MAX_ISS_NOTIFICATIONS = 20;
const AURORA_NOTIFIED_KEY = 'aurora-notified-for';
const IMMEDIATE_DELAY_MS = 2000;

@Injectable({ providedIn: 'root' })
export class SkyAlerts {
  private readonly notifier = inject(Notifier);
  private readonly sky = inject(SkyStore);
  private readonly settings = inject(AlertSettingsStore).settings;

  constructor() {
    effect(() => {
      const passes = this.sky.visiblePasses();
      const settings = this.settings();
      const place = this.sky.place();
      if (this.sky.passes.data()) {
        untracked(() => void this.notifier.replace(ISS_IDS, issNotifications(passes, settings, place)));
      }
    });

    effect(() => {
      const aurora = this.sky.aurora();
      const settings = this.settings();
      const place = this.sky.place();
      if (aurora) {
        untracked(() => void this.notifyAurora(aurora, settings, place));
      }
    });
  }

  private async notifyAurora(aurora: AuroraOutlook, settings: AlertSettings, place: Place): Promise<void> {
    const forecastKey = aurora.forecastFor.toISOString();
    if (!settings.auroraAlerts || aurora.chance < settings.auroraThreshold || localStorage.getItem(AURORA_NOTIFIED_KEY) === forecastKey) {
      return;
    }
    localStorage.setItem(AURORA_NOTIFIED_KEY, forecastKey);
    await this.notifier.replace(AURORA_IDS, [
      {
        id: AURORA_IDS[0],
        title: `Szansa na zorzę: ${aurora.chance}%`,
        body: `${place.name}: patrz na północ, z dala od świateł miasta. Prognoza NOAA na ${formatTime(aurora.forecastFor)}.`,
        at: new Date(Date.now() + IMMEDIATE_DELAY_MS),
      },
    ]);
  }
}

function issNotifications(passes: readonly IssPass[], settings: AlertSettings, place: Place): ScheduledNotification[] {
  if (!settings.issAlerts) {
    return [];
  }
  const leadMs = settings.issLeadMinutes * 60_000;
  return passes
    .flatMap((pass) => (pass.visibleFrom && pass.visibleFrom.getTime() - leadMs > Date.now() ? [{ pass, from: pass.visibleFrom }] : []))
    .slice(0, MAX_ISS_NOTIFICATIONS)
    .map(({ pass, from }, index) => ({
      id: ISS_IDS[0] + index,
      title: `ISS nad ${place.name} za ${settings.issLeadMinutes} min`,
      body:
        `Pojawi się o ${formatTime(from)} na kierunku: ${compassDirection(pass.appearAzimuth)}, ` +
        `wzniesie się na ${pass.maxElevation}° i zniknie na kierunku: ${compassDirection(pass.vanishAzimuth)}.`,
      at: new Date(from.getTime() - leadMs),
    }));
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' });
}
