import { Injectable, Signal } from '@angular/core';
import { httpResource } from '@angular/common/http';

import { API_URLS } from '../../../core/config/api-urls';
import { Place } from '../../../core/location/place';
import { CloudHour, NightForecast } from './clouds.model';

interface ForecastPayload {
  readonly hourly: { readonly time: readonly number[]; readonly cloud_cover: readonly number[] };
  readonly daily: { readonly sunrise: readonly number[]; readonly sunset: readonly number[] };
}

@Injectable({ providedIn: 'root' })
export class CloudsApi {
  tonight(place: Signal<Place>) {
    return httpResource(
      () => ({
        url: `${API_URLS.openMeteo}/v1/forecast`,
        params: {
          latitude: place().latitude,
          longitude: place().longitude,
          hourly: 'cloud_cover',
          daily: 'sunrise,sunset',
          timeformat: 'unixtime',
          timezone: 'auto',
          past_days: 1,
          forecast_days: 2,
        },
      }),
      { parse: (raw) => toNight(raw as ForecastPayload, new Date()) },
    );
  }
}

function toNight(payload: ForecastPayload, now: Date): NightForecast {
  const sunrises = payload.daily.sunrise.map(fromUnix);
  const sunsets = payload.daily.sunset.map(fromUnix);
  const nextSunrise = Math.max(1, sunrises.findIndex((sunrise) => sunrise > now));
  const sunset = sunsets[nextSunrise - 1];
  const sunrise = sunrises[nextSunrise];
  const hours: CloudHour[] = payload.hourly.time
    .map((time, index) => ({ time: fromUnix(time), cloudCover: payload.hourly.cloud_cover[index] }))
    .filter((hour) => hour.time >= floorToHour(sunset) && hour.time <= sunrise && hour.time >= floorToHour(now));
  const averageCloudCover = hours.length === 0 ? 100 : hours.reduce((sum, hour) => sum + hour.cloudCover, 0) / hours.length;
  const clearestHour = hours.reduce<CloudHour | null>((best, hour) => (!best || hour.cloudCover < best.cloudCover ? hour : best), null);
  return { sunset, sunrise, hours, averageCloudCover, clearestHour };
}

function fromUnix(seconds: number): Date {
  return new Date(seconds * 1000);
}

function floorToHour(date: Date): Date {
  const floored = new Date(date);
  floored.setMinutes(0, 0, 0);
  return floored;
}
