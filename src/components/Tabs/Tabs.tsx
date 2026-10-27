import React, { useState, useRef, useId, useCallback } from 'react';
import { TabsProps, TabItem, TabsVariant, TabsOrientation } from './types';
import { cn } from '../../lib/utils';

const variantListStyles: Record<TabsVariant, string> = {
  line: 'border-b border-border gap-2',
  pills: 'bg-muted p-1 rounded-[var(--radius)] gap-1',
  enclosed: 'border-b border-border gap-1',
};

const getTabButtonStyles = (
  variant: TabsVariant,
  isActive: boolean,
  orientation: TabsOrientation
): string => {
  switch (variant) {
    case 'pills':
      return cn(
        'rounded-[calc(var(--radius)-2px)] px-3 py-1.5 text-sm font-medium transition-all',
        isActive
          ? 'bg-background text-foreground shadow-sm'
          : 'text-muted-foreground hover:text-foreground hover:bg-background/50'
      );

    case 'enclosed':
      return cn(
        'border border-transparent px-4 py-2 text-sm font-medium transition-all rounded-t-[var(--radius)]',
        isActive
          ? 'bg-background text-foreground border-border border-b-background -mb-px shadow-sm'
          : 'text-muted-foreground hover:text-foreground'
      );

    case 'line':
    default:
      return cn(
        'relative px-3 py-2 text-sm font-medium transition-all',
        orientation === 'horizontal' ? '-mb-px' : '-mr-px',
        isActive
          ? 'text-primary font-semibold'
          : 'text-muted-foreground hover:text-foreground hover:border-border',
        // Индикатор активной линии
        isActive && orientation === 'horizontal' && 'border-b-2 border-primary',
        isActive && orientation === 'vertical' && 'border-r-2 border-primary'
      );
  }
};

export const Tabs: React.FC<TabsProps> = ({
  items,
  activeTab: controlledActiveTab,
  defaultActiveTab,
  onChange,
  variant = 'line',
  orientation = 'horizontal',
  ariaLabel = 'Вкладки',
  className,
}) => {
  const generatedId = useId();
  const tabsPrefix = `tabs-${generatedId}`;

  // Определение первой доступной вкладки по умолчанию
  const firstEnabledTab = items.find((item) => !item.disabled)?.id;
  const initialTab = defaultActiveTab || firstEnabledTab || items[0]?.id;

  const [uncontrolledActiveTab, setUncontrolledActiveTab] = useState<string>(initialTab);
  const isControlled = controlledActiveTab !== undefined;
  const currentActiveTab = isControlled ? controlledActiveTab : uncontrolledActiveTab;

  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleSelectTab = useCallback(
    (tabId: string, item: TabItem) => {
      if (item.disabled) return;

      if (!isControlled) {
        setUncontrolledActiveTab(tabId);
      }
      onChange?.(tabId);
    },
    [isControlled, onChange]
  );

  // Навигация Roving Tabindex
  const handleKeyDown = (e: React.KeyboardEvent, currentIndex: number) => {
    const enabledIndices = items
      .map((item, index) => (!item.disabled ? index : -1))
      .filter((index) => index !== -1);

    if (enabledIndices.length === 0) return;

    let targetIndex = -1;

    const isHorizontal = orientation === 'horizontal';
    const nextKey = isHorizontal ? 'ArrowRight' : 'ArrowDown';
    const prevKey = isHorizontal ? 'ArrowLeft' : 'ArrowUp';

    if (e.key === nextKey) {
      e.preventDefault();
      const currentPos = enabledIndices.indexOf(currentIndex);
      const nextPos = (currentPos + 1) % enabledIndices.length;
      targetIndex = enabledIndices[nextPos];
    } else if (e.key === prevKey) {
      e.preventDefault();
      const currentPos = enabledIndices.indexOf(currentIndex);
      const prevPos = (currentPos - 1 + enabledIndices.length) % enabledIndices.length;
      targetIndex = enabledIndices[prevPos];
    } else if (e.key === 'Home') {
      e.preventDefault();
      targetIndex = enabledIndices[0];
    } else if (e.key === 'End') {
      e.preventDefault();
      targetIndex = enabledIndices[enabledIndices.length - 1];
    }

    if (targetIndex !== -1 && items[targetIndex]) {
      const targetItem = items[targetIndex];
      handleSelectTab(targetItem.id, targetItem);
      tabRefs.current[targetIndex]?.focus();
    }
  };

  const activeItem = items.find((item) => item.id === currentActiveTab) || items[0];

  return (
    <div
      className={cn(
        'w-full flex',
        orientation === 'vertical' ? 'flex-row gap-6' : 'flex-col gap-4',
        className
      )}
    >
      {/* Список вкладок (tablist) */}
      <div
        role="tablist"
        aria-orientation={orientation}
        aria-label={ariaLabel}
        className={cn(
          'flex select-none',
          orientation === 'vertical' ? 'flex-col items-stretch min-w-[180px]' : 'flex-row items-center',
          variantListStyles[variant]
        )}
      >
        {items.map((item, index) => {
          const isActive = item.id === currentActiveTab;
          const tabId = `${tabsPrefix}-tab-${item.id}`;
          const panelId = `${tabsPrefix}-panel-${item.id}`;

          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              type="button"
              id={tabId}
              role="tab"
              aria-selected={isActive}
              aria-controls={panelId}
              // Roving Tabindex: активная вкладка tabIndex=0, все остальные tabIndex=-1
              tabIndex={isActive ? 0 : -1}
              disabled={item.disabled}
              onClick={() => handleSelectTab(item.id, item)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={cn(
                'inline-flex items-center justify-center gap-2 select-none whitespace-nowrap',
                // Доступный фокус-ринг по WCAG 2.4.7
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
                item.disabled && 'opacity-40 cursor-not-allowed pointer-events-none',
                getTabButtonStyles(variant, isActive, orientation)
              )}
            >
              {item.icon && (
                <span className="w-4 h-4 shrink-0 flex items-center" aria-hidden="true">
                  {item.icon}
                </span>
              )}
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Панель содержимого активной вкладки (tabpanel) */}
      {activeItem && (
        <div
          id={`${tabsPrefix}-panel-${activeItem.id}`}
          role="tabpanel"
          aria-labelledby={`${tabsPrefix}-tab-${activeItem.id}`}
          tabIndex={0}
          className={cn(
            'flex-1 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-[var(--radius)]'
          )}
        >
          {activeItem.content}
        </div>
      )}
    </div>
  );
};

Tabs.displayName = 'Tabs';
