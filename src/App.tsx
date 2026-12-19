import React, { useState } from 'react';
import { ThemeProvider, useTheme } from './theme';
import { Theme } from './theme/types';
import {
  AIThemeAssistant,
  Alert,
  Button,
  Checkbox,
  Input,
  Modal,
  Select,
  Switch,
  Tabs,
} from './components';

const AppContent: React.FC = () => {
  const { theme, resolvedTheme, setTheme, isHighContrast } = useTheme();
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('developer');
  const [agreed, setAgreed] = useState(true);
  const [liveNotifications, setLiveNotifications] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const emailError =
    email.length > 0 && !email.includes('@') ? 'Введите корректный адрес электронной почты' : undefined;

  return (
    <div className="min-h-screen p-6 sm:p-8 bg-background text-foreground transition-colors">
      <header className="max-w-5xl mx-auto mb-8 border-b border-border pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Библиотека UI-компонентов</h1>
            <p className="text-muted-foreground mt-1">
              Доступные компоненты (WAI-ARIA / WCAG 2.2 AA–AAA) и ИИ-ассистент тем на TensorFlow.js.
            </p>
          </div>

          <div className="text-xs font-mono px-3 py-1.5 rounded bg-muted text-muted-foreground border border-border">
            Тема: <span className="font-bold text-foreground">{resolvedTheme}</span>
            {isHighContrast && ' (WCAG AAA active)'}
          </div>
        </div>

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
              className={`px-3 py-1.5 text-xs font-semibold rounded-md border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                theme === item.id
                  ? 'bg-primary text-primary-foreground border-primary ring-2 ring-primary ring-offset-2 ring-offset-background'
                  : 'bg-secondary text-secondary-foreground border-border hover:bg-secondary/80'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </header>

      <main className="max-w-5xl mx-auto space-y-6">
        <AIThemeAssistant />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="p-6 rounded-lg border border-border bg-card text-card-foreground shadow-sm space-y-4">
            <h2 className="text-xl font-semibold">Форма с WAI-ARIA валидацией</h2>
            <Input
              label="Рабочий Email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={emailError}
              helperText="Ошибки озвучиваются экранным диктором через role='alert'"
              isRequired
            />
            <Select
              label="Роль пользователя"
              value={role}
              onChange={setRole}
              options={[
                { value: 'developer', label: 'Фронтенд-разработчик' },
                { value: 'designer', label: 'UI/UX дизайнер' },
                { value: 'qa', label: 'Инженер по доступности' },
              ]}
            />
            <div className="space-y-2 pt-1">
              <Checkbox
                label="Подтверждаю соответствие требованиям доступности"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
              />
              <Switch
                label="Живые оповещения (aria-live)"
                checked={liveNotifications}
                onCheckedChange={(checked) => setLiveNotifications(checked)}
              />
            </div>
            <div className="flex flex-wrap gap-2 pt-2">
              <Button variant="primary" onClick={() => setIsModalOpen(true)}>
                Открыть Modal (FocusTrap)
              </Button>
              <Button variant="secondary">Сохранить</Button>
              <Button variant="outline">Отмена</Button>
            </div>
          </section>

          <section className="p-6 rounded-lg border border-border bg-card text-card-foreground shadow-sm space-y-4">
            <h2 className="text-xl font-semibold">Вкладки (Roving Tabindex) и Alert</h2>
            <Tabs
              ariaLabel="Демонстрационные разделы"
              defaultActiveTab="overview"
              items={[
                {
                  id: 'overview',
                  label: 'Клавиатура',
                  content: (
                    <p className="text-sm text-muted-foreground pt-2">
                      Переключайте вкладки стрелками ← / →, затем нажмите Tab для перехода к содержимому панели.
                    </p>
                  ),
                },
                {
                  id: 'tokens',
                  label: 'Токены',
                  content: (
                    <p className="text-sm text-muted-foreground pt-2">
                      Все цвета привязаны к CSS Custom Properties и обновляются мгновенно через ИИ-ассистент выше.
                    </p>
                  ),
                },
                {
                  id: 'wcag',
                  label: 'WCAG AAA',
                  content: (
                    <p className="text-sm text-muted-foreground pt-2">
                      Коэффициент контрастности в высококонтрастной теме достигает 21:1.
                    </p>
                  ),
                },
              ]}
            />
            {liveNotifications && (
              <Alert status="info" title="Готово к проверке">
                Все 8 компонентов и ML-модель TensorFlow.js доступны с клавиатуры без мыши.
              </Alert>
            )}
          </section>
        </div>

        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Проверка ловушки фокуса (FocusTrap)"
          description="Нажимайте Tab / Shift+Tab — фокус останется внутри диалога. Нажмите Esc для закрытия и возврата фокуса."
          footer={
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setIsModalOpen(false)}>
                Закрыть
              </Button>
              <Button variant="primary" onClick={() => setIsModalOpen(false)}>
                Подтвердить
              </Button>
            </div>
          }
        >
          <Input label="Тестовое поле внутри модального окна" placeholder="Фокус удерживается внутри" />
        </Modal>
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
