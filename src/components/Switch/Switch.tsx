import React, { forwardRef, useId, useState } from 'react';
import { SwitchProps, SwitchSize } from './types';
import { cn } from '../../lib/utils';

const sizeMap: Record<
  SwitchSize,
  { track: string; thumb: string; translate: string; text: string; desc: string }
> = {
  sm: {
    track: 'w-8 h-4.5',
    thumb: 'w-3.5 h-3.5',
    translate: 'translate-x-3.5',
    text: 'text-xs',
    desc: 'text-[11px]',
  },
  md: {
    track: 'w-11 h-6',
    thumb: 'w-5 h-5',
    translate: 'translate-x-5',
    text: 'text-sm',
    desc: 'text-xs',
  },
  lg: {
    track: 'w-14 h-7.5',
    thumb: 'w-6.5 h-6.5',
    translate: 'translate-x-6.5',
    text: 'text-base',
    desc: 'text-sm',
  },
};

export const Switch = forwardRef<HTMLButtonElement, SwitchProps>(
  (
    {
      id: externalId,
      label,
      description,
      checked: controlledChecked,
      defaultChecked = false,
      onCheckedChange,
      disabled = false,
      switchSize = 'md',
      className,
      name,
    },
    ref
  ) => {
    const generatedId = useId();
    const switchId = externalId || `switch-${generatedId}`;
    const descriptionId = description ? `desc-${switchId}` : undefined;

    // Поддержка как контролируемого (controlled), так и неконтролируемого (uncontrolled) режима
    const [uncontrolledChecked, setUncontrolledChecked] = useState(defaultChecked);
    const isControlled = controlledChecked !== undefined;
    const isChecked = isControlled ? controlledChecked : uncontrolledChecked;

    const handleToggle = () => {
      if (disabled) return;
      const nextChecked = !isChecked;
      if (!isControlled) {
        setUncontrolledChecked(nextChecked);
      }
      onCheckedChange?.(nextChecked);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        handleToggle();
      }
    };

    const styles = sizeMap[switchSize];

    return (
      <div className={cn('flex items-start gap-3', className)}>
        {/* Кнопка-тумблер по спецификации WAI-ARIA Switch */}
        <button
          ref={ref}
          type="button"
          id={switchId}
          role="switch"
          aria-checked={isChecked}
          aria-describedby={descriptionId}
          disabled={disabled}
          onClick={handleToggle}
          onKeyDown={handleKeyDown}
          className={cn(
            // Базовый трек
            'relative inline-flex shrink-0 cursor-pointer items-center rounded-full p-0.5',
            'transition-colors duration-200 ease-in-out border-2 border-transparent shadow-sm select-none',
            // Доступный фокус-ринг по WCAG 2.4.7
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
            // Цвета активного/неактивного трека
            isChecked ? 'bg-primary' : 'bg-input hover:bg-input/80',
            // Состояние disabled
            disabled && 'opacity-60 cursor-not-allowed shadow-none',
            styles.track
          )}
        >
          {/* Скрытый инпут для поддержки стандартных HTML форм */}
          {name && (
            <input
              type="checkbox"
              name={name}
              checked={isChecked}
              readOnly
              className="sr-only"
              tabIndex={-1}
            />
          )}

          {/* Бегунок тумблера */}
          <span
            className={cn(
              'pointer-events-none inline-block rounded-full bg-white shadow-md transition-transform duration-200 ease-in-out',
              isChecked ? styles.translate : 'translate-x-0',
              styles.thumb
            )}
            aria-hidden="true"
          />
        </button>

        {/* Текстовая подпись и описание */}
        {(label || description) && (
          <div className="flex flex-col">
            {label && (
              <label
                htmlFor={switchId}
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
                onClick={handleToggle}
                className={cn(
                  'text-muted-foreground mt-0.5 leading-normal cursor-pointer',
                  disabled && 'cursor-not-allowed',
                  styles.desc
                )}
              >
                {description}
              </p>
            )}
          </div>
        )}
      </div>
    );
  }
);

Switch.displayName = 'Switch';
