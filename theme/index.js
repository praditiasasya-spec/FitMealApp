import { Platform } from 'react-native';

export const colors = {
  primary: '#2F5D3A',
  primaryDark: '#1F4A2C',
  olive: '#556B1B',
  sage: '#8FAE8B',
  sageLight: '#DDE7D5',
  cream: '#F7F3E8',
  bg: '#FAF8F2',
  card: '#FFFFFF',
  text: '#1E2A22',
  muted: '#7B857D',
  border: '#E6E2D3',
  accent: '#F28C28',
  danger: '#D64545',
  success: '#3BAA5C',
  chip: '#E9EEDD',
  protein: '#8B6FD6',
  fat: '#F2B33D',
  carbs: '#E58A2B',
};

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 };
export const radius = { sm: 8, md: 14, lg: 20, xl: 28, pill: 999 };
export const layout = { maxWidth: 1100, gutter: 16, sidebar: 240 };

export const shadow = Platform.select({
  web: { boxShadow: '0px 4px 14px rgba(0,0,0,0.08)' },
  default: { shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 3 },
});

export const type = {
  h1: { fontSize: 28, fontWeight: '800', color: colors.text },
  h2: { fontSize: 20, fontWeight: '700', color: colors.text },
  h3: { fontSize: 16, fontWeight: '700', color: colors.text },
  body: { fontSize: 14, color: colors.text, lineHeight: 20 },
  small: { fontSize: 12, color: colors.muted },
};
