import React, { useEffect, useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ModalProps, ModalSize } from './types';
import { useFocusTrap } from '../../lib/useFocusTrap';
import { cn } from '../../lib/utils';

const sizeMap: Record<ModalSize, string> = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-2xl',
  full: 'max-w-[calc(100vw-2rem)] min-h-[calc(100vh-2rem)]',
};

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  description,
  children,
  footer,
  size = 'md',
  closeOnOverlayClick = true,
  closeOnEsc = true,
  initialFocusRef,
  finalFocusRef,
  hideCloseButton = false,
  className,
}) => {
  const generatedId = useId();
  const titleId = title ? `modal-title-${generatedId}` : undefined;
  const descriptionId = description ? `modal-desc-${generatedId}` : undefined;

  const dialogRef = useRef<HTMLDivElement>(null);

  // Подключаем доступную циклическую ловушку фокуса
  useFocusTrap(dialogRef, { isOpen, initialFocusRef, finalFocusRef });

  // Блокировка прокрутки основного содержимого страницы
  useEffect(() => {
    if (!isOpen || typeof document === 'undefined') return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen]);

  // Обработка клавиши Escape для закрытия
  useEffect(() => {
    if (!isOpen || !closeOnEsc || typeof document === 'undefined') return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closeOnEsc, onClose]);

  if (!isOpen || typeof document === 'undefined') {
    return null;
  }

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      data-testid="modal-portal"
    >
      {/* Затемненный оверлей/бэкдроп */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-200 animate-in fade-in"
        aria-hidden="true"
        onClick={closeOnOverlayClick ? onClose : undefined}
      />

      {/* Контейнер модального диалога по стандарту WAI-ARIA Dialog */}
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        tabIndex={-1}
        className={cn(
          // Базовая геометрия и оформление
          'relative w-full rounded-[var(--radius)] bg-card text-card-foreground border border-border shadow-2xl',
          'p-6 z-10 transition-all duration-200 animate-in zoom-in-95',
          'focus:outline-none',
          sizeMap[size],
          className
        )}
      >
        {/* Кнопка закрытия в верхнем правом углу */}
        {!hideCloseButton && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть диалоговое окно"
            className={cn(
              'absolute right-4 top-4 p-1.5 rounded-[calc(var(--radius)-4px)] text-muted-foreground hover:text-foreground',
              'hover:bg-muted transition-colors',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2'
            )}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}

        {/* Шапка модального окна */}
        {(title || description) && (
          <header className="mb-4 pr-6">
            {title && (
              <h3 id={titleId} className="text-lg font-bold tracking-tight text-foreground">
                {title}
              </h3>
            )}
            {description && (
              <p id={descriptionId} className="text-sm text-muted-foreground mt-1 leading-relaxed">
                {description}
              </p>
            )}
          </header>
        )}

        {/* Основное тело */}
        <div className="text-sm text-foreground/90 leading-relaxed">{children}</div>

        {/* Подвал с кнопками действий */}
        {footer && <footer className="mt-6 flex items-center justify-end gap-3 pt-3 border-t">{footer}</footer>}
      </div>
    </div>,
    document.body
  );
};

Modal.displayName = 'Modal';
