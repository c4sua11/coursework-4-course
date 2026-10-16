import React from 'react';

export type Theme = 'light' | 'dark' | 'high-contrast' | 'system';
export type ResolvedTheme = 'light' | 'dark' | 'high-contrast';

export interface ThemeContextValue {
  /** Выбранный пользователем режим темы (включая 'system') */
  theme: Theme;
  /** Фактически примененная тема (вычисленная с учетом настроек ОС) */
  resolvedTheme: ResolvedTheme;
  /** Функция смены темы */
  setTheme: (theme: Theme) => void;
  /** Флаг активного режима повышенной контрастности */
  isHighContrast: boolean;
}

export interface ThemeProviderProps {
  children: React.ReactNode;
  /** Тема по умолчанию при первом входе */
  defaultTheme?: Theme;
  /** Ключ для сохранения в localStorage */
  storageKey?: string;
  /** HTML-атрибут для простановки темы на documentElement (по умолчанию 'data-theme') */
  attribute?: string;
  /** Отключать ли CSS-переходы при мгновенной смене темы для предотвращения визуальных артефактов */
  disableTransitionOnChange?: boolean;
}
