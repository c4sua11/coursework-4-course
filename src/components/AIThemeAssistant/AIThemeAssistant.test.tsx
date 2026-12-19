import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, afterEach } from 'vitest';
import { axe } from 'jest-axe';
import '../../test/setup';
import { ThemeProvider } from '../../theme';
import { resetGeneratedThemeTokens } from '../../ml';
import { AIThemeAssistant } from './AIThemeAssistant';

describe('Компонент AIThemeAssistant (TensorFlow.js)', () => {
  afterEach(() => {
    resetGeneratedThemeTokens();
  });

  it('генерирует доступную палитру через TensorFlow.js и применяет токены', async () => {
    const user = userEvent.setup();
    render(
      <ThemeProvider defaultTheme="light">
        <AIThemeAssistant />
      </ThemeProvider>
    );

    expect(
      screen.getByRole('heading', { name: /ИИ-ассистент тем и доступности/i })
    ).toBeInTheDocument();

    const generateBtn = screen.getByRole('button', { name: /Подобрать и оценить ИИ/i });
    await user.click(generateBtn);

    await waitFor(() => {
      expect(screen.getByText(/Результат работы TensorFlow\.js/i)).toBeInTheDocument();
      expect(screen.getByText(/Вероятности Softmax/i)).toBeInTheDocument();
    });

    expect(screen.getByRole('button', { name: /Сбросить ИИ-тему/i })).toBeInTheDocument();
  });

  it.each(['light', 'dark', 'high-contrast'] as const)(
    'не имеет нарушений доступности axe-core в теме: %s',
    async (theme) => {
      const { container } = render(
        <ThemeProvider defaultTheme={theme}>
          <AIThemeAssistant />
        </ThemeProvider>
      );
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    }
  );
});
