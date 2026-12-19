import type { GeneratedThemeResult } from '../../ml';

export interface AIThemeAssistantProps {
  /** Начальный цвет бренда в формате HEX */
  defaultBrandHex?: string;
  /** Начальный режим базовой палитры */
  defaultBaseMode?: 'light' | 'dark' | 'high-contrast';
  /** Целевой стандарт доступности WCAG */
  defaultTargetLevel?: 'AA' | 'AAA';
  /** Автоматически применять сгенерированные токены к документу */
  autoApply?: boolean;
  /** Callback при успешной генерации и оценке темы */
  onThemeGenerated?: (result: GeneratedThemeResult) => void;
  /** Дополнительные CSS-классы */
  className?: string;
}
