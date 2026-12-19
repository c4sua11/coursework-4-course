import type { Meta, StoryObj } from '@storybook/react-vite';
import { AIThemeAssistant } from './AIThemeAssistant';

const meta: Meta<typeof AIThemeAssistant> = {
  title: 'AI & Themes/AIThemeAssistant',
  component: AIThemeAssistant,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Интерактивный ИИ-ассистент на базе TensorFlow.js. Анализирует цветовые пары с учётом WCAG 2.2 и симуляции дальтонизма, подбирает и применяет доступные палитры дизайн-токенов.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof AIThemeAssistant>;

export const Default: Story = {
  args: {
    defaultBrandHex: '#2563eb',
    defaultBaseMode: 'light',
    defaultTargetLevel: 'AAA',
    autoApply: true,
  },
};

export const DarkBrandExplorer: Story = {
  args: {
    defaultBrandHex: '#7c3aed',
    defaultBaseMode: 'dark',
    defaultTargetLevel: 'AA',
    autoApply: true,
  },
};
