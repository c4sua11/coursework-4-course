import React from 'react';

export type InputSize = 'sm' | 'md' | 'lg';

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Текстовая подпись поля (связывается через htmlFor -> id по стандарту WCAG) */
  label?: string;
  /** Вспомогательный поясняющий текст (связывается через aria-describedby) */
  helperText?: string;
  /** Сообщение об ошибке валидации (устанавливает aria-invalid="true" и role="alert") */
  error?: string | boolean;
  /** Элемент/иконка в левой части поля (например, лупа поиска) */
  leftElement?: React.ReactNode;
  /** Элемент/иконка в правой части поля (например, кнопка очистки или переключатель пароля) */
  rightElement?: React.ReactNode;
  /** Размер поля ввода */
  inputSize?: InputSize;
  /** Растянуть на всю ширину контейнера */
  fullWidth?: boolean;
  /** Флаг обязательного для заполнения поля */
  isRequired?: boolean;
}
