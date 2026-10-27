import type { Meta, StoryObj } from '@storybook/react';
import { Select } from './Select';

const sampleOptions = [
  { value: 'react', label: 'React.js' },
  { value: 'vue', label: 'Vue.js' },
  { value: 'svelte', label: 'Svelte' },
  { value: 'angular', label: 'Angular', disabled: true },
  { value: 'solid', label: 'Solid.js' },
];

const meta: Meta<typeof Select> = {
  title: 'Компоненты/Select (Listbox)',
  component: Select,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Доступный кастомный выпадающий список по стандарту W3C WAI-ARIA Listbox Pattern. Реализует навигацию стрелками вверх/вниз, Home/End, выбор клавишами Enter/Space, закрытие по Escape и клику снаружи.',
      },
    },
  },
  argTypes: {
    label: { control: 'text', description: 'Подпись поля' },
    placeholder: { control: 'text', description: 'Текст плейсхолдера' },
    helperText: { control: 'text', description: 'Пояснение' },
    error: { control: 'text', description: 'Сообщение об ошибке' },
    disabled: { control: 'boolean', description: 'Блокировка компонента' },
    isRequired: { control: 'boolean', description: 'Обязательное поле' },
  },
};

export default meta;
type Story = StoryObj<typeof Select>;

export const Default: Story = {
  args: {
    label: 'Основной стек фронтенда',
    options: sampleOptions,
    placeholder: 'Выберите технологию...',
  },
};

export const WithPreselected: Story = {
  args: {
    label: 'Тема оформления',
    defaultValue: 'vue',
    options: sampleOptions,
  },
};

export const WithHelperText: Story = {
  args: {
    label: 'Роль в команде',
    placeholder: 'Выберите должность...',
    options: [
      { value: 'dev', label: 'Frontend Developer' },
      { value: 'qa', label: 'QA Engineer' },
      { value: 'design', label: 'UI/UX Designer' },
    ],
    helperText: 'Роль определяет уровень доступа к внутренним проектам.',
  },
};

export const WithError: Story = {
  args: {
    label: 'Регион доставки',
    placeholder: 'Выберите город...',
    options: [
      { value: 'msk', label: 'Москва' },
      { value: 'spb', label: 'Санкт-Петербург' },
    ],
    error: 'Пожалуйста, выберите город из списка',
    isRequired: true,
  },
};

export const LongList: Story = {
  args: {
    label: 'Часовой пояс',
    placeholder: 'Выберите часовой пояс...',
    options: Array.from({ length: 20 }, (_, i) => ({
      value: `gmt-${i}`,
      label: `UTC ${i >= 10 ? '+' : '+0'}${i}:00 (Город ${i + 1})`,
    })),
  },
};

export const Disabled: Story = {
  args: {
    label: 'Заблокированный выбор',
    options: sampleOptions,
    defaultValue: 'react',
    disabled: true,
  },
};
