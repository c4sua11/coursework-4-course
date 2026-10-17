import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { axe } from 'jest-axe';
import '../../test/setup';
import { Button } from './Button';

describe('Компонент Button', () => {
  it('корректно рендерит текст и атрибуты кнопки по умолчанию', () => {
    render(<Button>Нажать</Button>);
    const button = screen.getByRole('button', { name: 'Нажать' });

    expect(button).toBeInTheDocument();
    expect(button).toHaveAttribute('type', 'button');
    expect(button).not.toBeDisabled();
    expect(button).not.toHaveAttribute('aria-busy');
  });

  it('вызывает обработчик onClick при клике пользователем', async () => {
    const handleClick = vi.fn();
    const user = userEvent.setup();

    render(<Button onClick={handleClick}>Отправить</Button>);
    await user.click(screen.getByRole('button', { name: 'Отправить' }));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('корректно обрабатывает состояние disabled', async () => {
    const handleClick = vi.fn();
    const user = userEvent.setup();

    render(
      <Button disabled onClick={handleClick}>
        Заблокировано
      </Button>
    );

    const button = screen.getByRole('button', { name: 'Заблокировано' });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-disabled', 'true');

    await user.click(button);
    expect(handleClick).not.toHaveBeenCalled();
  });

  it('корректно обрабатывает состояние isLoading по стандарту WAI-ARIA', async () => {
    const handleClick = vi.fn();
    const user = userEvent.setup();

    render(
      <Button isLoading loadingText="Сохранение..." onClick={handleClick}>
        Сохранить
      </Button>
    );

    const button = screen.getByRole('button', { name: /Сохранение.../i });
    expect(button).toBeInTheDocument();
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-busy', 'true');
    expect(button).toHaveAttribute('aria-disabled', 'true');

    await user.click(button);
    expect(handleClick).not.toHaveBeenCalled();
  });

  it('поддерживает управление с клавиатуры (фокус по Tab, активация по Enter и Space)', async () => {
    const handleClick = vi.fn();
    const user = userEvent.setup();

    render(<Button onClick={handleClick}>Клавиатура</Button>);
    const button = screen.getByRole('button', { name: 'Клавиатура' });

    // Фокусируемся по Tab
    await user.tab();
    expect(button).toHaveFocus();

    // Активируем по Enter
    await user.keyboard('{Enter}');
    expect(handleClick).toHaveBeenCalledTimes(1);

    // Активируем по Space
    await user.keyboard(' ');
    expect(handleClick).toHaveBeenCalledTimes(2);
  });

  it('успешно проходит автоматический аудит доступности axe-core (0 нарушений)', async () => {
    const { container } = render(
      <div className="flex gap-2">
        <Button variant="primary">Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="danger">Danger</Button>
        <Button isLoading loadingText="Загрузка">Loading</Button>
      </div>
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
