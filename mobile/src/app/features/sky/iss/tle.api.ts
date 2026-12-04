import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';

import { API_URLS } from '../../../core/config/api-urls';
import { Tle } from './iss-pass.model';

const CACHE_KEY = 'iss-tle';
const MAX_AGE_MS = 12 * 60 * 60 * 1000;
const ISS_CATALOG_NUMBER = 25544;

interface CachedTle extends Tle {
  readonly fetchedAt: number;
}

@Injectable({ providedIn: 'root' })
export class TleApi {
  private readonly http = inject(HttpClient);

  async issTle(): Promise<Tle> {
    const cached = readCache();
    if (cached && Date.now() - cached.fetchedAt < MAX_AGE_MS) {
      return cached;
    }
    try {
      const text = await firstValueFrom(
        this.http.get(`${API_URLS.celestrak}/NORAD/elements/gp.php`, {
          params: { CATNR: ISS_CATALOG_NUMBER, FORMAT: 'TLE' },
          responseType: 'text',
        }),
      );
      const tle = parseTle(text);
      localStorage.setItem(CACHE_KEY, JSON.stringify({ ...tle, fetchedAt: Date.now() }));
      return tle;
    } catch (error) {
      if (cached) {
        return cached;
      }
      throw error;
    }
  }
}

function parseTle(text: string): Tle {
  const lines = text.split(/\r?\n/).map((line) => line.trim());
  const line1 = lines.find((line) => line.startsWith('1 '));
  const line2 = lines.find((line) => line.startsWith('2 '));
  if (!line1 || !line2) {
    throw new Error('Invalid TLE response');
  }
  return { line1, line2 };
}

function readCache(): CachedTle | null {
  try {
    return JSON.parse(localStorage.getItem(CACHE_KEY) ?? 'null') as CachedTle | null;
  } catch {
    return null;
  }
}
