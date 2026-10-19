import React from 'react';

export type ModalSize = 'sm' | 'md' | 'lg' | 'xl' | 'full';

export interface ModalProps {
  /** Флаг видимости модального окна */
  isOpen: boolean;
  /** Функция обратного вызова при закрытии */
  onClose: () => void;
  /** Заголовок диалога (связывается через aria-labelledby) */
  title?: React.ReactNode;
  /** Описание/подзаголовок (связывается через aria-describedby) */
  description?: React.ReactNode;
  /** Содержимое модального окна */
  children: React.ReactNode;
  /** Нижняя панель с кнопками действий (footer) */
  footer?: React.ReactNode;
  /** Ширина модального окна */
  size?: ModalSize;
  /** Закрывать ли диалог при клике на затемненный бэкдроп (по умолчанию true) */
  closeOnOverlayClick?: boolean;
  /** Закрывать ли диалог при нажатии клавиши Escape (по умолчанию true) */
  closeOnEsc?: boolean;
  /** Ссылка на элемент, который должен получить фокус первым при открытии */
  initialFocusRef?: React.RefObject<HTMLElement | null>;
  /** Ссылка на элемент, куда вернуть фокус после закрытия (по умолчанию кнопка-триггер) */
  finalFocusRef?: React.RefObject<HTMLElement | null>;
  /** Скрыть кнопку-крестик закрытия в шапке */
  hideCloseButton?: boolean;
  /** Дополнительные CSS классы для контейнера диалога */
  className?: string;
}
