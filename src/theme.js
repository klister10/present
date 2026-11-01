import { MD3DarkTheme } from 'react-native-paper';

export const theme = {
  colors: {
    background: '#08080F',
    surface: '#12121F',
    idle: '#6366F1',
    active: '#F59E0B',
    text: '#F1F5F9',
    muted: '#475569',
    mutedLight: '#94A3B8',
  },
};

export const paperTheme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: theme.colors.active,
    background: theme.colors.background,
    surface: theme.colors.surface,
    onBackground: theme.colors.text,
    onSurface: theme.colors.text,
  },
};
