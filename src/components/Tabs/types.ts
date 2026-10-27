import React from 'react';

export type TabsVariant = 'line' | 'pills' | 'enclosed';
export type TabsOrientation = 'horizontal' | 'vertical';

export interface TabItem {
  /** Уникальный идентификатор вкладки */
  id: string;
  /** Заголовок / ярлык вкладки */
  label: React.ReactNode;
  /** Содержимое панели вкладки */
  content: React.ReactNode;
  /** Иконка рядом с текстом вкладки */
  icon?: React.ReactNode;
  /** Заблокирована ли вкладка */
  disabled?: boolean;
}

export interface TabsProps {
  /** Список вкладок с их содержимым */
  items: TabItem[];
  /** Идентификатор активной вкладки (для контролируемого режима) */
  activeTab?: string;
  /** Идентификатор вкладки по умолчанию */
  defaultActiveTab?: string;
  /** Callback при смене вкладки */
  onChange?: (tabId: string) => void;
  /** Визуальный вариант оформления */
  variant?: TabsVariant;
  /** Ориентация вкладок: горизонтальная или вертикальная */
  orientation?: TabsOrientation;
  /** Подпись списка вкладок для скринридеров (aria-label для role="tablist") */
  ariaLabel?: string;
  /** Дополнительные CSS классы для корневого контейнера */
  className?: string;
}
