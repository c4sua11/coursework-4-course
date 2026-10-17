import React from 'react';

export type SwitchSize = 'sm' | 'md' | 'lg';

export interface SwitchProps {
  /** Уникальный идентификатор */
  id?: string;
  /** Текстовая подпись переключателя */
  label?: React.ReactNode;
  /** Дополнительное описание (aria-describedby) */
  description?: React.ReactNode;
  /** Контролируемое состояние активности */
  checked?: boolean;
  /** Начальное состояние для неконтролируемого режима */
  defaultChecked?: boolean;
  /** Callback при изменении состояния */
  onCheckedChange?: (checked: boolean) => void;
  /** Блокировка переключателя */
  disabled?: boolean;
  /** Размер переключателя */
  switchSize?: SwitchSize;
  /** Дополнительные CSS классы */
  className?: string;
  /** Имя для HTML-форм */
  name?: string;
}
