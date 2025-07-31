import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.eazyiot.app',
  appName: 'EazyIoT',
  webDir: 'dist/frontend',
  ios: {
    contentInset: 'always',
  },
};

export default config;
