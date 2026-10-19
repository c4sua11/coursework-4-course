import React, { useState, useRef } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Modal } from './Modal';
import { Button } from '../Button';
import { Input } from '../Input';
import { Checkbox } from '../Checkbox';

const meta: Meta<typeof Modal> = {
  title: 'Компоненты/Modal (Dialog)',
  component: Modal,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Доступный модальный диалог по спецификации W3C WAI-ARIA (role="dialog", aria-modal="true"). Реализует циклическую ловушку фокуса (FocusTrap), закрытие по Esc и бэкдропу, возврат фокуса на элемент-триггер и блокировку прокрутки страницы.',
      },
    },
  },
};

export default meta;

export const Default: StoryObj = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <div>
        <Button onClick={() => setIsOpen(true)}>Открыть модальное окно</Button>

        <Modal
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title="Справка по доступности"
          description="Основные принципы работы с экранными дикторами и клавиатурой."
          footer={
            <>
              <Button variant="secondary" onClick={() => setIsOpen(false)}>
                Закрыть
              </Button>
              <Button onClick={() => setIsOpen(false)}>Понятно</Button>
            </>
          }
        >
          <div className="space-y-3">
            <p>
              Данное модальное окно удерживает фокус пользователя внутри своих границ. При нажатии
              клавиши <code>Tab</code> на последней кнопке фокус переходит на кнопку закрытия.
            </p>
            <p>
              Нажатие клавиши <code>Escape</code> мгновенно закрывает окно и возвращает фокус на
              исходную кнопку.
            </p>
          </div>
        </Modal>
      </div>
    );
  },
};

export const WithForm: StoryObj = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);
    const initialInputRef = useRef<HTMLInputElement>(null);

    return (
      <div>
        <Button onClick={() => setIsOpen(true)}>Редактировать профиль</Button>

        <Modal
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title="Редактирование профиля"
          description="Обновите контактную информацию вашей учетной записи."
          initialFocusRef={initialInputRef}
          footer={
            <>
              <Button variant="secondary" onClick={() => setIsOpen(false)}>
                Отмена
              </Button>
              <Button onClick={() => setIsOpen(false)}>Сохранить изменения</Button>
            </>
          }
        >
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <Input
              ref={initialInputRef}
              label="Полное имя"
              defaultValue="Иван Иванов"
              isRequired
            />
            <Input
              label="Рабочий email"
              type="email"
              defaultValue="ivan@example.com"
              helperText="На этот адрес будут приходить уведомления."
            />
            <Checkbox label="Уведомлять о входах с новых устройств" defaultChecked />
          </form>
        </Modal>
      </div>
    );
  },
};

export const ConfirmationDialog: StoryObj = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <div>
        <Button variant="danger" onClick={() => setIsOpen(true)}>
          Удалить аккаунт
        </Button>

        <Modal
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          title="Подтверждение удаления"
          size="sm"
          footer={
            <>
              <Button variant="secondary" onClick={() => setIsOpen(false)}>
                Отмена
              </Button>
              <Button variant="danger" onClick={() => setIsOpen(false)}>
                Да, удалить
              </Button>
            </>
          }
        >
          <p className="text-muted-foreground">
            Вы уверены? Все ваши сохраненные данные и настройки тем будут безвозвратно удалены.
          </p>
        </Modal>
      </div>
    );
  },
};
