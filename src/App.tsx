import React from 'react';
import { ThemeProvider, useTheme } from './theme';
import { Theme } from './theme/types';

const AppContent: React.FC = () => {
  const { theme, resolvedTheme, setTheme, isHighContrast } = useTheme();

  return (
    <div className="min-h-screen p-8 bg-background text-foreground transition-colors">
      <header className="max-w-4xl mx-auto mb-8 border-b pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Библиотека UI-компонентов</h1>
            <p className="text-muted-foreground mt-1">
              Архитектура тем и доступности (WCAG 2.1 AA / AAA).
            </p>
          </div>

          {/* Индикатор текущего режима */}
          <div className="text-xs font-mono px-3 py-1.5 rounded bg-muted text-muted-foreground border">
            Тема: <span className="font-bold text-foreground">{resolvedTheme}</span>
            {isHighContrast && ' (WCAG AAA active)'}
          </div>
        </div>

        {/* Панель переключения тем */}
        <div className="mt-6 flex flex-wrap items-center gap-2" role="group" aria-label="Выбор темы оформления">
          <span className="text-sm font-medium mr-2">Тема:</span>
          {(
            [
              { id: 'system', label: '💻 Системная' },
              { id: 'light', label: '☀️ Светлая' },
              { id: 'dark', label: '🌙 Тёмная' },
              { id: 'high-contrast', label: '👁️ Высококонтрастная (AAA)' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTheme(item.id as Theme)}
              aria-pressed={theme === item.id}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md border transition-all ${
                theme === item.id
                  ? 'bg-primary text-primary-foreground border-primary ring-2 ring-primary ring-offset-2 ring-offset-background'
                  : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </header>

      <main className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="p-6 rounded-lg border bg-card text-card-foreground shadow-sm">
          <h2 className="text-xl font-semibold mb-2">Семантические дизайн-токены</h2>
          <p className="text-sm text-muted-foreground mb-4">
            Цвета и фокусы автоматически адаптируются к выбранной теме.
          </p>
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex items-center px-2.5 py-1 rounded text-xs font-medium bg-primary text-primary-foreground">
              Primary (WCAG AA/AAA)
            </span>
            <span className="inline-flex items-center px-2.5 py-1 rounded text-xs font-medium bg-destructive text-destructive-foreground">
              Destructive
            </span>
            <span className="inline-flex items-center px-2.5 py-1 rounded text-xs font-medium bg-success text-success-foreground">
              Success
            </span>
          </div>
        </section>

        <section className="p-6 rounded-lg border bg-card text-card-foreground shadow-sm">
          <h2 className="text-xl font-semibold mb-2">Управление с клавиатуры</h2>
          <p className="text-sm text-muted-foreground mb-4">
            Используйте клавишу <code>Tab</code> для проверки видимого кольца фокуса (WCAG 2.4.7).
          </p>
          <div className="flex gap-3">
            <button
              type="button"
              className="px-4 py-2 bg-primary text-primary-foreground rounded-md font-medium text-sm hover:opacity-90"
            >
              Тестовая кнопка 1
            </button>
            <button
              type="button"
              className="px-4 py-2 bg-secondary text-secondary-foreground rounded-md font-medium text-sm hover:opacity-90 border"
            >
              Тестовая кнопка 2
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <ThemeProvider defaultTheme="system">
      <AppContent />
    </ThemeProvider>
  );
};

export default App;
