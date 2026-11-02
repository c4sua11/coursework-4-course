import { render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { axe } from 'jest-axe';
import './setup';
import { ThemeProvider } from '../theme';
import { Theme } from '../theme/types';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Checkbox } from '../components/Checkbox';
import { Switch } from '../components/Switch';
import { Alert } from '../components/Alert';
import { Select } from '../components/Select';
import { Tabs } from '../components/Tabs';

const themesToTest: Theme[] = ['light', 'dark', 'high-contrast'];

// Набор тестовых вариантов для каждого компонента
const renderComponentMatrix = () => (
  <main className="space-y-6 p-6">
    {/* 1. Button matrix */}
    <section aria-label="Button Matrix" className="flex flex-wrap gap-2">
      <Button variant="primary">Primary Action</Button>
      <Button variant="secondary">Secondary Action</Button>
      <Button variant="outline">Outline Action</Button>
      <Button variant="ghost">Ghost Action</Button>
      <Button variant="danger">Danger Action</Button>
      <Button isLoading loadingText="Загрузка данных...">Loading Action</Button>
      <Button disabled>Disabled Action</Button>
    </section>

    {/* 2. Input matrix */}
    <section aria-label="Input Matrix" className="space-y-3 max-w-sm">
      <Input label="Логин пользователя" placeholder="ivan_ivanov" isRequired />
      <Input
        label="Электронная почта"
        type="email"
        helperText="Используется только для важных оповещений"
      />
      <Input
        label="Пароль"
        type="password"
        error="Пароль должен содержать не менее 8 знаков"
      />
      <Input label="Архивный ID" disabled value="ID-99214" />
    </section>

    {/* 3. Checkbox matrix */}
    <section aria-label="Checkbox Matrix" className="space-y-2">
      <Checkbox label="Принять пользовательское соглашение" defaultChecked />
      <Checkbox
        label="Уведомления безопасности"
        description="Присылать оповещения о входе в систему"
      />
      <Checkbox label="Выбрать все подпункты" isIndeterminate />
      <Checkbox label="Заблокированная опция" disabled />
    </section>

    {/* 4. Switch matrix */}
    <section aria-label="Switch Matrix" className="space-y-3">
      <Switch label="Автоматическое сохранение формы" defaultChecked />
      <Switch
        label="Звуковые эффекты интерфейса"
        description="Воспроизводить звуки при получении системных сообщений"
      />
      <Switch label="Режим разработчика" disabled />
    </section>

    {/* 5. Alert matrix */}
    <section aria-label="Alert Matrix" className="space-y-3 max-w-lg">
      <Alert status="info" title="Информационное уведомление" onClose={() => {}}>
        Новая версия библиотеки доступна в репозитории.
      </Alert>
      <Alert status="success" title="Успешное действие">
        Все токены тем успешно сгенерированы.
      </Alert>
      <Alert status="warning" title="Предупреждение">
        Контрастность элементов близка к минимальному порогу.
      </Alert>
      <Alert status="error" title="Ошибка системы" onClose={() => {}}>
        Не удалось загрузить внешние шрифты.
      </Alert>
    </section>

    {/* 6. Select matrix */}
    <section aria-label="Select Matrix" className="space-y-3 max-w-sm">
      <Select
        label="Город проживания"
        placeholder="Выберите город..."
        options={[
          { value: 'msk', label: 'Москва' },
          { value: 'spb', label: 'Санкт-Петербург' },
          { value: 'kzn', label: 'Казань', disabled: true },
        ]}
      />
      <Select
        label="Язык системы"
        defaultValue="ru"
        options={[
          { value: 'ru', label: 'Русский язык' },
          { value: 'en', label: 'English' },
        ]}
      />
    </section>

    {/* 7. Tabs matrix */}
    <section aria-label="Tabs Matrix" className="max-w-md">
      <Tabs
        items={[
          { id: 'tab1', label: 'Вкладка 1', content: <p>Контент первой панели</p> },
          { id: 'tab2', label: 'Вкладка 2', content: <p>Контент второй панели</p> },
          { id: 'tab3', label: 'Архив', content: <p>Архивный контент</p>, disabled: true },
        ]}
      />
    </section>
  </main>
);

describe('Матричный аудит доступности (axe-core WCAG 2.1 AA/AAA Matrix)', () => {
  themesToTest.forEach((themeName) => {
    it(`полный набор компонентов не имеет нарушений доступности в теме: ${themeName}`, async () => {
      const { container } = render(
        <ThemeProvider defaultTheme={themeName} disableTransitionOnChange={true}>
          {renderComponentMatrix()}
        </ThemeProvider>
      );

      const results = await axe(container, {
        runOnly: {
          type: 'tag',
          values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'],
        },
      });

      expect(results).toHaveNoViolations();
    });
  });
});
