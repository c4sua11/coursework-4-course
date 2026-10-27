import React, { useState, useRef, useEffect, useId, useCallback } from 'react';
import { SelectProps, SelectOption } from './types';
import { cn } from '../../lib/utils';

export const Select: React.FC<SelectProps> = ({
  id: externalId,
  options,
  value: controlledValue,
  defaultValue,
  onChange,
  placeholder = 'Выберите вариант...',
  label,
  helperText,
  error,
  disabled = false,
  isRequired = false,
  name,
  className,
}) => {
  const generatedId = useId();
  const selectId = externalId || `select-${generatedId}`;
  const labelId = label ? `label-${selectId}` : undefined;
  const listboxId = `listbox-${selectId}`;
  const helperId = helperText ? `helper-${selectId}` : undefined;
  const errorId = error && typeof error === 'string' ? `err-${selectId}` : undefined;

  const describedBy = [helperId, errorId].filter(Boolean).join(' ') || undefined;

  // Состояние выбранного значения (поддержка controlled и uncontrolled)
  const [uncontrolledValue, setUncontrolledValue] = useState<string | undefined>(defaultValue);
  const isControlled = controlledValue !== undefined;
  const selectedValue = isControlled ? controlledValue : uncontrolledValue;

  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(-1);

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listboxRef = useRef<HTMLUListElement>(null);

  const selectedOption = options.find((opt) => opt.value === selectedValue);

  // Поиск следующего неотключенного индекса
  const getNextEnabledIndex = useCallback(
    (startIndex: number, direction: 'next' | 'prev'): number => {
      const count = options.length;
      if (count === 0) return -1;

      let idx = startIndex;
      for (let i = 0; i < count; i++) {
        idx = direction === 'next' ? (idx + 1) % count : (idx - 1 + count) % count;
        if (!options[idx].disabled) {
          return idx;
        }
      }
      return -1;
    },
    [options]
  );

  const handleSelect = (option: SelectOption) => {
    if (option.disabled || disabled) return;

    if (!isControlled) {
      setUncontrolledValue(option.value);
    }
    onChange?.(option.value);
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  // Закрытие при клике снаружи
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  // Прокрутка списка к подсвеченному элементу
  useEffect(() => {
    if (isOpen && highlightedIndex >= 0 && listboxRef.current) {
      const activeEl = listboxRef.current.children[highlightedIndex] as HTMLElement | undefined;
      if (activeEl && typeof activeEl.scrollIntoView === 'function') {
        activeEl.scrollIntoView({ block: 'nearest' });
      }
    }
  }, [highlightedIndex, isOpen]);

  // Обработка клавиатуры на кнопке-триггере и списке
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (disabled) return;

    if (!isOpen) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setIsOpen(true);
        const initialIndex = options.findIndex((opt) => opt.value === selectedValue);
        setHighlightedIndex(
          initialIndex >= 0 ? initialIndex : getNextEnabledIndex(-1, 'next')
        );
      }
      return;
    }

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setHighlightedIndex((prev) => getNextEnabledIndex(prev, 'next'));
        break;

      case 'ArrowUp':
        e.preventDefault();
        setHighlightedIndex((prev) => getNextEnabledIndex(prev, 'prev'));
        break;

      case 'Home':
        e.preventDefault();
        setHighlightedIndex(getNextEnabledIndex(-1, 'next'));
        break;

      case 'End':
        e.preventDefault();
        setHighlightedIndex(getNextEnabledIndex(options.length, 'prev'));
        break;

      case 'Enter':
      case ' ':
        e.preventDefault();
        if (highlightedIndex >= 0 && options[highlightedIndex]) {
          handleSelect(options[highlightedIndex]);
        }
        break;

      case 'Escape':
        e.preventDefault();
        setIsOpen(false);
        triggerRef.current?.focus();
        break;

      case 'Tab':
        setIsOpen(false);
        break;

      default:
        break;
    }
  };

  const hasError = Boolean(error);
  const activeDescendantId =
    isOpen && highlightedIndex >= 0 ? `${listboxId}-opt-${highlightedIndex}` : undefined;

  return (
    <div ref={containerRef} className={cn('relative flex flex-col gap-1.5 w-full', className)}>
      {/* Семантический лейбл */}
      {label && (
        <label
          id={labelId}
          htmlFor={selectId}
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

      {/* Кнопка-триггер по стандарту WAI-ARIA Combobox */}
      <button
        ref={triggerRef}
        type="button"
        id={selectId}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        aria-activedescendant={activeDescendantId}
        aria-labelledby={labelId ? `${labelId} ${selectId}` : undefined}
        aria-describedby={describedBy}
        aria-invalid={hasError ? 'true' : undefined}
        aria-required={isRequired ? 'true' : undefined}
        disabled={disabled}
        onClick={() => {
          if (!disabled) {
            setIsOpen((prev) => !prev);
            const initialIndex = options.findIndex((opt) => opt.value === selectedValue);
            setHighlightedIndex(
              initialIndex >= 0 ? initialIndex : getNextEnabledIndex(-1, 'next')
            );
          }
        }}
        onKeyDown={handleKeyDown}
        className={cn(
          'w-full h-10 px-3 rounded-[var(--radius)] text-sm flex items-center justify-between gap-2',
          'bg-background text-foreground border border-input shadow-sm transition-all duration-150 select-none text-left',
          // Доступный фокус-ринг по WCAG 2.4.7
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
          disabled && 'opacity-60 cursor-not-allowed bg-muted/40 shadow-none',
          hasError
            ? 'border-destructive text-destructive focus-visible:ring-destructive'
            : 'hover:border-foreground/40'
        )}
      >
        <span className={cn('truncate', !selectedOption && 'text-muted-foreground')}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>

        {/* Шеврон раскрытия */}
        <svg
          className={cn(
            'w-4 h-4 shrink-0 transition-transform duration-200 text-muted-foreground',
            isOpen && 'rotate-180'
          )}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Скрытый нативный select для стандартной отправки форм */}
      {name && (
        <select
          name={name}
          value={selectedValue || ''}
          tabIndex={-1}
          aria-hidden="true"
          className="sr-only"
          onChange={() => {}}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} disabled={opt.disabled}>
              {opt.label}
            </option>
          ))}
        </select>
      )}

      {/* Выпадающее меню списка по стандарту WAI-ARIA Listbox */}
      {isOpen && (
        <ul
          ref={listboxRef}
          id={listboxId}
          role="listbox"
          tabIndex={-1}
          aria-labelledby={labelId}
          className={cn(
            'absolute top-[calc(100%+4px)] left-0 z-50 w-full max-h-60 overflow-auto',
            'rounded-[var(--radius)] border border-border bg-popover text-popover-foreground shadow-lg p-1',
            'animate-in fade-in-0 zoom-in-95 focus:outline-none'
          )}
        >
          {options.map((option, index) => {
            const isSelected = option.value === selectedValue;
            const isHighlighted = index === highlightedIndex;

            return (
              <li
                key={option.value}
                id={`${listboxId}-opt-${index}`}
                role="option"
                aria-selected={isSelected}
                aria-disabled={option.disabled ? 'true' : undefined}
                onClick={() => handleSelect(option)}
                onMouseEnter={() => {
                  if (!option.disabled) {
                    setHighlightedIndex(index);
                  }
                }}
                className={cn(
                  'relative flex items-center justify-between px-3 py-2 text-sm rounded-[calc(var(--radius)-2px)] cursor-pointer select-none transition-colors',
                  isHighlighted && 'bg-accent text-accent-foreground',
                  isSelected && 'font-semibold text-primary',
                  option.disabled && 'opacity-40 cursor-not-allowed pointer-events-none'
                )}
              >
                <span className="truncate">{option.label}</span>

                {/* Галочка выбранного элемента */}
                {isSelected && (
                  <svg
                    className="w-4 h-4 shrink-0 text-primary stroke-current stroke-[2.5] fill-none ml-2"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </li>
            );
          })}
        </ul>
      )}

      {/* Ошибка валидации с role="alert" */}
      {hasError && typeof error === 'string' && (
        <p id={errorId} role="alert" className="text-xs font-medium text-destructive mt-0.5">
          {error}
        </p>
      )}

      {/* Вспомогательный текст */}
      {!hasError && helperText && (
        <p id={helperId} className="text-xs text-muted-foreground mt-0.5">
          {helperText}
        </p>
      )}
    </div>
  );
};

Select.displayName = 'Select';
