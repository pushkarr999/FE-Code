import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.example.app',
  appName: 'EazyIoT',
  webDir: 'dist/frontend',

  ios: {
    contentInset: 'always',
  },
};

export default config;
