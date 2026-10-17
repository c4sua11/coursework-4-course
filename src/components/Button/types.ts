import React from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Визуальный вариант кнопки */
  variant?: ButtonVariant;
  /** Размер кнопки */
  size?: ButtonSize;
  /** Состояние загрузки (блокирует клики и добавляет aria-busy="true") */
  isLoading?: boolean;
  /** Текст, отображаемый во время загрузки (для скринридеров и визуально) */
  loadingText?: string;
  /** Иконка слева от текста */
  leftIcon?: React.ReactNode;
  /** Иконка справа от текста */
  rightIcon?: React.ReactNode;
  /** Растянуть кнопку на всю ширину контейнера */
  fullWidth?: boolean;
}
