import { forwardRef, useId, useEffect, useRef, useState } from 'react';
import { CheckboxProps, CheckboxSize } from './types';
import { cn } from '../../lib/utils';

const sizeMap: Record<
  CheckboxSize,
  { box: string; icon: string; text: string; desc: string }
> = {
  sm: {
    box: 'w-4 h-4 rounded-[calc(var(--radius)-4px)]',
    icon: 'w-3 h-3',
    text: 'text-xs',
    desc: 'text-[11px]',
  },
  md: {
    box: 'w-5 h-5 rounded-[calc(var(--radius)-2px)]',
    icon: 'w-3.5 h-3.5',
    text: 'text-sm',
    desc: 'text-xs',
  },
  lg: {
    box: 'w-6 h-6 rounded-[var(--radius)]',
    icon: 'w-4 h-4',
    text: 'text-base',
    desc: 'text-sm',
  },
};

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      id: externalId,
      label,
      description,
      isIndeterminate = false,
      error,
      checkboxSize = 'md',
      disabled = false,
      className,
      checked,
      defaultChecked,
      onChange,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const inputId = externalId || `checkbox-${generatedId}`;
    const descriptionId = description ? `desc-${inputId}` : undefined;
    const errorId = error && typeof error === 'string' ? `err-${inputId}` : undefined;

    const describedBy = [descriptionId, errorId].filter(Boolean).join(' ') || undefined;

    const [uncontrolledChecked, setUncontrolledChecked] = useState(Boolean(defaultChecked));
    const isControlled = checked !== undefined;
    const isChecked = isControlled ? checked : uncontrolledChecked;

    const internalRef = useRef<HTMLInputElement | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (!isControlled) {
        setUncontrolledChecked(e.target.checked);
      }
      onChange?.(e);
    };

    // Синхронизация indeterminate состояния в DOM-узле чекбокса
    useEffect(() => {
      const element = (ref && 'current' in ref ? ref.current : internalRef.current) as HTMLInputElement | null;
      if (element) {
        element.indeterminate = isIndeterminate;
      }
    }, [isIndeterminate, ref]);

    const styles = sizeMap[checkboxSize];
    const hasError = Boolean(error);

    return (
      <div className={cn('flex items-start gap-2.5', className)}>
        <div className="relative flex items-center justify-center shrink-0 pt-0.5">
          <div className={cn('relative inline-flex items-center justify-center', styles.box)}>
            {/* Прозрачный нативный инпут поверх квадратика: клик работает и по квадрату, и по label */}
            <input
              ref={(node) => {
                internalRef.current = node;
                if (typeof ref === 'function') {
                  ref(node);
                } else if (ref) {
                  (ref as React.MutableRefObject<HTMLInputElement | null>).current = node;
                }
              }}
              type="checkbox"
              id={inputId}
              disabled={disabled}
              checked={isChecked}
              aria-checked={isIndeterminate ? 'mixed' : undefined}
              aria-invalid={hasError ? 'true' : undefined}
              aria-describedby={describedBy}
              onChange={handleChange}
              className="peer absolute inset-0 z-10 m-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
              {...props}
            />

            {/* Кастомный визуальный чекбокс */}
            <div
              className={cn(
                'pointer-events-none border-2 border-input bg-background flex items-center justify-center transition-all duration-150 select-none shadow-sm',
                // Доступный фокус-ринг по WCAG 2.4.7
                'peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background',
                // Состояние checked или indeterminate
                (isChecked || isIndeterminate) && 'bg-primary border-primary text-primary-foreground',
                // Состояние ошибки
                hasError && 'border-destructive focus-visible:ring-destructive',
                // Состояние disabled
                disabled && 'opacity-60 cursor-not-allowed bg-muted/40 shadow-none border-border',
                styles.box
              )}
              aria-hidden="true"
            >
              {/* Иконка галочки */}
              {isChecked && !isIndeterminate && (
                <svg
                  className={cn('stroke-current stroke-[3] fill-none', styles.icon)}
                  viewBox="0 0 24 24"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              )}

              {/* Иконка черточки для промежуточного состояния (indeterminate) */}
              {isIndeterminate && (
                <svg
                  className={cn('stroke-current stroke-[3] fill-none', styles.icon)}
                  viewBox="0 0 24 24"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              )}
            </div>
          </div>
        </div>

        {/* Текстовый лейбл и описание */}
        {(label || description) && (
          <div className="flex flex-col">
            {label && (
              <label
                htmlFor={inputId}
                className={cn(
                  'font-medium text-foreground select-none cursor-pointer leading-tight',
                  disabled && 'opacity-60 cursor-not-allowed',
                  styles.text
                )}
              >
                {label}
              </label>
            )}

            {description && (
              <p
                id={descriptionId}
                className={cn('text-muted-foreground mt-0.5 leading-normal', styles.desc)}
              >
                {description}
              </p>
            )}

            {hasError && typeof error === 'string' && (
              <p id={errorId} role="alert" className="text-xs font-medium text-destructive mt-1">
                {error}
              </p>
            )}
          </div>
        )}
      </div>
    );
  }
);

Checkbox.displayName = 'Checkbox';
