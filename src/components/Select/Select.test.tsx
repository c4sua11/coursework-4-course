import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { axe } from 'jest-axe';
import '../../test/setup';
import { Select } from './Select';
import { SelectOption } from './types';

const testOptions: SelectOption[] = [
  { value: 'light', label: 'Светлая тема' },
  { value: 'dark', label: 'Тёмная тема' },
  { value: 'high-contrast', label: 'Высококонтрастная тема' },
  { value: 'custom', label: 'Пользовательская тема', disabled: true },
];

const ControlledSelect = ({ defaultValue = 'light' }: { defaultValue?: string }) => {
  const [value, setValue] = useState(defaultValue);
  return (
    <Select
      label="Выбор темы"
      options={testOptions}
      value={value}
      onChange={setValue}
    />
  );
};

describe('Компонент Select (WAI-ARIA Listbox)', () => {
  it('корректно рендерит триггер combobox с выбранным значением и label', () => {
    render(<ControlledSelect defaultValue="light" />);

    const combobox = screen.getByRole('combobox', { name: /Выбор темы/i });
    expect(combobox).toBeInTheDocument();
    expect(combobox).toHaveTextContent('Светлая тема');
    expect(combobox).toHaveAttribute('aria-expanded', 'false');
    expect(combobox).toHaveAttribute('aria-haspopup', 'listbox');
  });

  it('раскрывает список опций при клике и выставляет aria-expanded="true"', async () => {
    const user = userEvent.setup();
    render(<ControlledSelect />);

    const combobox = screen.getByRole('combobox');
    await user.click(combobox);

    expect(combobox).toHaveAttribute('aria-expanded', 'true');
    const listbox = screen.getByRole('listbox');
    expect(listbox).toBeInTheDocument();

    const options = screen.getAllByRole('option');
    expect(options).toHaveLength(4);
  });

  it('позволяет выбрать опцию кликом мыши и закрывает список', async () => {
    const user = userEvent.setup();
    render(<ControlledSelect defaultValue="light" />);

    const combobox = screen.getByRole('combobox');
    await user.click(combobox);

    const darkOption = screen.getByRole('option', { name: 'Тёмная тема' });
    await user.click(darkOption);

    expect(combobox).toHaveTextContent('Тёмная тема');
    expect(combobox).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('поддерживает полноценную навигацию с клавиатуры (ArrowDown, Enter, Escape)', async () => {
    const user = userEvent.setup();
    render(<ControlledSelect defaultValue="light" />);

    const combobox = screen.getByRole('combobox');

    // Фокусируемся по Tab
    await user.tab();
    expect(combobox).toHaveFocus();

    // Открываем стрелкой вниз
    await user.keyboard('{ArrowDown}');
    expect(combobox).toHaveAttribute('aria-expanded', 'true');

    // Перемещаемся вниз к "Тёмная тема"
    await user.keyboard('{ArrowDown}');

    // Подтверждаем выбор по Enter
    await user.keyboard('{Enter}');
    expect(combobox).toHaveTextContent('Тёмная тема');
    expect(combobox).toHaveAttribute('aria-expanded', 'false');

    // Открываем и закрываем клавишей Escape
    await user.keyboard('{ArrowDown}');
    expect(combobox).toHaveAttribute('aria-expanded', 'true');

    await user.keyboard('{Escape}');
    expect(combobox).toHaveAttribute('aria-expanded', 'false');
    expect(combobox).toHaveFocus();
  });

  it('не позволяет выбрать заблокированную опцию', async () => {
    const handleChange = vi.fn();
    const user = userEvent.setup();

    render(
      <Select
        label="Тест"
        options={testOptions}
        value="light"
        onChange={handleChange}
      />
    );

    const combobox = screen.getByRole('combobox');
    await user.click(combobox);

    const disabledOption = screen.getByRole('option', { name: 'Пользовательская тема' });
    expect(disabledOption).toHaveAttribute('aria-disabled', 'true');

    await user.click(disabledOption);
    expect(handleChange).not.toHaveBeenCalled();
    expect(combobox).toHaveAttribute('aria-expanded', 'true');
  });

  it('успешно проходит автоматический аудит доступности axe-core (0 нарушений)', async () => {
    const { container } = render(
      <div className="max-w-xs space-y-4">
        <Select label="Язык интерфейса" options={testOptions} defaultValue="light" />
        <Select label="Заблокировано" options={testOptions} disabled />
        <Select label="С ошибкой" options={testOptions} error="Обязательно выберите вариант" />
      </div>
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
