import type { Meta, StoryObj } from '@storybook/react';
import { Checkbox } from './Checkbox';

const meta: Meta<typeof Checkbox> = {
  title: 'Компоненты/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Доступный флажок (Checkbox) с кастомной стилизацией и поддержкой состояний checked, indeterminate (aria-checked="mixed"), клавиатурного управления (Space) и контрастных тем.',
      },
    },
  },
  argTypes: {
    label: { control: 'text', description: 'Текст подписи' },
    description: { control: 'text', description: 'Поясняющий текст' },
    checked: { control: 'boolean', description: 'Состояние выбора' },
    isIndeterminate: { control: 'boolean', description: 'Промежуточное состояние' },
    disabled: { control: 'boolean', description: 'Блокировка чекбокса' },
    checkboxSize: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Размер',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Checkbox>;

export const Default: Story = {
  args: {
    label: 'Запомнить меня на этом устройстве',
  },
};

export const Checked: Story = {
  args: {
    label: 'Получать ежемесячный дайджест',
    defaultChecked: true,
  },
};

export const WithDescription: Story = {
  args: {
    label: 'Двухфакторная аутентификация',
    description: 'Запрашивать код подтверждения из SMS при каждом входе с нового устройства.',
    defaultChecked: true,
  },
};

export const IndeterminateState: Story = {
  args: {
    label: 'Выбрать все элементы (выбраны частично)',
    isIndeterminate: true,
  },
};

export const Sizes: Story = {
  render: () => (
    <div className="space-y-3">
      <Checkbox checkboxSize="sm" label="Размер Small (sm)" defaultChecked />
      <Checkbox checkboxSize="md" label="Размер Medium (md)" defaultChecked />
      <Checkbox checkboxSize="lg" label="Размер Large (lg)" defaultChecked />
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div className="space-y-3">
      <Checkbox label="Заблокировано (не активно)" disabled />
      <Checkbox label="Заблокировано (активно)" disabled defaultChecked />
      <Checkbox label="Заблокировано (indeterminate)" disabled isIndeterminate />
    </div>
  ),
};
