import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';
import { Theme, ResolvedTheme, ThemeContextValue, ThemeProviderProps } from './types';

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

const PREFERS_CONTRAST_QUERY = '(prefers-contrast: more)';
const PREFERS_DARK_QUERY = '(prefers-color-scheme: dark)';

/**
 * Определение темы операционной системы пользователя
 * Приоритет отдается повышенной контрастности (prefers-contrast: more)
 */
function getSystemTheme(): ResolvedTheme {
  if (typeof window === 'undefined') {
    return 'light';
  }

  if (window.matchMedia && window.matchMedia(PREFERS_CONTRAST_QUERY).matches) {
    return 'high-contrast';
  }

  if (window.matchMedia && window.matchMedia(PREFERS_DARK_QUERY).matches) {
    return 'dark';
  }

  return 'light';
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({
  children,
  defaultTheme = 'system',
  storageKey = 'accessible-ui-theme',
  attribute = 'data-theme',
  disableTransitionOnChange = true,
}) => {
  const [theme, setThemeState] = useState<Theme>(() => {
    if (typeof window === 'undefined') return defaultTheme;
    try {
      const stored = localStorage.getItem(storageKey) as Theme | null;
      return stored || defaultTheme;
    } catch {
      return defaultTheme;
    }
  });

  const [resolvedTheme, setResolvedTheme] = useState<ResolvedTheme>(() => {
    return theme === 'system' ? getSystemTheme() : theme;
  });

  const applyTheme = useCallback(
    (themeToApply: ResolvedTheme) => {
      if (typeof document === 'undefined') return;

      const root = document.documentElement;

      if (disableTransitionOnChange) {
        const css = document.createElement('style');
        css.appendChild(
          document.createTextNode(
            `*,*::before,*::after{-webkit-transition:none!important;-moz-transition:none!important;-o-transition:none!important;-ms-transition:none!important;transition:none!important}`
          )
        );
        document.head.appendChild(css);

        root.setAttribute(attribute, themeToApply);

        // Принудительный reflow для применения
        (() => window.getComputedStyle(document.body))();

        setTimeout(() => {
          document.head.removeChild(css);
        }, 1);
      } else {
        root.setAttribute(attribute, themeToApply);
      }

      setResolvedTheme(themeToApply);
    },
    [attribute, disableTransitionOnChange]
  );

  const setTheme = useCallback(
    (newTheme: Theme) => {
      try {
        localStorage.setItem(storageKey, newTheme);
      } catch {
        // Игнорируем ошибки в изолированных iframe/приватных вкладках
      }

      setThemeState(newTheme);

      if (newTheme === 'system') {
        applyTheme(getSystemTheme());
      } else {
        applyTheme(newTheme);
      }
    },
    [storageKey, applyTheme]
  );

  // Слушатель системных настроек ОС при выборе режима 'system'
  useEffect(() => {
    if (
      theme !== 'system' ||
      typeof window === 'undefined' ||
      typeof window.matchMedia !== 'function'
    ) {
      applyTheme(theme === 'system' ? getSystemTheme() : theme);
      return;
    }

    const contrastMedia = window.matchMedia(PREFERS_CONTRAST_QUERY);
    const darkMedia = window.matchMedia(PREFERS_DARK_QUERY);

    const handleSystemChange = () => {
      applyTheme(getSystemTheme());
    };

    contrastMedia.addEventListener('change', handleSystemChange);
    darkMedia.addEventListener('change', handleSystemChange);

    applyTheme(getSystemTheme());

    return () => {
      contrastMedia.removeEventListener('change', handleSystemChange);
      darkMedia.removeEventListener('change', handleSystemChange);
    };
  }, [theme, applyTheme]);

  const value = useMemo<ThemeContextValue>(() => {
    return {
      theme,
      resolvedTheme,
      setTheme,
      isHighContrast: resolvedTheme === 'high-contrast',
    };
  }, [theme, resolvedTheme, setTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

/**
 * Хук для использования контекста тем в любых компонентах дизайн-системы
 */
export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme должен использоваться внутри <ThemeProvider>');
  }
  return context;
}
