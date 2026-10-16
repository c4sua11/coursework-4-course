import { render, screen, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import React from 'react';
import { ThemeProvider, useTheme } from './ThemeProvider';

// Компонент-потребитель для тестирования хука useTheme
const TestConsumer: React.FC = () => {
  const { theme, resolvedTheme, setTheme, isHighContrast } = useTheme();

  return (
    <div>
      <span data-testid="current-theme">{theme}</span>
      <span data-testid="resolved-theme">{resolvedTheme}</span>
      <span data-testid="is-high-contrast">{isHighContrast ? 'true' : 'false'}</span>
      <button onClick={() => setTheme('light')}>Set Light</button>
      <button onClick={() => setTheme('dark')}>Set Dark</button>
      <button onClick={() => setTheme('high-contrast')}>Set High Contrast</button>
      <button onClick={() => setTheme('system')}>Set System</button>
    </div>
  );
};

describe('ThemeProvider & useTheme', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
    vi.restoreAllMocks();
  });

  it('выбрасывает ошибку при использовании useTheme вне ThemeProvider', () => {
    // Подавляем console.error от React для ожидаемой ошибки
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => render(<TestConsumer />)).toThrow(
      'useTheme должен использоваться внутри <ThemeProvider>'
    );

    consoleError.mockRestore();
  });

  it('инициализируется с указанной темой по умолчанию и выставляет data-theme', () => {
    render(
      <ThemeProvider defaultTheme="dark">
        <TestConsumer />
      </ThemeProvider>
    );

    expect(screen.getByTestId('current-theme')).toHaveTextContent('dark');
    expect(screen.getByTestId('resolved-theme')).toHaveTextContent('dark');
    expect(screen.getByTestId('is-high-contrast')).toHaveTextContent('false');
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  });

  it('переключает тему при вызове setTheme и сохраняет в localStorage', async () => {
    const user = userEvent.setup();

    render(
      <ThemeProvider defaultTheme="light" storageKey="custom-theme-key">
        <TestConsumer />
      </ThemeProvider>
    );

    expect(screen.getByTestId('current-theme')).toHaveTextContent('light');

    // Кликаем по кнопке переключения на высококонтрастную тему
    await user.click(screen.getByRole('button', { name: 'Set High Contrast' }));

    expect(screen.getByTestId('current-theme')).toHaveTextContent('high-contrast');
    expect(screen.getByTestId('resolved-theme')).toHaveTextContent('high-contrast');
    expect(screen.getByTestId('is-high-contrast')).toHaveTextContent('true');
    expect(document.documentElement.getAttribute('data-theme')).toBe('high-contrast');
    expect(localStorage.getItem('custom-theme-key')).toBe('high-contrast');
  });

  it('загружает ранее сохраненную тему из localStorage при монтировании', () => {
    localStorage.setItem('accessible-ui-theme', 'high-contrast');

    render(
      <ThemeProvider defaultTheme="light">
        <TestConsumer />
      </ThemeProvider>
    );

    expect(screen.getByTestId('current-theme')).toHaveTextContent('high-contrast');
    expect(document.documentElement.getAttribute('data-theme')).toBe('high-contrast');
  });

  it('корректно определяет системную высококонтрастную тему при prefers-contrast: more', () => {
    // Мокируем window.matchMedia для эмуляции prefers-contrast: more
    window.matchMedia = vi.fn().mockImplementation((query: string) => {
      return {
        matches: query === '(prefers-contrast: more)',
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      };
    });

    render(
      <ThemeProvider defaultTheme="system">
        <TestConsumer />
      </ThemeProvider>
    );

    expect(screen.getByTestId('current-theme')).toHaveTextContent('system');
    expect(screen.getByTestId('resolved-theme')).toHaveTextContent('high-contrast');
    expect(screen.getByTestId('is-high-contrast')).toHaveTextContent('true');
    expect(document.documentElement.getAttribute('data-theme')).toBe('high-contrast');
  });
});
