import { useState, useRef } from 'react';
import { render, screen, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { axe } from 'jest-axe';
import '../../test/setup';
import { Modal } from './Modal';
import { Button } from '../Button';

const ModalTestHarness = ({
  initialOpen = false,
  closeOnEsc = true,
  closeOnOverlayClick = true,
}) => {
  const [isOpen, setIsOpen] = useState(initialOpen);
  const triggerRef = useRef<HTMLButtonElement>(null);

  return (
    <div>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen(true)}
      >
        Открыть диалог
      </button>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Подтверждение действия"
        description="Вы уверены, что хотите продолжить?"
        closeOnEsc={closeOnEsc}
        closeOnOverlayClick={closeOnOverlayClick}
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsOpen(false)}>
              Отмена
            </Button>
            <Button variant="danger" onClick={() => setIsOpen(false)}>
              Удалить
            </Button>
          </>
        }
      >
        <p>Это действие невозможно отменить.</p>
      </Modal>
    </div>
  );
};

describe('Компонент Modal (Dialog)', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  it('не рендерится в DOM, когда isOpen=false', () => {
    render(<ModalTestHarness initialOpen={false} />);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('корректно рендерится с атрибутами WAI-ARIA role="dialog", aria-modal, aria-labelledby', () => {
    render(<ModalTestHarness initialOpen={true} />);

    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(dialog).toHaveAttribute('aria-labelledby');
    expect(dialog).toHaveAttribute('aria-describedby');

    expect(screen.getByText('Подтверждение действия')).toBeInTheDocument();
    expect(screen.getByText('Вы уверены, что хотите продолжить?')).toBeInTheDocument();
  });

  it('закрывается при нажатии клавиши Escape', async () => {
    const user = userEvent.setup();
    render(<ModalTestHarness initialOpen={true} closeOnEsc={true} />);

    expect(screen.getByRole('dialog')).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('закрывается при клике на оверлей/бэкдроп', async () => {
    const user = userEvent.setup();
    render(<ModalTestHarness initialOpen={true} closeOnOverlayClick={true} />);

    const overlay = document.querySelector('.bg-black\\/60');
    expect(overlay).toBeInTheDocument();

    if (overlay) {
      await user.click(overlay);
    }

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('удерживает фокус внутри диалога (циклическая ловушка фокуса FocusTrap)', async () => {
    const user = userEvent.setup();
    render(<ModalTestHarness initialOpen={true} />);

    const closeBtn = screen.getByRole('button', { name: 'Закрыть диалоговое окно' });
    const cancelBtn = screen.getByRole('button', { name: 'Отмена' });
    const deleteBtn = screen.getByRole('button', { name: 'Удалить' });

    // Ждем инициализации фокуса
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 50));
    });

    // Первый интерактивный элемент получает фокус
    expect(closeBtn).toHaveFocus();

    // Tab -> кнопка "Отмена"
    await user.tab();
    expect(cancelBtn).toHaveFocus();

    // Tab -> кнопка "Удалить" (последний элемент)
    await user.tab();
    expect(deleteBtn).toHaveFocus();

    // Tab на последнем элементе переносит фокус обратно на первый элемент
    await user.tab();
    expect(closeBtn).toHaveFocus();

    // Shift + Tab на первом элементе переносит фокус на последний элемент
    await user.tab({ shift: true });
    expect(deleteBtn).toHaveFocus();
  });

  it('проходит автоматический аудит доступности axe-core (0 нарушений)', async () => {
    const { baseElement } = render(<ModalTestHarness initialOpen={true} />);

    // Ждем полной инициализации
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 50));
    });

    const results = await axe(baseElement);
    expect(results).toHaveNoViolations();
  });
});
