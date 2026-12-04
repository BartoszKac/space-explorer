import { computed, inject, Injectable, resource } from '@angular/core';

import { LocationStore } from '../../core/location/location.store';
import { viewOf } from '../../shared/util/resource-view';
import { AuroraApi } from './aurora/aurora.api';
import { auroraOutlook, kpDuring, kpNeededAt } from './aurora/aurora-outlook';
import { CloudsApi } from './clouds/clouds.api';
import { predictPasses } from './iss/pass-predictor';
import { TleApi } from './iss/tle.api';
import { skyScore } from './score/sky-score';

const PASS_WINDOW_HOURS = 72;
const FALLBACK_NIGHT_HOURS = 12;

@Injectable({ providedIn: 'root' })
export class SkyStore {
  private readonly tleApi = inject(TleApi);
  private readonly auroraApi = inject(AuroraApi);

  readonly place = inject(LocationStore).place;

  private readonly ovationResource = this.auroraApi.ovation();
  private readonly kpResource = this.auroraApi.kpForecast();
  private readonly nightResource = inject(CloudsApi).tonight(this.place);
  private readonly passesResource = resource({
    params: () => this.place(),
    loader: async ({ params }) => predictPasses(await this.tleApi.issTle(), params, new Date(), PASS_WINDOW_HOURS),
  });

  readonly ovation = viewOf(this.ovationResource, 'Nie udało się pobrać prognozy zorzy z NOAA.');
  readonly kp = viewOf(this.kpResource, 'Nie udało się pobrać indeksu Kp z NOAA.');
  readonly night = viewOf(this.nightResource, 'Nie udało się pobrać prognozy zachmurzenia.');
  readonly passes = viewOf(this.passesResource, 'Nie udało się policzyć przelotów ISS.');

  readonly aurora = computed(() => {
    const grid = this.ovation.data();
    return grid ? auroraOutlook(grid, this.place()) : undefined;
  });

  readonly kpNeeded = computed(() => kpNeededAt(this.place().latitude));

  readonly nightWindow = computed(() => {
    const night = this.night.data();
    const now = new Date();
    if (!night) {
      return { from: now, to: new Date(now.getTime() + FALLBACK_NIGHT_HOURS * 3_600_000) };
    }
    return { from: night.sunset > now ? night.sunset : now, to: night.sunrise };
  });

  readonly kpTonight = computed(() => {
    const points = this.kp.data();
    const window = this.nightWindow();
    return points ? kpDuring(points, window.from, window.to) : [];
  });

  readonly kpMaxTonight = computed(() => Math.max(0, ...this.kpTonight().map((point) => point.kp)));

  readonly visiblePasses = computed(() => (this.passes.data() ?? []).filter((pass) => pass.visible && pass.end > new Date()));

  readonly visiblePassesTonight = computed(() => {
    const window = this.nightWindow();
    return this.visiblePasses().filter((pass) => pass.start >= window.from && pass.start <= window.to);
  });

  readonly score = computed(() => {
    const night = this.night.data();
    const aurora = this.aurora();
    if (!night || !aurora || !this.passes.data() || !this.kp.data()) {
      return undefined;
    }
    return skyScore({
      averageCloudCover: night.averageCloudCover,
      auroraChance: aurora.chance,
      kpMax: this.kpMaxTonight(),
      kpNeeded: this.kpNeeded(),
      visibleIssPasses: this.visiblePassesTonight().length,
    });
  });

  reload(): void {
    this.ovationResource.reload();
    this.kpResource.reload();
    this.nightResource.reload();
    this.passesResource.reload();
  }
}
