import React, { forwardRef } from 'react';
import { ButtonProps, ButtonVariant, ButtonSize } from './types';
import { cn } from '../../lib/utils';

// SVG спиннер индикации загрузки
const Spinner: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={cn('animate-spin h-4 w-4 shrink-0', className)}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <circle
      className="opacity-25"
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="4"
    />
    <path
      className="opacity-75"
      fill="currentColor"
      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
    />
  </svg>
);

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-primary text-primary-foreground shadow-sm hover:opacity-90 active:scale-[0.98] border border-transparent',
  secondary:
    'bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80 active:scale-[0.98] border border-border',
  outline:
    'border-2 border-input bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground active:scale-[0.98]',
  ghost:
    'bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground border border-transparent',
  danger:
    'bg-destructive text-destructive-foreground shadow-sm hover:opacity-90 active:scale-[0.98] border border-transparent',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 text-xs gap-1.5 rounded-[calc(var(--radius)-2px)]',
  md: 'h-10 px-4 text-sm gap-2 rounded-[var(--radius)]',
  lg: 'h-12 px-6 text-base gap-2.5 rounded-[calc(var(--radius)+2px)]',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      className,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      loadingText,
      leftIcon,
      rightIcon,
      disabled = false,
      fullWidth = false,
      type = 'button',
      ...props
    },
    ref
  ) => {
    const isInteractiveDisabled = disabled || isLoading;

    return (
      <button
        ref={ref}
        type={type}
        disabled={isInteractiveDisabled}
        aria-busy={isLoading ? 'true' : undefined}
        aria-disabled={isInteractiveDisabled ? 'true' : undefined}
        className={cn(
          // Базовая геометрия и выравнивание
          'relative inline-flex items-center justify-center font-medium select-none',
          'transition-all duration-150 ease-in-out',
          // Доступность фокуса по стандарту WCAG 2.4.7 (видимое кольцо фокуса)
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
          // Стили неактивного состояния
          isInteractiveDisabled && 'opacity-60 cursor-not-allowed pointer-events-none shadow-none',
          // Стили вариантов и размеров
          variantStyles[variant],
          sizeStyles[size],
          fullWidth && 'w-full',
          className
        )}
        {...props}
      >
        {isLoading && <Spinner className="mr-2" />}

        {!isLoading && leftIcon && (
          <span className="shrink-0 flex items-center" aria-hidden="true">
            {leftIcon}
          </span>
        )}

        <span className="truncate">
          {isLoading && loadingText ? loadingText : children}
        </span>

        {!isLoading && rightIcon && (
          <span className="shrink-0 flex items-center" aria-hidden="true">
            {rightIcon}
          </span>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';
