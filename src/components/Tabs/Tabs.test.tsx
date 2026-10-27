import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { axe } from 'jest-axe';
import '../../test/setup';
import { Tabs } from './Tabs';
import { TabItem } from './types';

const testItems: TabItem[] = [
  { id: 'general', label: 'Общие', content: 'Содержимое общих настроек' },
  { id: 'security', label: 'Безопасность', content: 'Параметры двухфакторной аутентификации' },
  { id: 'notifications', label: 'Уведомления', content: 'Настройки оповещений' },
  { id: 'billing', label: 'Оплата', content: 'Планы подписки', disabled: true },
];

const ControlledTabs = () => {
  const [activeTab, setActiveTab] = useState('general');
  return <Tabs items={testItems} activeTab={activeTab} onChange={setActiveTab} />;
};

describe('Компонент Tabs (WAI-ARIA Tabs pattern & Roving Tabindex)', () => {
  it('корректно рендерит tablist, tabs и tabpanel с WAI-ARIA атрибутами', () => {
    render(<ControlledTabs />);

    const tablist = screen.getByRole('tablist', { name: 'Вкладки' });
    expect(tablist).toBeInTheDocument();
    expect(tablist).toHaveAttribute('aria-orientation', 'horizontal');

    const tabs = screen.getAllByRole('tab');
    expect(tabs).toHaveLength(4);

    const activeTab = screen.getByRole('tab', { name: 'Общие' });
    expect(activeTab).toHaveAttribute('aria-selected', 'true');
    expect(activeTab).toHaveAttribute('tabIndex', '0');

    const inactiveTab = screen.getByRole('tab', { name: 'Безопасность' });
    expect(inactiveTab).toHaveAttribute('aria-selected', 'false');
    expect(inactiveTab).toHaveAttribute('tabIndex', '-1');

    const panel = screen.getByRole('tabpanel');
    expect(panel).toBeInTheDocument();
    expect(panel).toHaveTextContent('Содержимое общих настроек');
    expect(panel).toHaveAttribute('aria-labelledby', activeTab.id);
  });

  it('переключает активную вкладку и контент по клику мыши', async () => {
    const user = userEvent.setup();
    render(<ControlledTabs />);

    const securityTab = screen.getByRole('tab', { name: 'Безопасность' });
    await user.click(securityTab);

    expect(securityTab).toHaveAttribute('aria-selected', 'true');
    expect(securityTab).toHaveAttribute('tabIndex', '0');

    const panel = screen.getByRole('tabpanel');
    expect(panel).toHaveTextContent('Параметры двухфакторной аутентификации');
  });

  it('поддерживает навигацию Roving Tabindex стрелками (ArrowRight, ArrowLeft, Home, End)', async () => {
    const user = userEvent.setup();
    render(<ControlledTabs />);

    const generalTab = screen.getByRole('tab', { name: 'Общие' });
    const securityTab = screen.getByRole('tab', { name: 'Безопасность' });
    const notificationsTab = screen.getByRole('tab', { name: 'Уведомления' });

    // Фокусируемся по Tab на активной вкладке
    await user.tab();
    expect(generalTab).toHaveFocus();

    // Стрелка вправо -> Безопасность
    await user.keyboard('{ArrowRight}');
    expect(securityTab).toHaveFocus();
    expect(securityTab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Параметры двухфакторной аутентификации');

    // Стрелка вправо -> Уведомления (пропуская отключенную Оплату при цикличности)
    await user.keyboard('{ArrowRight}');
    expect(notificationsTab).toHaveFocus();
    expect(notificationsTab).toHaveAttribute('aria-selected', 'true');

    // Стрелка вправо на последней доступной вкладке -> возврат на первую "Общие"
    await user.keyboard('{ArrowRight}');
    expect(generalTab).toHaveFocus();
    expect(generalTab).toHaveAttribute('aria-selected', 'true');

    // Клавиша End -> переход к последней доступной вкладке "Уведомления"
    await user.keyboard('{End}');
    expect(notificationsTab).toHaveFocus();

    // Клавиша Home -> возврат на первую вкладку
    await user.keyboard('{Home}');
    expect(generalTab).toHaveFocus();
  });

  it('не переключается на заблокированную вкладку', async () => {
    const handleChange = vi.fn();
    const user = userEvent.setup();

    render(<Tabs items={testItems} onChange={handleChange} defaultActiveTab="general" />);

    const disabledTab = screen.getByRole('tab', { name: 'Оплата' });
    expect(disabledTab).toBeDisabled();

    await user.click(disabledTab);
    expect(handleChange).not.toHaveBeenCalled();
  });

  it('проходит автоматический аудит доступности axe-core (0 нарушений)', async () => {
    const { container } = render(
      <div className="space-y-6">
        <Tabs items={testItems} variant="line" />
        <Tabs items={testItems} variant="pills" />
        <Tabs items={testItems} variant="enclosed" />
      </div>
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
