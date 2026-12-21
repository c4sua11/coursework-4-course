import React, { useEffect } from 'react';
import type { Preview } from '@storybook/react-vite';
import { ThemeProvider, useTheme } from '../src/theme';
import { Theme } from '../src/theme/types';
import '../src/index.css';

// Внутренний компонент для синхронизации тулбара Storybook с React Context
const StoryThemeBridge: React.FC<{
  theme: Theme;
  children: React.ReactNode;
}> = ({ theme, children }) => {
  const { setTheme, isHighContrast } = useTheme();

  useEffect(() => {
    setTheme(theme);
  }, [theme, setTheme]);

  // data-theme ставится ThemeProvider на <html>, поэтому не дублируем его здесь:
  // иначе селектор [data-theme="..."] на внутреннем div перебивает inline-переменные ИИ-темы.
  return (
    <div
      className={`min-h-[160px] p-6 bg-background text-foreground transition-colors rounded-lg font-sans ${
        isHighContrast ? 'border-2 border-foreground' : 'border border-border'
      }`}
    >
      {children}
    </div>
  );
};

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      // Автоматический аудит контрастности и доступности axe-core
      test: 'todo',
    },
    backgrounds: {
      disable: true, // Цвет фона контролируется дизайн-токенами библиотеки
    },
  },
  globalTypes: {
    theme: {
      name: 'Тема оформления',
      description: 'Глобальное переключение тем библиотеки компонентов',
      defaultValue: 'light',
      toolbar: {
        icon: 'paintbrush',
        items: [
          { value: 'light', title: '☀️ Светлая тема', left: '☀️' },
          { value: 'dark', title: '🌙 Тёмная тема', left: '🌙' },
          { value: 'high-contrast', title: '👁️ Высококонтрастная (WCAG AAA)', left: '👁️' },
        ],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    (Story, context) => {
      const selectedTheme = (context.globals.theme as Theme) || 'light';

      return (
        <ThemeProvider defaultTheme={selectedTheme} disableTransitionOnChange={true}>
          <StoryThemeBridge theme={selectedTheme}>
            <Story />
          </StoryThemeBridge>
        </ThemeProvider>
      );
    },
  ],
};

export default preview;