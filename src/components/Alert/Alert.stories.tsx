import type { Meta, StoryObj } from '@storybook/react';
import { Alert } from './Alert';

const meta: Meta<typeof Alert> = {
  title: 'Компоненты/Alert',
  component: Alert,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Доступный компонент уведомлений (Alert). Реализует стандарты WAI-ARIA Live Regions: для ошибок и предупреждений используется role="alert" с aria-live="assertive", а для информационных и успешных статусов — role="status" с aria-live="polite".',
      },
    },
  },
  argTypes: {
    status: {
      control: 'select',
      options: ['info', 'success', 'warning', 'error'],
      description: 'Семантический статус уведомления',
    },
    title: { control: 'text', description: 'Заголовок' },
    children: { control: 'text', description: 'Текст сообщения' },
    hideIcon: { control: 'boolean', description: 'Скрыть иконку' },
  },
};

export default meta;
type Story = StoryObj<typeof Alert>;

export const Info: Story = {
  args: {
    status: 'info',
    title: 'Доступно обновление',
    children: 'Вышла новая версия дизайн-системы v1.2. Ознакомьтесь со списком изменений.',
  },
};

export const Success: Story = {
  args: {
    status: 'success',
    title: 'Изменения сохранены',
    children: 'Все параметры темы оформления успешно применены к профилю.',
  },
};

export const Warning: Story = {
  args: {
    status: 'warning',
    title: 'Низкий уровень контраста',
    children: 'Выбранная пользовательская цветовая схема может затруднить чтение текста.',
  },
};

export const ErrorAlert: Story = {
  args: {
    status: 'error',
    title: 'Ошибка аутентификации',
    children: 'Не удалось проверить цифровую подпись сессии. Повторите попытку входа.',
  },
};

export const Closable: Story = {
  args: {
    status: 'info',
    title: 'Временное уведомление',
    children: 'Это сообщение можно закрыть нажатием на крестик или клавишей Enter/Space.',
    onClose: () => alert('Уведомление закрыто!'),
  },
};

export const AllStatuses: Story = {
  render: () => (
    <div className="space-y-4 max-w-xl">
      <Alert status="info" title="Информационное сообщение" onClose={() => {}}>
        Полезная подсказка о работе интерфейса.
      </Alert>
      <Alert status="success" title="Успешная операция" onClose={() => {}}>
        Транзакция успешно обработана.
      </Alert>
      <Alert status="warning" title="Предупреждение системы" onClose={() => {}}>
        Срок действия сессии истекает через 5 минут.
      </Alert>
      <Alert status="error" title="Критическая ошибка" onClose={() => {}}>
        Не удалось соединиться с сервером базы данных.
      </Alert>
    </div>
  ),
};
