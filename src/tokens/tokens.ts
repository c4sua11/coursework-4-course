import { ThemeTokens, TypographyTokens, SpacingTokens } from './types';

export const lightTokens: ThemeTokens = {
  name: 'light',
  colors: {
    background: '#ffffff',
    foreground: '#0f172a',
    card: '#ffffff',
    cardForeground: '#0f172a',
    popover: '#ffffff',
    popoverForeground: '#0f172a',
    primary: '#1d4ed8', // 5.9:1 контраст к белому
    primaryForeground: '#ffffff',
    secondary: '#f1f5f9',
    secondaryForeground: '#0f172a', // 13.5:1 к secondary
    muted: '#f8fafc',
    mutedForeground: '#475569', // 5.35:1 к белому
    accent: '#e0e7ff',
    accentForeground: '#1e1b4b', // 12.8:1 к accent
    destructive: '#b91c1c', // 5.67:1 к белому
    destructiveForeground: '#ffffff',
    success: '#15803d', // 4.64:1 к белому
    successForeground: '#ffffff',
    warning: '#b45309', // 4.55:1 к белому
    warningForeground: '#ffffff',
    border: '#cbd5e1',
    input: '#cbd5e1',
    ring: '#1d4ed8',
  },
  radii: {
    none: '0px',
    sm: '0.25rem',
    md: '0.5rem',
    lg: '0.75rem',
    full: '9999px',
  },
  focus: {
    outlineWidth: '2px',
    outlineStyle: 'solid',
    outlineOffset: '2px',
  },
};

export const darkTokens: ThemeTokens = {
  name: 'dark',
  colors: {
    background: '#090d16',
    foreground: '#f8fafc', // 17.8:1 к фону
    card: '#0f172a',
    cardForeground: '#f8fafc',
    popover: '#0f172a',
    popoverForeground: '#f8fafc',
    primary: '#3b82f6',
    primaryForeground: '#050811', // 6.2:1 к primary
    secondary: '#1e293b',
    secondaryForeground: '#f8fafc', // 12.1:1 к secondary
    muted: '#1e293b',
    mutedForeground: '#94a3b8', // 5.1:1 к фону
    accent: '#1e293b',
    accentForeground: '#f8fafc',
    destructive: '#ef4444',
    destructiveForeground: '#050811', // 5.5:1 к destructive
    success: '#22c55e',
    successForeground: '#050811', // 7.8:1 к success
    warning: '#f59e0b',
    warningForeground: '#050811', // 8.3:1 к warning
    border: '#334155',
    input: '#334155',
    ring: '#60a5fa',
  },
  radii: {
    none: '0px',
    sm: '0.25rem',
    md: '0.5rem',
    lg: '0.75rem',
    full: '9999px',
  },
  focus: {
    outlineWidth: '2px',
    outlineStyle: 'solid',
    outlineOffset: '2px',
  },
};

export const highContrastTokens: ThemeTokens = {
  name: 'high-contrast',
  colors: {
    background: '#000000',
    foreground: '#ffffff', // 21:1 абсолютный контраст
    card: '#000000',
    cardForeground: '#ffffff',
    popover: '#000000',
    popoverForeground: '#ffffff',
    primary: '#ffff00', // Ярко-желтый на черном
    primaryForeground: '#000000', // 19.5:1 к желтому (WCAG AAA)
    secondary: '#000000',
    secondaryForeground: '#ffffff',
    muted: '#121212',
    mutedForeground: '#ffffff', // 19.6:1
    accent: '#00ffff', // Ярко-голубой
    accentForeground: '#000000', // 16.7:1 (WCAG AAA)
    destructive: '#ff7575', // Контрастность 7.65:1 к черному (WCAG AAA >= 7.0:1)
    destructiveForeground: '#000000',
    success: '#00ff66',
    successForeground: '#000000', // 14.8:1 (WCAG AAA)
    warning: '#ffff00',
    warningForeground: '#000000', // 19.5:1 (WCAG AAA)
    border: '#ffffff', // Четкая граница 2px по стандартам слабовидения
    input: '#ffffff',
    ring: '#ffff00',
  },
  radii: {
    none: '0px',
    sm: '2px',
    md: '2px',
    lg: '2px',
    full: '2px', // В высококонтрастной теме сохраняются четкие границы
  },
  focus: {
    outlineWidth: '3px',
    outlineStyle: 'solid',
    outlineOffset: '3px',
  },
};

export const typographyTokens: TypographyTokens = {
  fontFamilySans: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  fontFamilyMono: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
  fontSizeXs: '0.75rem',
  fontSizeSm: '0.875rem',
  fontSizeBase: '1rem',
  fontSizeLg: '1.125rem',
  fontSizeXl: '1.25rem',
  fontSize2Xl: '1.5rem',
  fontWeightNormal: '400',
  fontWeightMedium: '500',
  fontWeightSemibold: '600',
  fontWeightBold: '700',
};

export const spacingTokens: SpacingTokens = {
  0: '0px',
  1: '0.25rem',
  2: '0.5rem',
  3: '0.75rem',
  4: '1rem',
  5: '1.25rem',
  6: '1.5rem',
  8: '2rem',
  10: '2.5rem',
  12: '3rem',
};

export const themes: Record<string, ThemeTokens> = {
  light: lightTokens,
  dark: darkTokens,
  'high-contrast': highContrastTokens,
};
