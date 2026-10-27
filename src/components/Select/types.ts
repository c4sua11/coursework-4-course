export interface SelectOption {
  /** Уникальное значение опции */
  value: string;
  /** Текстовое отображение опции */
  label: string;
  /** Заблокирована ли опция для выбора */
  disabled?: boolean;
}

export interface SelectProps {
  /** Идентификатор компонента */
  id?: string;
  /** Список доступных вариантов выбора */
  options: SelectOption[];
  /** Текущее выбранное значение (для контролируемого режима) */
  value?: string;
  /** Значение по умолчанию (для неконтролируемого режима) */
  defaultValue?: string;
  /** Callback при изменении выбранного значения */
  onChange?: (value: string) => void;
  /** Текст-плейсхолдер, когда ничего не выбрано */
  placeholder?: string;
  /** Текстовая подпись поля (label) */
  label?: string;
  /** Вспомогательный текст-подсказка */
  helperText?: string;
  /** Ошибка валидации */
  error?: string | boolean;
  /** Блокировка выпадающего списка */
  disabled?: boolean;
  /** Обязательное поле формы */
  isRequired?: boolean;
  /** Имя поля для интеграции с HTML-формами */
  name?: string;
  /** Дополнительные CSS классы */
  className?: string;
}
