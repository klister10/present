const IS_DEV = process.env.APP_VARIANT === 'development';

export default {
  expo: {
    name: IS_DEV ? 'Present (Dev)' : 'Present',
    slug: 'present-mode',
    version: '1.0.0',
    orientation: 'portrait',
    icon: './assets/icon.png',
    userInterfaceStyle: 'dark',
    splash: {
      backgroundColor: '#08080F',
    },
    ios: {
      supportsTablet: false,
      bundleIdentifier: IS_DEV
        ? 'com.kathleenlister.present.dev'
        : 'com.kathleenlister.present',
      infoPlist: {
        ITSAppUsesNonExemptEncryption: false,
        UIBackgroundModes: ['remote-notification'],
      },
    },
    android: {
      adaptiveIcon: {
        backgroundColor: '#08080F',
      },
      package: IS_DEV
        ? 'com.kathleenlister.present.dev'
        : 'com.kathleenlister.present',
    },
    extra: {
      eas: { projectId: '8ce1fe3d-4ea5-402f-9d93-d02a2b0db1f8' },
    },
    plugins: [
      [
        'expo-notifications',
        {
          color: '#F59E0B',
          sounds: [],
        },
      ],
    ],
  },
};
