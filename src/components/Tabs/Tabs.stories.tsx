import type { Meta, StoryObj } from '@storybook/react';
import { Tabs } from './Tabs';
import { TabItem } from './types';
import { Input } from '../Input';
import { Button } from '../Button';
import { Switch } from '../Switch';

const sampleTabs: TabItem[] = [
  {
    id: 'account',
    label: 'Профиль',
    content: (
      <div className="space-y-4 max-w-md pt-2">
        <Input label="Имя пользователя" defaultValue="Алексей Смирнов" />
        <Input label="Email" defaultValue="alex@example.com" />
        <Button>Сохранить изменения</Button>
      </div>
    ),
  },
  {
    id: 'appearance',
    label: 'Внешний вид',
    content: (
      <div className="space-y-4 max-w-md pt-2">
        <Switch label="Высококонтрастный режим" description="Соответствие стандарту WCAG AAA (7:1)" />
        <Switch label="Анимации интерфейса" defaultChecked />
      </div>
    ),
  },
  {
    id: 'notifications',
    label: 'Уведомления',
    content: (
      <div className="space-y-3 pt-2 text-muted-foreground">
        <p>Управление push-уведомлениями и рассылками на электронную почту.</p>
      </div>
    ),
  },
  {
    id: 'danger',
    label: 'Опасная зона',
    content: (
      <div className="space-y-3 pt-2 text-destructive">
        <p>Удаление аккаунта и очистка всех персональных настроек.</p>
        <Button variant="danger">Удалить аккаунт</Button>
      </div>
    ),
  },
];

const meta: Meta<typeof Tabs> = {
  title: 'Компоненты/Tabs (Roving Tabindex)',
  component: Tabs,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Доступный компонент вкладок по стандарту W3C WAI-ARIA Tabs pattern. Реализует клавиатурную навигацию по паттерну Roving Tabindex (активная вкладка tabIndex=0, перемещение стрелками влево/вправо, Home/End с автоматическим переносом фокуса).',
      },
    },
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['line', 'pills', 'enclosed'],
      description: 'Стиль вкладок',
    },
    orientation: {
      control: 'select',
      options: ['horizontal', 'vertical'],
      description: 'Ориентация списка вкладок',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Tabs>;

export const LineVariant: Story = {
  args: {
    items: sampleTabs,
    variant: 'line',
  },
};

export const PillsVariant: Story = {
  args: {
    items: sampleTabs,
    variant: 'pills',
  },
};

export const EnclosedVariant: Story = {
  args: {
    items: sampleTabs,
    variant: 'enclosed',
  },
};

export const Vertical: Story = {
  args: {
    items: sampleTabs,
    orientation: 'vertical',
    variant: 'line',
  },
};

export const WithIcons: Story = {
  args: {
    variant: 'pills',
    items: [
      {
        id: 'home',
        label: 'Главная',
        icon: (
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
        ),
        content: <p className="pt-2">Содержимое главной страницы.</p>,
      },
      {
        id: 'settings',
        label: 'Настройки',
        icon: (
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        ),
        content: <p className="pt-2">Параметры системы.</p>,
      },
    ],
  },
};
