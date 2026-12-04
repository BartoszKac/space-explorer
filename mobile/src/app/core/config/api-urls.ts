import { Capacitor } from '@capacitor/core';

const native = Capacitor.isNativePlatform();

export const API_URLS = {
  jpl: native ? 'https://ssd-api.jpl.nasa.gov' : '/jpl',
  noaa: 'https://services.swpc.noaa.gov',
  celestrak: 'https://celestrak.org',
  openMeteo: 'https://api.open-meteo.com',
} as const;
