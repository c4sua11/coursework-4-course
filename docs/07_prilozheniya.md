# ПРИЛОЖЕНИЕ А. Модуль расчета контрастности и дизайн-токенов

```typescript
// src/tokens/contrast.ts
export function parseHexColor(hex: string): [number, number, number] {
  let cleanHex = hex.replace('#', '').trim();
  if (cleanHex.length === 3) {
    cleanHex = cleanHex.split('').map(c => c + c).join('');
  }
  const num = parseInt(cleanHex, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

export function getRelativeLuminance(hex: string): number {
  const [r8, g8, b8] = parseHexColor(hex);
  const transformChannel = (c8: number): number => {
    const cLinear = c8 / 255;
    return cLinear <= 0.04045
      ? cLinear / 12.92
      : Math.pow((cLinear + 0.055) / 1.055, 2.4);
  };
  const r = transformChannel(r8);
  const g = transformChannel(g8);
  const b = transformChannel(b8);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function getContrastRatio(hex1: string, hex2: string): number {
  const l1 = getRelativeLuminance(hex1);
  const l2 = getRelativeLuminance(hex2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return Number(((lighter + 0.05) / (darker + 0.05)).toFixed(2));
}

export function meetsWcagAA(foreground: string, background: string, isLargeText = false): boolean {
  const ratio = getContrastRatio(foreground, background);
  return isLargeText ? ratio >= 3.0 : ratio >= 4.5;
}

export function meetsWcagAAA(foreground: string, background: string, isLargeText = false): boolean {
  const ratio = getContrastRatio(foreground, background);
  return isLargeText ? ratio >= 4.5 : ratio >= 7.0;
}
```

# ПРИЛОЖЕНИЕ Б. Подсистема управления темами оформления

```typescript
// src/theme/ThemeProvider.tsx
import React, { useState, useEffect, useCallback } from 'react';
import { ThemeContext, ThemeMode } from './ThemeContext';

export interface ThemeProviderProps {
  initialTheme?: ThemeMode;
  storageKey?: string;
  children: React.ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({
  initialTheme = 'system',
  storageKey = 'ui-lib-theme',
  children,
}) => {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(storageKey) as ThemeMode | null;
      if (saved) return saved;
    }
    return initialTheme;
  });

  const getSystemTheme = useCallback((): 'light' | 'dark' | 'high-contrast' => {
    if (typeof window === 'undefined') return 'light';
    if (typeof window.matchMedia === 'function' && window.matchMedia('(prefers-contrast: more)').matches) {
      return 'high-contrast';
    }
    if (typeof window.matchMedia === 'function' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  }, []);

  const [resolvedTheme, setResolvedTheme] = useState<'light' | 'dark' | 'high-contrast'>(
    theme === 'system' ? getSystemTheme() : theme
  );

  useEffect(() => {
    const active = theme === 'system' ? getSystemTheme() : theme;
    setResolvedTheme(active);
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-theme', active);
    }
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(storageKey, theme);
    }
  }, [theme, getSystemTheme, storageKey]);

  useEffect(() => {
    if (theme !== 'system' || typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const darkMql = window.matchMedia('(prefers-color-scheme: dark)');
    const contrastMql = window.matchMedia('(prefers-contrast: more)');

    const handler = () => {
      const active = getSystemTheme();
      setResolvedTheme(active);
      document.documentElement.setAttribute('data-theme', active);
    };

    darkMql.addEventListener('change', handler);
    contrastMql.addEventListener('change', handler);
    return () => {
      darkMql.removeEventListener('change', handler);
      contrastMql.removeEventListener('change', handler);
    };
  }, [theme, getSystemTheme]);

  return (
    <ThemeContext.Provider value={{ theme, resolvedTheme, setTheme: setThemeState }}>
      {children}
    </ThemeContext.Provider>
  );
};
```

# ПРИЛОЖЕНИЕ В. Хук циклического захвата клавиатурного фокуса

```typescript
// src/hooks/useFocusTrap.ts
import { useEffect, useRef } from 'react';

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function useFocusTrap(
  isOpen: boolean,
  containerRef: React.RefObject<HTMLElement | null>
) {
  const triggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    triggerRef.current = document.activeElement as HTMLElement | null;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const container = containerRef.current;
    if (container) {
      const focusable = container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
      if (focusable.length > 0) {
        focusable[0].focus();
      } else {
        container.focus();
      }
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Tab' && container) {
        const focusable = Array.from(
          container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        );

        if (focusable.length === 0) {
          e.preventDefault();
          return;
        }

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (triggerRef.current && typeof triggerRef.current.focus === 'function') {
        triggerRef.current.focus();
      }
    };
  }, [isOpen, containerRef]);
}
```

# ПРИЛОЖЕНИЕ Г. Протокол матричного аудита доступности

```typescript
// src/test/a11y-matrix.test.tsx
import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { axe } from 'jest-axe';
import { ThemeProvider } from '../theme/ThemeProvider';
import { ThemeMode } from '../tokens/types';
import { Button } from '../components/Button/Button';
import { Input } from '../components/Input/Input';
import { Checkbox } from '../components/Checkbox/Checkbox';
import { Switch } from '../components/Switch/Switch';
import { Alert } from '../components/Alert/Alert';
import { Modal } from '../components/Modal/Modal';
import { Select } from '../components/Select/Select';
import { Tabs, TabList, Tab, TabPanels, TabPanel } from '../components/Tabs/Tabs';

const themes: ThemeMode[] = ['light', 'dark', 'high-contrast'];

themes.forEach((theme) => {
  describe(`A11y Audit in ${theme} theme`, () => {
    it('Button has zero violations', async () => {
      const { container } = render(
        <ThemeProvider initialTheme={theme}>
          <Button variant="primary">Primary</Button>
          <Button variant="danger" isLoading>Danger</Button>
        </ThemeProvider>
      );
      expect(await axe(container)).toHaveNoViolations();
    });

    it('Input has zero violations', async () => {
      const { container } = render(
        <ThemeProvider initialTheme={theme}>
          <Input label="Email" helperText="Enter work email" error="Invalid format" isRequired />
        </ThemeProvider>
      );
      expect(await axe(container)).toHaveNoViolations();
    });

    it('Checkbox & Switch have zero violations', async () => {
      const { container } = render(
        <ThemeProvider initialTheme={theme}>
          <Checkbox label="I agree" isIndeterminate />
          <Switch label="Enable notifications" isChecked />
        </ThemeProvider>
      );
      expect(await axe(container)).toHaveNoViolations();
    });

    it('Alert has zero violations', async () => {
      const { container } = render(
        <ThemeProvider initialTheme={theme}>
          <Alert status="error" title="Error">Operation failed</Alert>
          <Alert status="success">Done</Alert>
        </ThemeProvider>
      );
      expect(await axe(container)).toHaveNoViolations();
    });

    it('Modal has zero violations', async () => {
      const { container } = render(
        <ThemeProvider initialTheme={theme}>
          <Modal isOpen={true} onClose={() => {}} title="Settings">
            <p>Content</p>
          </Modal>
        </ThemeProvider>
      );
      expect(await axe(container)).toHaveNoViolations();
    });

    it('Select has zero violations', async () => {
      const { container } = render(
        <ThemeProvider initialTheme={theme}>
          <Select
            label="Role"
            options={[
              { value: 'admin', label: 'Admin' },
              { value: 'user', label: 'User' },
            ]}
          />
        </ThemeProvider>
      );
      expect(await axe(container)).toHaveNoViolations();
    });

    it('Tabs have zero violations', async () => {
      const { container } = render(
        <ThemeProvider initialTheme={theme}>
          <Tabs defaultIndex={0}>
            <TabList>
              <Tab>Tab 1</Tab>
              <Tab>Tab 2</Tab>
            </TabList>
            <TabPanels>
              <TabPanel>Panel 1</TabPanel>
              <TabPanel>Panel 2</TabPanel>
            </TabPanels>
          </Tabs>
        </ThemeProvider>
      );
      expect(await axe(container)).toHaveNoViolations();
    });
  });
});
```
