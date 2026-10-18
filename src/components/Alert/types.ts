import React from 'react';

export type AlertStatus = 'info' | 'success' | 'warning' | 'error';

export interface AlertProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Статус уведомления, определяющий цветовую гамму, иконку и роль доступности */
  status?: AlertStatus;
  /** Заголовок уведомления */
  title?: React.ReactNode;
  /** Основное текстовое содержимое */
  children?: React.ReactNode;
  /** Пользовательская иконка (переопределяет стандартную) */
  icon?: React.ReactNode;
  /** Скрыть иконку */
  hideIcon?: boolean;
  /** Callback при закрытии уведомления (при передаче рендерится доступная кнопка закрытия) */
  onClose?: () => void;
  /** Подпись для кнопки закрытия (для скринридеров aria-label) */
  closeLabel?: string;
}
