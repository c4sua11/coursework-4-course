import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { axe } from 'jest-axe';
import '../../test/setup';
import { Alert } from './Alert';

describe('Компонент Alert', () => {
  it('корректно рендерит заголовок и содержимое уведомления', () => {
    render(
      <Alert title="Внимание">
        Проверьте введенные данные перед отправкой.
      </Alert>
    );

    expect(screen.getByText('Внимание')).toBeInTheDocument();
    expect(
      screen.getByText('Проверьте введенные данные перед отправкой.')
    ).toBeInTheDocument();
  });

  it('выставляет role="alert" и aria-live="assertive" для статусов error и warning', () => {
    const { rerender } = render(
      <Alert status="error" title="Ошибка">
        Сервер недоступен
      </Alert>
    );

    const errorAlert = screen.getByRole('alert');
    expect(errorAlert).toHaveAttribute('aria-live', 'assertive');

    rerender(
      <Alert status="warning" title="Предупреждение">
        Пароль истекает через 3 дня
      </Alert>
    );

    const warnAlert = screen.getByRole('alert');
    expect(warnAlert).toHaveAttribute('aria-live', 'assertive');
  });

  it('выставляет role="status" и aria-live="polite" для статусов info и success', () => {
    const { rerender } = render(
      <Alert status="info" title="Информация">
        Доступно обновление
      </Alert>
    );

    const infoAlert = screen.getByRole('status');
    expect(infoAlert).toHaveAttribute('aria-live', 'polite');

    rerender(
      <Alert status="success" title="Успех">
        Данные успешно сохранены
      </Alert>
    );

    const successAlert = screen.getByRole('status');
    expect(successAlert).toHaveAttribute('aria-live', 'polite');
  });

  it('вызывает onClose при клике по доступной кнопке закрытия', async () => {
    const handleClose = vi.fn();
    const user = userEvent.setup();

    render(
      <Alert title="Уведомление" onClose={handleClose} closeLabel="Закрыть оповещение">
        Текст сообщения
      </Alert>
    );

    const closeBtn = screen.getByRole('button', { name: 'Закрыть оповещение' });
    expect(closeBtn).toBeInTheDocument();

    await user.click(closeBtn);
    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it('поддерживает управление кнопкой закрытия с клавиатуры (Tab, Enter, Space)', async () => {
    const handleClose = vi.fn();
    const user = userEvent.setup();

    render(
      <Alert title="Клавиатурный алерт" onClose={handleClose}>
        Проверка фокуса
      </Alert>
    );

    const closeBtn = screen.getByRole('button', { name: 'Закрыть уведомление' });

    await user.tab();
    expect(closeBtn).toHaveFocus();

    await user.keyboard('{Enter}');
    expect(handleClose).toHaveBeenCalledTimes(1);

    await user.keyboard(' ');
    expect(handleClose).toHaveBeenCalledTimes(2);
  });

  it('проходит автоматический аудит доступности axe-core (0 нарушений)', async () => {
    const { container } = render(
      <div className="space-y-4">
        <Alert status="info" title="Инфо" onClose={() => {}}>
          Информационное сообщение
        </Alert>
        <Alert status="success" title="Успешно">
          Операция завершена
        </Alert>
        <Alert status="warning" title="Предупреждение">
          Осталось мало памяти
        </Alert>
        <Alert status="error" title="Ошибка" onClose={() => {}}>
          Сбой подключения
        </Alert>
      </div>
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
