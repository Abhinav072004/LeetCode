import app from '@react-native-firebase/app';

export function getFirebaseApp() {
  // React Native Firebase auto-initializes using native config files.
  // Calling app() returns the default app instance.
  return app();
}


