import React, { forwardRef } from 'react';
import { AlertProps, AlertStatus } from './types';
import { cn } from '../../lib/utils';

// SVG иконки статусов с семантической подсветкой
const StatusIcon: React.FC<{ status: AlertStatus }> = ({ status }) => {
  const common = 'w-5 h-5 shrink-0';

  switch (status) {
    case 'success':
      return (
        <svg className={common} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      );
    case 'warning':
      return (
        <svg className={common} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
          />
        </svg>
      );
    case 'error':
      return (
        <svg className={common} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      );
    case 'info':
    default:
      return (
        <svg className={common} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      );
  }
};

const statusStyles: Record<AlertStatus, { container: string; iconColor: string }> = {
  info: {
    container: 'bg-primary/10 border-primary/30 text-foreground',
    iconColor: 'text-primary',
  },
  success: {
    container: 'bg-success/10 border-success/30 text-foreground',
    iconColor: 'text-success',
  },
  warning: {
    container: 'bg-warning/10 border-warning/30 text-foreground',
    iconColor: 'text-warning',
  },
  error: {
    container: 'bg-destructive/10 border-destructive/30 text-foreground',
    iconColor: 'text-destructive',
  },
};

export const Alert = forwardRef<HTMLDivElement, AlertProps>(
  (
    {
      status = 'info',
      title,
      children,
      icon,
      hideIcon = false,
      onClose,
      closeLabel = 'Закрыть уведомление',
      className,
      ...props
    },
    ref
  ) => {
    // В соответствии со стандартами WAI-ARIA:
    // Ошибки и критические предупреждения требуют role="alert" и прерывания скринридера aria-live="assertive"
    // Информационные и успешные статусы используют role="status" и вежливое оповещение aria-live="polite"
    const isUrgent = status === 'error' || status === 'warning';
    const role = isUrgent ? 'alert' : 'status';
    const ariaLive = isUrgent ? 'assertive' : 'polite';

    const currentStyle = statusStyles[status];

    return (
      <div
        ref={ref}
        role={role}
        aria-live={ariaLive}
        className={cn(
          'relative w-full rounded-[var(--radius)] border p-4 shadow-sm flex items-start gap-3 transition-colors',
          currentStyle.container,
          className
        )}
        {...props}
      >
        {/* Иконка статуса */}
        {!hideIcon && (
          <div className={cn('mt-0.5', currentStyle.iconColor)} aria-hidden="true">
            {icon || <StatusIcon status={status} />}
          </div>
        )}

        {/* Содержимое уведомления */}
        <div className="flex-1 min-w-0">
          {title && <div className="font-semibold text-sm leading-tight mb-1">{title}</div>}
          {children && <div className="text-sm opacity-90 leading-relaxed">{children}</div>}
        </div>

        {/* Доступная кнопка закрытия */}
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className={cn(
              'shrink-0 -mr-1 -mt-1 p-1 rounded-[calc(var(--radius)-4px)] text-foreground/60 hover:text-foreground',
              'hover:bg-black/5 dark:hover:bg-white/10 transition-colors',
              // Доступное кольцо фокуса по WCAG 2.4.7
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background'
            )}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>
    );
  }
);

Alert.displayName = 'Alert';
