import React, { useState, useRef } from 'react';
import { render, screen, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import './setup';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Checkbox } from '../components/Checkbox';
import { Switch } from '../components/Switch';
import { Alert } from '../components/Alert';
import { Modal } from '../components/Modal';
import { Select } from '../components/Select';
import { Tabs } from '../components/Tabs';

const ComplexKeyboardFlow: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [closedAlert, setClosedAlert] = useState(false);
  const [selectVal, setSelectVal] = useState('one');
  const triggerButtonRef = useRef<HTMLButtonElement>(null);

  return (
    <div className="p-6 space-y-4">
      {!closedAlert && (
        <Alert
          status="info"
          title="Системное сообщение"
          onClose={() => setClosedAlert(true)}
          closeLabel="Закрыть уведомление"
        >
          Уведомление с клавиатурно-доступным крестиком.
        </Alert>
      )}

      <div className="flex gap-3">
        <Input label="Первое поле" placeholder="Ввод 1" />
        <Input label="Второе поле" placeholder="Ввод 2" />
      </div>

      <div className="flex gap-4">
        <Checkbox label="Флажок выбора" />
        <Switch label="Тумблер настроек" />
      </div>

      <Select
        label="Выпадающий список"
        value={selectVal}
        onChange={setSelectVal}
        options={[
          { value: 'one', label: 'Опция 1' },
          { value: 'two', label: 'Опция 2' },
          { value: 'three', label: 'Опция 3' },
        ]}
      />

      <Tabs
        items={[
          { id: 'tab-a', label: 'Вкладка А', content: <p>Контент А</p> },
          { id: 'tab-b', label: 'Вкладка Б', content: <p>Контент Б</p> },
        ]}
      />

      <Button
        ref={triggerButtonRef}
        onClick={() => setIsModalOpen(true)}
      >
        Открыть диалог
      </Button>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Модальное окно"
        finalFocusRef={triggerButtonRef}
        footer={
          <Button onClick={() => setIsModalOpen(false)}>
            Закрыть окно
          </Button>
        }
      >
        <div className="space-y-3">
          <Input label="Поле внутри модалки" />
          <Button>Действие внутри</Button>
        </div>
      </Modal>
    </div>
  );
};

describe('Протокол тестирования навигации с клавиатуры (WCAG 2.1 Principle 2: Operable)', () => {
  it('проверяет строгую последовательность фокуса клавишей Tab и Shift+Tab (WCAG 2.4.3 Focus Order)', async () => {
    const user = userEvent.setup();
    render(<ComplexKeyboardFlow />);

    const closeAlertBtn = screen.getByRole('button', { name: 'Закрыть уведомление' });
    const input1 = screen.getByLabelText('Первое поле');
    const input2 = screen.getByLabelText('Второе поле');
    const checkbox = screen.getByRole('checkbox', { name: 'Флажок выбора' });
    const switchToggle = screen.getByRole('switch', { name: 'Тумблер настроек' });
    const combobox = screen.getByRole('combobox', { name: /Выпадающий список/i });
    const tabA = screen.getByRole('tab', { name: 'Вкладка А' });
    const tabpanel = screen.getByRole('tabpanel');
    const openModalBtn = screen.getByRole('button', { name: 'Открыть диалог' });

    // 1. Первый Tab -> кнопка закрытия алерта
    await user.tab();
    expect(closeAlertBtn).toHaveFocus();

    // 2. Tab -> Первое поле ввода
    await user.tab();
    expect(input1).toHaveFocus();

    // 3. Tab -> Второе поле ввода
    await user.tab();
    expect(input2).toHaveFocus();

    // 4. Tab -> Чекбокс
    await user.tab();
    expect(checkbox).toHaveFocus();

    // 5. Tab -> Переключатель Switch
    await user.tab();
    expect(switchToggle).toHaveFocus();

    // 6. Tab -> Combobox
    await user.tab();
    expect(combobox).toHaveFocus();

    // 7. Tab -> Активная вкладка Tab A (Roving Tabindex)
    await user.tab();
    expect(tabA).toHaveFocus();

    // 8. Tab -> Контентная панель tabpanel (имеет tabIndex=0 для доступности прокрутки содержимого)
    await user.tab();
    expect(tabpanel).toHaveFocus();

    // 9. Tab -> Кнопка открытия модального окна
    await user.tab();
    expect(openModalBtn).toHaveFocus();

    // 10. Обратная навигация: Shift+Tab возвращает фокус на предыдущие элементы
    await user.tab({ shift: true });
    expect(tabpanel).toHaveFocus();

    await user.tab({ shift: true });
    expect(tabA).toHaveFocus();
  });

  it('проверяет активацию элементов клавишами Space и Enter (WCAG 2.1.1 Keyboard)', async () => {
    const user = userEvent.setup();
    render(<ComplexKeyboardFlow />);

    const checkbox = screen.getByRole('checkbox', { name: 'Флажок выбора' });
    const switchToggle = screen.getByRole('switch', { name: 'Тумблер настроек' });

    // Переход к чекбоксу и переключение клавишей Space
    checkbox.focus();
    expect(checkbox).not.toBeChecked();
    await user.keyboard(' ');
    expect(checkbox).toBeChecked();
    await user.keyboard(' ');
    expect(checkbox).not.toBeChecked();

    // Переход к Switch и переключение клавишей Enter и Space
    switchToggle.focus();
    expect(switchToggle).toHaveAttribute('aria-checked', 'false');
    await user.keyboard('{Enter}');
    expect(switchToggle).toHaveAttribute('aria-checked', 'true');
    await user.keyboard(' ');
    expect(switchToggle).toHaveAttribute('aria-checked', 'false');
  });

  it('проверяет работу клавиши Escape для закрытия раскрытых элементов', async () => {
    const user = userEvent.setup();
    render(<ComplexKeyboardFlow />);

    const combobox = screen.getByRole('combobox', { name: /Выпадающий список/i });

    // Открываем Select стрелкой вниз
    combobox.focus();
    await user.keyboard('{ArrowDown}');
    expect(combobox).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('listbox')).toBeInTheDocument();

    // Закрываем клавишей Escape
    await user.keyboard('{Escape}');
    expect(combobox).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    expect(combobox).toHaveFocus();
  });

  it('проверяет Focus Trap и возврат фокуса в Modal при управлении только с клавиатуры', async () => {
    const user = userEvent.setup();
    render(<ComplexKeyboardFlow />);

    const openModalBtn = screen.getByRole('button', { name: 'Открыть диалог' });
    openModalBtn.focus();

    // Открываем модальное окно клавишей Enter
    await user.keyboard('{Enter}');

    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();

    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 50));
    });

    const closeDialogXBtn = screen.getByRole('button', { name: 'Закрыть диалоговое окно' });
    const modalInput = screen.getByLabelText('Поле внутри модалки');
    const innerActionBtn = screen.getByRole('button', { name: 'Действие внутри' });
    const closeDialogFooterBtn = screen.getByRole('button', { name: 'Закрыть окно' });

    // Проверяем цикличность внутри модалки
    expect(closeDialogXBtn).toHaveFocus();

    await user.tab();
    expect(modalInput).toHaveFocus();

    await user.tab();
    expect(innerActionBtn).toHaveFocus();

    await user.tab();
    expect(closeDialogFooterBtn).toHaveFocus();

    // С последней кнопки фокус возвращается на крестик в шапке
    await user.tab();
    expect(closeDialogXBtn).toHaveFocus();

    // Закрываем модальное окно клавишей Escape
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    // Проверяем гарантированное восстановление фокуса на кнопку вызова
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 50));
    });
    expect(openModalBtn).toHaveFocus();
  });
});
