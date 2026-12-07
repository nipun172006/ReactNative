import { Platform } from 'react-native';

export const systemFont = Platform.select({
  ios: 'System',
  android: 'sans-serif',
  web: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  default: 'System',
});

export const colors = {
  background: '#0D100E',
  surface: '#161B17',
  border: '#2B322C',
  text: '#F2F4ED',
  muted: '#ABB4A9',
  accent: '#C8F56A',
  darkText: '#17200D',
};

export const contentWidth = 560;
