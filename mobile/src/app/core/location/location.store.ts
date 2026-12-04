import { Injectable, signal } from '@angular/core';
import { Geolocation } from '@capacitor/geolocation';

import { persistedSignal } from '../storage/persisted-signal';
import { Place, POLISH_CITIES } from './place';

const DEVICE_LOCATION_NAME = 'Twoja lokalizacja';
const LOCATION_TIMEOUT_MS = 15_000;

@Injectable({ providedIn: 'root' })
export class LocationStore {
  readonly place = persistedSignal<Place>('place', POLISH_CITIES[0]);
  readonly locating = signal(false);
  readonly error = signal<string | null>(null);

  choose(place: Place): void {
    this.error.set(null);
    this.place.set(place);
  }

  async useDeviceLocation(): Promise<void> {
    this.locating.set(true);
    this.error.set(null);
    try {
      const position = await Geolocation.getCurrentPosition({ enableHighAccuracy: false, timeout: LOCATION_TIMEOUT_MS });
      this.place.set({
        name: DEVICE_LOCATION_NAME,
        latitude: round(position.coords.latitude),
        longitude: round(position.coords.longitude),
      });
    } catch {
      this.error.set('Nie udało się pobrać lokalizacji. Sprawdź uprawnienia albo wybierz miasto z listy.');
    } finally {
      this.locating.set(false);
    }
  }
}

function round(value: number): number {
  return Math.round(value * 100) / 100;
}
