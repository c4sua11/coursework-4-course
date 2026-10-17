import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import { axe } from 'jest-axe';
import '../../test/setup';
import { Input } from './Input';

describe('Компонент Input', () => {
  it('корректно связывает label и input через семантический id/htmlFor', () => {
    render(<Input label="Имя пользователя" />);
    const input = screen.getByLabelText('Имя пользователя');

    expect(input).toBeInTheDocument();
    expect(input).toHaveAttribute('id');
  });

  it('позволяет пользователю вводить текст', async () => {
    const user = userEvent.setup();
    render(<Input label="Email" placeholder="user@example.com" />);

    const input = screen.getByLabelText('Email');
    await user.type(input, 'test@example.com');

    expect(input).toHaveValue('test@example.com');
  });

  it('связывает вспомогательный текст через aria-describedby', () => {
    render(
      <Input
        label="Пароль"
        helperText="Минимум 8 символов, включая цифры"
      />
    );

    const input = screen.getByLabelText('Пароль');
    const helper = screen.getByText('Минимум 8 символов, включая цифры');

    expect(input).toHaveAttribute('aria-describedby', helper.id);
  });

  it('корректно отображает ошибку валидации с role="alert" и aria-invalid', () => {
    render(
      <Input
        label="Телефон"
        error="Неверный формат номера"
      />
    );

    const input = screen.getByLabelText('Телефон');
    const alert = screen.getByRole('alert');

    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(alert).toHaveTextContent('Неверный формат номера');
    expect(input).toHaveAttribute('aria-errormessage', alert.id);
  });

  it('отображает маркер обязательного поля и aria-required', () => {
    render(<Input label="Обязательное поле" isRequired />);
    const input = screen.getByLabelText(/Обязательное поле/i);

    expect(input).toBeRequired();
    expect(input).toHaveAttribute('aria-required', 'true');
  });

  it('корректно блокирует ввод при disabled', async () => {
    const user = userEvent.setup();
    render(<Input label="Неактивное поле" disabled />);

    const input = screen.getByLabelText('Неактивное поле');
    expect(input).toBeDisabled();

    await user.type(input, 'abc');
    expect(input).toHaveValue('');
  });

  it('успешно проходит автоматический аудит доступности axe-core (0 нарушений)', async () => {
    const { container } = render(
      <div className="space-y-4 max-w-sm">
        <Input label="Логин" placeholder="Введите логин" isRequired />
        <Input
          label="Почта"
          helperText="Корпоративный адрес"
          placeholder="admin@corp.ru"
        />
        <Input
          label="Пароль"
          type="password"
          error="Слишком простой пароль"
        />
        <Input label="Заблокировано" disabled value="Только для чтения" />
      </div>
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
