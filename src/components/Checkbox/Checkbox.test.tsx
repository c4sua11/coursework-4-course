import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { axe } from 'jest-axe';
import '../../test/setup';
import { Checkbox } from './Checkbox';

const ControlledCheckbox = ({ isIndeterminate = false }) => {
  const [checked, setChecked] = useState(false);
  return (
    <Checkbox
      label="Согласен с условиями"
      checked={checked}
      isIndeterminate={isIndeterminate}
      onChange={(e) => setChecked(e.target.checked)}
    />
  );
};

describe('Компонент Checkbox', () => {
  it('корректно переключает состояние при клике', async () => {
    const user = userEvent.setup();
    render(<ControlledCheckbox />);

    const checkbox = screen.getByRole('checkbox', { name: 'Согласен с условиями' });
    expect(checkbox).not.toBeChecked();

    await user.click(checkbox);
    expect(checkbox).toBeChecked();

    await user.click(checkbox);
    expect(checkbox).not.toBeChecked();
  });

  it('поддерживает переключение клавишей Пробел (Space)', async () => {
    const user = userEvent.setup();
    render(<ControlledCheckbox />);

    const checkbox = screen.getByRole('checkbox', { name: 'Согласен с условиями' });

    await user.tab();
    expect(checkbox).toHaveFocus();

    await user.keyboard(' ');
    expect(checkbox).toBeChecked();

    await user.keyboard(' ');
    expect(checkbox).not.toBeChecked();
  });

  it('корректно выставляет aria-checked="mixed" для промежуточного состояния (indeterminate)', () => {
    render(<ControlledCheckbox isIndeterminate={true} />);
    const checkbox = screen.getByRole('checkbox', { name: 'Согласен с условиями' });

    expect(checkbox).toHaveAttribute('aria-checked', 'mixed');
  });

  it('блокирует переключение при disabled', async () => {
    const handleChange = vi.fn();
    const user = userEvent.setup();

    render(
      <Checkbox
        label="Заблокированный пункт"
        disabled
        onChange={handleChange}
      />
    );

    const checkbox = screen.getByRole('checkbox', { name: 'Заблокированный пункт' });
    expect(checkbox).toBeDisabled();

    await user.click(checkbox);
    expect(handleChange).not.toHaveBeenCalled();
  });

  it('работает в неуправляемом режиме с defaultChecked', async () => {
    const user = userEvent.setup();
    render(<Checkbox label="Автономный флажок" defaultChecked />);

    const checkbox = screen.getByRole('checkbox', { name: 'Автономный флажок' });
    expect(checkbox).toBeChecked();

    await user.click(checkbox);
    expect(checkbox).not.toBeChecked();

    await user.click(checkbox);
    expect(checkbox).toBeChecked();
  });

  it('проходит автоматический аудит доступности axe-core (0 нарушений)', async () => {
    const { container } = render(
      <div className="space-y-3">
        <Checkbox label="Опция 1" description="Пояснение к опции 1" defaultChecked />
        <Checkbox label="Опция 2" isIndeterminate />
        <Checkbox label="Опция 3" disabled />
      </div>
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
