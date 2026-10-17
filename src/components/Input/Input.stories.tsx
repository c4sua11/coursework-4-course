import type { Meta, StoryObj } from '@storybook/react';
import { Input } from './Input';

const meta: Meta<typeof Input> = {
  title: 'Компоненты/Input',
  component: Input,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Доступное поле ввода данных. Обеспечивает семантическую связку label, helperText и сообщений об ошибках через WAI-ARIA атрибуты (aria-describedby, aria-invalid, role="alert").',
      },
    },
  },
  argTypes: {
    label: { control: 'text', description: 'Текст подписи поля' },
    helperText: { control: 'text', description: 'Поясняющий текст' },
    error: { control: 'text', description: 'Текст ошибки валидации' },
    inputSize: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Размер поля ввода',
    },
    disabled: { control: 'boolean', description: 'Блокировка поля' },
    isRequired: { control: 'boolean', description: 'Обязательное поле' },
    fullWidth: { control: 'boolean', description: 'Растянуть по ширине' },
  },
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {
  args: {
    label: 'Имя пользователя',
    placeholder: 'Введите ваше имя',
  },
};

export const WithHelperText: Story = {
  args: {
    label: 'Электронная почта',
    placeholder: 'example@domain.com',
    helperText: 'Мы не передаем ваши данные третьим лицам.',
  },
};

export const WithError: Story = {
  args: {
    label: 'Пароль',
    type: 'password',
    defaultValue: '123',
    error: 'Пароль должен содержать не менее 8 символов',
  },
};

export const RequiredField: Story = {
  args: {
    label: 'Номер телефона',
    placeholder: '+7 (999) 000-00-00',
    isRequired: true,
  },
};

export const WithIcons: Story = {
  render: () => (
    <div className="space-y-4 max-w-sm">
      <Input
        label="Поиск по сайту"
        placeholder="Поиск компонентов..."
        leftElement={
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        }
      />
      <Input
        label="Стоимость"
        placeholder="0.00"
        rightElement={<span className="text-xs font-semibold">₽/мес</span>}
      />
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="space-y-4 max-w-sm">
      <Input label="Размер Small (sm)" inputSize="sm" placeholder="Компактное поле" />
      <Input label="Размер Medium (md)" inputSize="md" placeholder="Стандартное поле" />
      <Input label="Размер Large (lg)" inputSize="lg" placeholder="Крупное поле" />
    </div>
  ),
};

export const Disabled: Story = {
  args: {
    label: 'Заблокированное поле',
    value: 'Значение нельзя изменить',
    disabled: true,
  },
};
