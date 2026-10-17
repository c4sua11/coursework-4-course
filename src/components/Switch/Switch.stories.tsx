import type { Meta, StoryObj } from '@storybook/react';
import { Switch } from './Switch';

const meta: Meta<typeof Switch> = {
  title: 'Компоненты/Switch',
  component: Switch,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Доступный переключатель-тумблер по стандарту WAI-ARIA (role="switch", aria-checked). Поддерживает управление клавиатурой (Space, Enter) и плавную анимацию переключения.',
      },
    },
  },
  argTypes: {
    label: { control: 'text', description: 'Текст подписи' },
    description: { control: 'text', description: 'Поясняющий текст' },
    checked: { control: 'boolean', description: 'Состояние тумблера' },
    disabled: { control: 'boolean', description: 'Блокировка тумблера' },
    switchSize: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Размер',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Switch>;

export const Default: Story = {
  args: {
    label: 'Включить автоматическое сохранение',
  },
};

export const Active: Story = {
  args: {
    label: 'Тёмная тема интерфейса',
    defaultChecked: true,
  },
};

export const WithDescription: Story = {
  args: {
    label: 'Режим повышенной контрастности (WCAG AAA)',
    description: 'Увеличивает контрастность всех элементов до коэффициента не менее 7:1.',
    defaultChecked: true,
  },
};

export const Sizes: Story = {
  render: () => (
    <div className="space-y-4">
      <Switch switchSize="sm" label="Размер Small (sm)" defaultChecked />
      <Switch switchSize="md" label="Размер Medium (md)" defaultChecked />
      <Switch switchSize="lg" label="Размер Large (lg)" defaultChecked />
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div className="space-y-4">
      <Switch label="Недоступная функция (выключено)" disabled />
      <Switch label="Недоступная функция (включено)" disabled defaultChecked />
    </div>
  ),
};
