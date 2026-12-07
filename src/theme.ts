export const palette = {
  slate950: '#020617',
  slate900: '#0F172A',
  slate700: '#334155',
  slate500: '#64748B',
  slate200: '#E2E8F0',
  slate100: '#F1F5F9',
  white: '#FFFFFF',
  blue600: '#2563EB',
  blue700: '#1D4ED8',
  emerald600: '#059669',
  emerald100: '#D1FAE5',
  amber700: '#B45309',
  amber100: '#FEF3C7',
} as const;

export const colors = {
  background: palette.slate100,
  surface: palette.white,
  surfaceMuted: palette.slate100,
  textPrimary: palette.slate900,
  textSecondary: palette.slate500,
  textInverse: palette.white,
  primary: palette.blue600,
  primaryPressed: palette.blue700,
  border: palette.slate200,
  successBg: palette.emerald100,
  successText: palette.emerald600,
  warningBg: palette.amber100,
  warningText: palette.amber700,
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
} as const;

export const radii = {
  sm: 6,
  md: 10,
  lg: 14,
  pill: 999,
} as const;

export const typography = {
  title: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '700' as const,
  },
  body: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '400' as const,
  },
  label: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '600' as const,
  },
  badge: {
    fontSize: 11,
    lineHeight: 14,
    fontWeight: '700' as const,
  },
} as const;

export const theme = {
  colors,
  spacing,
  radii,
  typography,
} as const;

export type AppTheme = typeof theme;
