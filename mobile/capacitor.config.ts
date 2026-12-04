import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'pl.nadglowa.app',
  appName: 'Nad Głową',
  webDir: 'dist/mobile/browser',
  backgroundColor: '#070a12',
  plugins: {
    CapacitorHttp: {
      enabled: true,
    },
    SystemBars: {
      insetsHandling: 'css',
      initialViewportFitValueHint: 'cover',
      style: 'DARK',
    },
    LocalNotifications: {
      iconColor: '#7cc4ff',
    },
  },
};

export default config;
