import { forwardRef, useId } from 'react';
import { InputProps, InputSize } from './types';
import { cn } from '../../lib/utils';

const sizeStyles: Record<InputSize, string> = {
  sm: 'h-8 px-2.5 text-xs rounded-[calc(var(--radius)-2px)]',
  md: 'h-10 px-3 text-sm rounded-[var(--radius)]',
  lg: 'h-12 px-4 text-base rounded-[calc(var(--radius)+2px)]',
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      id: externalId,
      label,
      helperText,
      error,
      leftElement,
      rightElement,
      inputSize = 'md',
      fullWidth = false,
      isRequired = false,
      disabled = false,
      className,
      ...props
    },
    ref
  ) => {
    // Автоматическая генерация надежных уникальных ID для связки label и подсказок
    const generatedId = useId();
    const inputId = externalId || `input-${generatedId}`;
    const helperId = helperText ? `helper-${inputId}` : undefined;
    const errorId = error && typeof error === 'string' ? `error-${inputId}` : undefined;

    // Сбор идентификаторов для aria-describedby
    const describedBy = [helperId, errorId].filter(Boolean).join(' ') || undefined;

    const hasError = Boolean(error);
    const errorMessage = typeof error === 'string' ? error : undefined;

    return (
      <div className={cn('flex flex-col gap-1.5', fullWidth ? 'w-full' : 'w-auto')}>
        {/* Доступный семантический лейбл */}
        {label && (
          <label
            htmlFor={inputId}
            className={cn(
              'text-sm font-medium text-foreground select-none flex items-center',
              disabled && 'opacity-60 cursor-not-allowed'
            )}
          >
            {label}
            {isRequired && (
              <span className="text-destructive ml-1" aria-hidden="true">
                *
              </span>
            )}
          </label>
        )}

        <div className="relative flex items-center w-full">
          {/* Левый интерактивный элемент / иконка */}
          {leftElement && (
            <div
              className="absolute left-3 flex items-center pointer-events-none text-muted-foreground"
              aria-hidden="true"
            >
              {leftElement}
            </div>
          )}

          {/* Поле ввода */}
          <input
            ref={ref}
            id={inputId}
            disabled={disabled}
            required={isRequired}
            aria-required={isRequired ? 'true' : undefined}
            aria-invalid={hasError ? 'true' : undefined}
            aria-describedby={describedBy}
            aria-errormessage={errorId}
            className={cn(
              // Базовые стили
              'w-full bg-background text-foreground border border-input shadow-sm transition-all duration-150',
              'placeholder:text-muted-foreground',
              // Доступное кольцо фокуса по стандарту WCAG 2.4.7
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
              // Состояние неактивности
              disabled && 'opacity-60 cursor-not-allowed bg-muted/40 shadow-none',
              // Состояние ошибки
              hasError
                ? 'border-destructive text-destructive focus-visible:ring-destructive'
                : 'hover:border-foreground/40',
              // Отступы под иконки
              leftElement && 'pl-9',
              rightElement && 'pr-9',
              sizeStyles[inputSize],
              className
            )}
            {...props}
          />

          {/* Правый интерактивный элемент / иконка */}
          {rightElement && (
            <div className="absolute right-3 flex items-center text-muted-foreground">
              {rightElement}
            </div>
          )}
        </div>

        {/* Текст ошибки с role="alert" для моментального оповещения скринридеров */}
        {hasError && errorMessage && (
          <p
            id={errorId}
            role="alert"
            className="text-xs font-medium text-destructive mt-0.5 flex items-center gap-1"
          >
            <span aria-hidden="true">⚠️</span>
            {errorMessage}
          </p>
        )}

        {/* Вспомогательный текст-подсказка */}
        {!hasError && helperText && (
          <p id={helperId} className="text-xs text-muted-foreground mt-0.5">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
