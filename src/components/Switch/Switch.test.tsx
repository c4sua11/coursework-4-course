import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { axe } from 'jest-axe';
import '../../test/setup';
import { Switch } from './Switch';

const ControlledSwitch = () => {
  const [checked, setChecked] = useState(false);
  return (
    <Switch
      label="Push-уведомления"
      checked={checked}
      onCheckedChange={setChecked}
    />
  );
};

describe('Компонент Switch', () => {
  it('корректно рендерит переключатель с ролью switch и aria-checked', () => {
    render(<Switch label="Темная тема" defaultChecked={false} />);
    const toggle = screen.getByRole('switch', { name: 'Темная тема' });

    expect(toggle).toBeInTheDocument();
    expect(toggle).toHaveAttribute('aria-checked', 'false');
  });

  it('переключает состояние при клике мышью', async () => {
    const user = userEvent.setup();
    render(<ControlledSwitch />);

    const toggle = screen.getByRole('switch', { name: 'Push-уведомления' });
    expect(toggle).toHaveAttribute('aria-checked', 'false');

    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-checked', 'true');

    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-checked', 'false');
  });

  it('поддерживает управление с клавиатуры (Space и Enter)', async () => {
    const user = userEvent.setup();
    render(<ControlledSwitch />);

    const toggle = screen.getByRole('switch', { name: 'Push-уведомления' });

    await user.tab();
    expect(toggle).toHaveFocus();

    // Переключение по Space
    await user.keyboard(' ');
    expect(toggle).toHaveAttribute('aria-checked', 'true');

    // Переключение по Enter
    await user.keyboard('{Enter}');
    expect(toggle).toHaveAttribute('aria-checked', 'false');
  });

  it('блокирует переключение при disabled', async () => {
    const handleChange = vi.fn();
    const user = userEvent.setup();

    render(
      <Switch
        label="Режим полета"
        disabled
        onCheckedChange={handleChange}
      />
    );

    const toggle = screen.getByRole('switch', { name: 'Режим полета' });
    expect(toggle).toBeDisabled();

    await user.click(toggle);
    expect(handleChange).not.toHaveBeenCalled();
  });

  it('проходит автоматический аудит доступности axe-core (0 нарушений)', async () => {
    const { container } = render(
      <div className="space-y-4">
        <Switch label="Уведомления" description="Получать новости по почте" defaultChecked />
        <Switch label="Звуковые сигналы" />
        <Switch label="Автоматическое сохранение" disabled />
      </div>
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
