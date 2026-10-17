import React from 'react';

export type CheckboxSize = 'sm' | 'md' | 'lg';

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  /** Текстовая подпись чекбокса */
  label?: React.ReactNode;
  /** Дополнительное описание (связывается через aria-describedby) */
  description?: React.ReactNode;
  /** Промежуточное состояние (aria-checked="mixed") */
  isIndeterminate?: boolean;
  /** Сообщение об ошибке валидации */
  error?: string | boolean;
  /** Размер чекбокса */
  checkboxSize?: CheckboxSize;
}
