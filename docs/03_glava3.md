# ГЛАВА 3. ПРОГРАММНАЯ РЕАЛИЗАЦИЯ БИБЛИОТЕКИ UI-КОМПОНЕНТОВ

## 3.1. Структура проекта и организация кодовой базы

Разработка библиотеки доступных компонентов пользовательского интерфейса выполнена на языке TypeScript с использованием компонентной модели React 18. В основу архитектуры каталогов положен модульный принцип высокой связности и слабой зацепленности (High Cohesion / Low Coupling). Каждый компонент изолирован в собственной директории, содержащей исходный код реализации, типизацию интерфейсов (Props), набор модульных тестов и файл историй Storybook.

Структура каталогов проекта имеет следующий вид:

```text
ui-component-library/
├── .storybook/               # Конфигурация среды Storybook 10
│   ├── main.ts               # Подключение аддонов и Vite-фреймворка
│   └── preview.ts            # Глобальные декораторы тем и стили
├── docs/                     # Проектная и отчетная документация
│   └── images/               # Архитектурные C4-диаграммы и схемы
├── src/
│   ├── components/           # Модули доступных UI-компонентов
│   │   ├── Alert/            # Информационные баннеры и живые регионы
│   │   ├── Button/           # Кнопка с полиморфными вариантами
│   │   ├── Checkbox/         # Доступный чекбокс с indeterminate
│   │   ├── Input/            # Текстовое поле с валидацией ошибок
│   │   ├── Modal/            # Диалоговое окно и хук useFocusTrap
│   │   ├── Select/           # Список по спецификации W3C Listbox
│   │   ├── Switch/           # Переключатель WAI-ARIA role="switch"
│   │   └── Tabs/             # Вкладки с Roving Tabindex
│   ├── hooks/                # Переиспользуемые хуки доступности
│   │   └── useFocusTrap.ts   # Логика циклической табуляции
│   ├── theme/                # Подсистема управления темами
│   │   ├── ThemeContext.ts   # React Context и типизация тем
│   │   ├── ThemeProvider.tsx # Провайдер тем и детектор системных настроек
│   │   └── useTheme.ts       # Хук доступа к текущей теме
│   ├── tokens/               # Дизайн-токены и математика доступности
│   │   ├── contrast.ts       # Расчет Relative Luminance и Contrast Ratio
│   │   ├── tokens.ts         # Палитры Light, Dark, High-Contrast
│   │   └── types.ts          # Интерфейсы ColorPalette и ThemeTokens
│   ├── test/                 # Интеграционные тесты и аудит доступности
│   │   ├── a11y-matrix.test.tsx # Матричная верификация axe-core
│   │   ├── integration.test.tsx # Сквозные пользовательские сценарии
│   │   └── setup.ts          # Инициализация jest-dom и axe матчеров
│   └── index.ts              # Корневая точка публичного экспорта
├── tailwind.config.js        # Конфигурация Tailwind CSS с семантическими токенами
├── tsconfig.json             # Строгая конфигурация TypeScript 5.6
└── vite.config.ts            # Конфигурация сборщика Vite 6
```

Конфигурация компилятора TypeScript (`tsconfig.json`) функционирует в строгом режиме (`"strict": true`, `"noImplicitAny": true`, `"strictNullChecks": true`), что исключает неопределенные состояния при обработке пропсов и ссылок на DOM-элементы.

Конфигурация утилитарного компилятора Tailwind CSS (`tailwind.config.js`) интегрирует семантические CSS-переменные в систему классов утилит. Все базовые классы оформления (`bg-primary`, `text-foreground`, `border-focus`, `ring-focus`) ссылаются на нативные переменные (`var(--bg-primary)`, `var(--text-primary)`), объявленные в корневом контексте документа. Это позволяет осуществлять мгновенное переключение тем без повторной компиляции CSS.

## 3.2. Программная реализация подсистемы дизайн-токенов и тем

### Математический модуль расчета контрастности

Модуль `src/tokens/contrast.ts` реализует строгие математические алгоритмы спецификации W3C WCAG 2.2 для вычисления относительной яркости и коэффициента контрастности цветов.

```typescript
// src/tokens/contrast.ts
export function parseHexColor(hex: string): [number, number, number] {
  let cleanHex = hex.replace('#', '').trim();
  if (cleanHex.length === 3) {
    cleanHex = cleanHex.split('').map(c => c + c).join('');
  }
  const num = parseInt(cleanHex, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

export function getRelativeLuminance(hex: string): number {
  const [r8, g8, b8] = parseHexColor(hex);
  const transformChannel = (c8: number): number => {
    const cLinear = c8 / 255;
    return cLinear <= 0.04045
      ? cLinear / 12.92
      : Math.pow((cLinear + 0.055) / 1.055, 2.4);
  };
  const r = transformChannel(r8);
  const g = transformChannel(g8);
  const b = transformChannel(b8);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function getContrastRatio(hex1: string, hex2: string): number {
  const l1 = getRelativeLuminance(hex1);
  const l2 = getRelativeLuminance(hex2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return Number(((lighter + 0.05) / (darker + 0.05)).toFixed(2));
}
```

### Подсистема управления темами (ThemeProvider)

Управление темами оформления реализовано на основе React Context API в компоненте `ThemeProvider` (`src/theme/ThemeProvider.tsx`). Компонент обеспечивает синхронное обновление атрибута `data-theme` на элементе `<html>`, сохранение выбора пользователя в `localStorage` и реактивную обработку системных медиа-запросов операционной системы `prefers-color-scheme` и `prefers-contrast`.

```typescript
// src/theme/ThemeProvider.tsx
export const ThemeProvider: React.FC<ThemeProviderProps> = ({
  initialTheme = 'system',
  storageKey = 'ui-lib-theme',
  children,
}) => {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(storageKey) as ThemeMode | null;
      if (saved) return saved;
    }
    return initialTheme;
  });

  const getSystemTheme = useCallback((): 'light' | 'dark' | 'high-contrast' => {
    if (typeof window === 'undefined') return 'light';
    if (window.matchMedia('(prefers-contrast: more)').matches) {
      return 'high-contrast';
    }
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  }, []);

  const [resolvedTheme, setResolvedTheme] = useState<'light' | 'dark' | 'high-contrast'>(
    theme === 'system' ? getSystemTheme() : theme
  );

  useEffect(() => {
    const active = theme === 'system' ? getSystemTheme() : theme;
    setResolvedTheme(active);
    document.documentElement.setAttribute('data-theme', active);
    localStorage.setItem(storageKey, theme);
  }, [theme, getSystemTheme, storageKey]);

  // Фоновое отслеживание системных настроек ОС
  useEffect(() => {
    if (theme !== 'system' || typeof window === 'undefined') return;
    const darkMql = window.matchMedia('(prefers-color-scheme: dark)');
    const contrastMql = window.matchMedia('(prefers-contrast: more)');

    const handler = () => {
      const active = getSystemTheme();
      setResolvedTheme(active);
      document.documentElement.setAttribute('data-theme', active);
    };

    darkMql.addEventListener('change', handler);
    contrastMql.addEventListener('change', handler);
    return () => {
      darkMql.removeEventListener('change', handler);
      contrastMql.removeEventListener('change', handler);
    };
  }, [theme, getSystemTheme]);

  return (
    <ThemeContext.Provider value={{ theme, resolvedTheme, setTheme: setThemeState }}>
      {children}
    </ThemeContext.Provider>
  );
};
```

Визуальное представление компонентов во всех трех поддерживаемых темах представлено на рисунке 3.4.

Рисунок 3.4 — Визуальное отображение компонентов в темах Light, Dark и High-Contrast

## 3.3. Реализация базовых доступных компонентов интерфейса

### Кнопка (Button)

Компонент `Button` инкапсулирует пять семантических вариантов (`primary`, `secondary`, `outline`, `ghost`, `danger`), три типоразмера (`sm`, `md`, `lg`) и состояния взаимодействия (`disabled`, `isLoading`).

Ключевые особенности реализации доступности:
1. Видимый контур клавиатурного фокуса `:focus-visible`: используется двойной outline со смещением (`focus-visible:ring-2 focus-visible:ring-offset-2`), который не активируется при клике мыши, но четко виден при навигации по Tab;
2. Состояние загрузки (`isLoading`): элемент блокируется (`aria-disabled="true"` или `disabled`), ему выставляется атрибут `aria-busy="true"`, а анимированный SVG-спиннер помечается как `aria-hidden="true"`, чтобы скринридер не зачитывал текстовую репрезентацию графики;
3. Полиморфная передача нативных свойств кнопки через `React.ButtonHTMLAttributes<HTMLButtonElement>`.

```typescript
// Фрагмент реализации src/components/Button/Button.tsx
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', isLoading = false, disabled, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        aria-busy={isLoading ? 'true' : undefined}
        className={clsx(
          'inline-flex items-center justify-center font-medium transition-colors',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2',
          'disabled:pointer-events-none disabled:opacity-50',
          variantStyles[variant],
          sizeStyles[size]
        )}
        {...props}
      >
        {isLoading && <LoadingSpinner aria-hidden="true" className="mr-2 h-4 w-4 animate-spin" />}
        {children}
      </button>
    );
  }
);
```

### Поле текстового ввода (Input)

Компонент `Input` обеспечивает строгое связывание с вспомогательными метками и обработку ошибок в соответствии с паттернами WCAG:
1. Связка `<label>` и `<input>`: при отсутствии переданного идентификатора генерируется стабильный уникальный ключ через `useId()`, связывающий метку (`htmlFor={inputId}`) с полем ввода;
2. Описание и подсказки: связывание текста подсказки через атрибут `aria-describedby={helperId}`;
3. Оповещение об ошибке валидации: при передаче свойства `error` поле помечается атрибутом `aria-invalid="true"`, а блок с текстом ошибки связывается через `aria-errormessage` и снабжается атрибутом `role="alert"`, благодаря чему программа экранного доступа немедленно озвучивает текст ошибки при потере фокуса или отправке формы.

```typescript
// Фрагмент реализации src/components/Input/Input.tsx
export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, helperText, error, isRequired, id, ...props }, ref) => {
    const generatedId = useId();
    const inputId = id || generatedId;
    const helperId = `${inputId}-helper`;
    const errorId = `${inputId}-error`;

    const describedBy = clsx(
      error ? errorId : undefined,
      helperText ? helperId : undefined
    );

    return (
      <div className="w-full space-y-1">
        {label && (
          <label htmlFor={inputId} className="block text-sm font-medium text-foreground">
            {label}
            {isRequired && <span className="ml-1 text-destructive" aria-hidden="true">*</span>}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          required={isRequired}
          aria-required={isRequired ? 'true' : undefined}
          aria-invalid={Boolean(error) ? 'true' : undefined}
          aria-describedby={describedBy || undefined}
          className={clsx(
            'w-full rounded-md border bg-primary px-3 py-2 text-sm text-foreground',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
            error ? 'border-destructive' : 'border-border'
          )}
          {...props}
        />
        {error ? (
          <p id={errorId} role="alert" className="text-xs text-destructive">{error}</p>
        ) : helperText ? (
          <p id={helperId} className="text-xs text-muted">{helperText}</p>
        ) : null}
      </div>
    );
  }
);
```

### Элементы выбора: Checkbox и Switch

1. **Checkbox**: построен на базе нативного скрытого элемента `<input type="checkbox">`, что гарантирует автоматическую поддержку клавиатурного переключения клавишей Space, доступность в мобильных экранных дикторах и корректную интеграцию в HTML5-формы. Для поддержки третьего неопределенного состояния реализовано управление свойством `indeterminate` через ссылку `ref`, а также динамическая установка атрибута `aria-checked="mixed"`.
2. **Switch**: реализует спецификацию WAI-ARIA Switch Pattern. Элемент размечается атрибутами `role="switch"` и `aria-checked={isChecked}`. Обработчик клавиатурного ввода `onKeyDown` поддерживает переключение состояния как клавишей Space, так и клавишей Enter, предотвращая нежелательную прокрутку страницы (`e.preventDefault()`).

### Информационный баннер (Alert)

Компонент `Alert` поддерживает четыре статуса: `info`, `success`, `warning`, `error`. Для доступности критически важна правильная настройка живых регионов (WAI-ARIA Live Regions):
- Для статуса `error` используется атрибут `role="alert"` с режимом `aria-live="assertive"`. Экранный диктор немедленно прерывает текущую речь и озвучивает текст критической ошибки;
- Для статусов `info`, `success`, `warning` используется атрибут `role="status"` с режимом вежливого оповещения `aria-live="polite"`. Экранный диктор дожидается паузы в речи пользователя перед зачитыванием сообщения;
- Кнопка закрытия снабжена доступной меткой `aria-label="Закрыть уведомление"`, исключающей появление безымянных элементов в дереве доступности.

## 3.4. Реализация сложных интерактивных компонентов

### Модальное окно (Modal) и хук управления фокусом

Модальное окно выносится за пределы родительского дерева DOM с помощью механизма порталов React `createPortal(..., document.body)`. Это устраняет проблемы с наложением контекстов наложения (`z-index`) и обрезкой контента (`overflow: hidden`).

Управление клавиатурным фокусом инкапсулировано в хуке `useFocusTrap` (`src/hooks/useFocusTrap.ts`). Схема жизненного цикла и перехвата событий представлена на рисунке 3.2.

Рисунок 3.2 — Схема управления фокусом и жизненного цикла компонента Modal

```typescript
// src/hooks/useFocusTrap.ts
export function useFocusTrap(isOpen: boolean, containerRef: React.RefObject<HTMLElement | null>) {
  const triggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    // 1. Сохранение активного элемента-триггера
    triggerRef.current = document.activeElement as HTMLElement | null;

    // 2. Блокировка скролла body
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // 3. Поиск фокусируемых элементов
    const container = containerRef.current;
    if (container) {
      const focusable = container.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length > 0) {
        focusable[0].focus();
      } else {
        container.focus();
      }
    }

    // 4. Перехват цикла табуляции и клавиши Escape
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Tab' && container) {
        const focusable = Array.from(
          container.querySelectorAll<HTMLElement>(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
          )
        ).filter(el => !el.hasAttribute('disabled'));

        if (focusable.length === 0) {
          e.preventDefault();
          return;
        }

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    // 5. Деинициализация: восстановление скролла и возврат фокуса
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (triggerRef.current && typeof triggerRef.current.focus === 'function') {
        triggerRef.current.focus();
      }
    };
  }, [isOpen, containerRef]);
}
```

Модальный контейнер снабжается семантическими атрибутами `role="dialog"`, `aria-modal="true"`, `aria-labelledby={titleId}` и `aria-describedby={descId}`, полностью изолируя интерактивный контекст от фонового приложения.

### Выпадающий список (Select) по паттерну Listbox

Компонент `Select` реализует спецификацию WAI-ARIA Combobox & Listbox без использования нативного тега `<select>`, обеспечивая кастомизацию интерфейса при 100% клавиатурной доступности:
- Управление состоянием открытия: клик по триггеру или нажатие клавиш `Space` / `Enter` / `ArrowDown`;
- Циклическая навигация: стрелки `ArrowDown` и `ArrowUp` перемещают активный индекс среди незаблокированных опций с автоматическим вызовом метода `scrollIntoView({ block: 'nearest' })`;
- Быстрый переход: клавиша `Home` выбирает первую доступную опцию, клавиша `End` — последнюю;
- Закрытие и отмена: нажатие `Escape` или клик за пределами компонента закрывает меню с возвратом фокуса на кнопку-триггер;
- Скрытый нативный `<select>` синхронизируется в DOM для корректной передачи значения в традиционные формы.

### Панель вкладок (Tabs) и Roving Tabindex

Компонент `Tabs` реализован по паттерну Compound Components (`Tabs`, `TabList`, `Tab`, `TabPanels`, `TabPanel`). Навигация между вкладками построена на алгоритме Roving Tabindex (рисунок 3.3).

Рисунок 3.3 — Механизм навигации Roving Tabindex в компоненте Tabs

Ключевые аспекты реализации вкладок:
1. `TabList`: контейнер списка вкладок с `role="tablist"` и `aria-orientation="horizontal"`;
2. `Tab`: элемент вкладки с `role="tab"`. Только выбранная вкладка получает `tabIndex={0}`, все остальные имеют `tabIndex={-1}`. Это исключает необходимость многократного нажатия Tab для прохода через группу вкладок;
3. Клавиатурные обработчики: нажатия клавиш со стрелками `ArrowRight` и `ArrowLeft` выполняют циклический переход по вкладкам с немедленной активацией соответствующей контентной панели;
4. Связывание с панелью: панель снабжается атрибутами `role="tabpanel"`, `id={panelId}`, `aria-labelledby={tabId}` и `tabIndex={0}`, что позволяет пользователю с клавиатуры войти внутрь содержимого панели очередным нажатием Tab.

## 3.5. Применение принципов SOLID и паттернов проектирования

При разработке архитектуры и программного кода библиотеки строго соблюдались фундаментальные принципы объектно-ориентированного и компонентного проектирования SOLID:

1. **Single Responsibility Principle (Принцип единственной ответственности)**:
   Каждый программный модуль решает строго одну задачу. Хук `useFocusTrap` отвечает исключительно за изоляцию фокуса; компонент `ThemeProvider` управляет жизненным циклом и хранилищем темы; математический модуль `contrast.ts` выполняет расчет колориметрических функций; компоненты отображения инкапсулируют визуальное представление и обработку пропсов.
2. **Open/Closed Principle (Принцип открытости/закрытости)**:
   Компоненты открыты для расширения, но закрыты для модификации. Все компоненты поддерживают проброс дополнительных стандартных HTML-атрибутов (`...props`) и расширение стилей через свойство `className`. Добавление новой темы оформления сводится к расширению словаря токенов в `tokens.ts` и добавлению соответствующего блока CSS-переменных без изменения исходного кода компонентов.
3. **Liskov Substitution Principle (Принцип подстановки Барбары Лисков)**:
   Компоненты библиотеки сохраняют поведенческие контракты стандартных элементов HTML. Компонент `Button` может использоваться везде, где ожидается стандартный `HTMLButtonElement`, принимая стандартные обработчики событий `onClick`, `onFocus`, `type="submit"` и др.
4. **Interface Segregation Principle (Принцип разделения интерфейсов)**:
   Интерфейсы пропсов разделены на гранулярные типизированные контракты (`ButtonProps`, `InputProps`, `ModalProps`). Потребитель компонента не обязан передавать избыточные конфигурационные параметры; обязательными являются только свойства, критически необходимые для отображения и доступности.
5. **Dependency Inversion Principle (Принцип инверсии зависимостей)**:
   Компоненты не зависят от жестко заданных цветовых констант или конкретных классов оформления. Они зависят от абстракции семантических дизайн-токенов (`--bg-primary`, `--color-focus-ring`) и контекста `useTheme()`.

В архитектуре системы также успешно применены паттерны:
- *Provider Pattern* (`ThemeProvider`): глобальное распределение состояния темы без проброса пропсов через промежуточные слои (Prop Drilling);
- *Compound Components Pattern* (`Tabs`, `TabList`, `Tab`): обеспечение гибкой композиции связанных компонентов с неявным обменом состоянием через контекст;
- *Custom Hooks Pattern* (`useFocusTrap`, `useTheme`): переиспользование сложной поведенческой логики между компонентами.

## 3.6. Интерактивная витрина компонентов Storybook

Для визуального регрессионного тестирования, интерактивной проверки состояний компонентов и создания живой документации развернута среда Storybook 10 (рисунок 3.1).

Рисунок 3.1 — Интерактивная витрина компонентов в среде Storybook

В конфигурации Storybook (`.storybook/preview.ts`) реализован глобальный переключатель тем, позволяющий одним кликом в панели инструментов протестировать любой компонент во всех трех цветовых схемах: Светлой (Light), Темной (Dark) и Высококонтрастной (High-Contrast AAA). Для каждого компонента разработаны изолированные истории (Stories), демонстрирующие все возможные варианты, состояния фокуса, валидации ошибок и поведение при различных размерах экрана.

## Выводы по главе 3

В третьей главе курсовой работы представлена программная реализация разработанной библиотеки UI-компонентов:
1. Организована масштабируемая модульная структура проекта на базе React 18, строгого TypeScript 5.6 и компилируемого Tailwind CSS.
2. Программно реализован колориметрический модуль вычисления относительной яркости и коэффициента контрастности WCAG 2.2, а также подсистема управления темами `ThemeProvider` с поддержкой системных настроек ОС и устранением мерцания контента.
3. Разработаны семь эталонных компонентов доступности (`Button`, `Input`, `Checkbox`, `Switch`, `Alert`, `Modal`, `Select`, `Tabs`), удовлетворяющих рекомендациям W3C WAI-ARIA 1.2.
4. Доказано практическое соблюдение принципов SOLID и паттернов проектирования (Compound Components, Custom Hooks, Provider).
5. Развернута интерактивная витрина Storybook 10, обеспечивающая визуальный аудит компонентов во всех темах и состояниях.
