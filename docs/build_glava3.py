import os
import docx
from docx import Document
from docx.shared import Pt, Inches, Mm, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml import parse_xml
from docx.oxml.ns import nsdecls

from docx_builder import (
    create_document,
    add_heading_1,
    add_heading_2,
    add_paragraph,
    setup_footer_page_numbers
)

def add_heading_3(doc, text):
    """Подзаголовок (Заголовок 3): с красной строки, жирный, 14 пт"""
    p = doc.add_paragraph()
    p.paragraph_format.alignment = WD_ALIGN_PARAGRAPH.LEFT
    p.paragraph_format.first_line_indent = Mm(12.5)
    p.paragraph_format.space_before = Pt(8)
    p.paragraph_format.space_after = Pt(4)
    p.paragraph_format.line_spacing = 1.5
    run = p.add_run(text)
    run.font.name = 'Times New Roman'
    run.font.size = Pt(14)
    run.font.bold = True
    run.font.color.rgb = RGBColor(0, 0, 0)
    return p

def add_centered_picture(doc, img_path, caption_text, width_inches=6.0):
    """Вставка изображения по центру с ГОСТ-подписью снизу"""
    p_img = doc.add_paragraph()
    p_img.paragraph_format.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_img.paragraph_format.first_line_indent = Mm(0)
    p_img.paragraph_format.space_before = Pt(8)
    p_img.paragraph_format.space_after = Pt(4)
    p_img.paragraph_format.line_spacing = 1.0

    run_img = p_img.add_run()
    run_img.add_picture(img_path, width=Inches(width_inches))

    p_caption = doc.add_paragraph()
    p_caption.paragraph_format.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_caption.paragraph_format.first_line_indent = Mm(0)
    p_caption.paragraph_format.space_before = Pt(4)
    p_caption.paragraph_format.space_after = Pt(8)
    p_caption.paragraph_format.line_spacing = 1.5

    run_cap = p_caption.add_run(caption_text)
    run_cap.font.name = 'Times New Roman'
    run_cap.font.size = Pt(14)
    run_cap.font.color.rgb = RGBColor(0, 0, 0)

def add_bullet_item(doc, runs):
    p = doc.add_paragraph()
    p.paragraph_format.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
    p.paragraph_format.first_line_indent = Mm(12.5)
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.space_after = Pt(0)
    p.paragraph_format.line_spacing = 1.5

    dash = p.add_run("– ")
    dash.font.name = 'Times New Roman'
    dash.font.size = Pt(14)

    if isinstance(runs, str):
        runs = [(runs, False)]

    for text, bold in runs:
        r = p.add_run(text)
        r.font.name = 'Times New Roman'
        r.font.size = Pt(14)
        r.font.bold = bold
        r.font.color.rgb = RGBColor(0, 0, 0)
    return p

def add_code_block(doc, code_text):
    """Оформление листинга программного кода: 10 пт, одинарный интервал, Consolas"""
    lines = code_text.strip().split('\n')
    for line in lines:
        p = doc.add_paragraph()
        p.paragraph_format.alignment = WD_ALIGN_PARAGRAPH.LEFT
        p.paragraph_format.first_line_indent = Mm(12.5)
        p.paragraph_format.space_before = Pt(0)
        p.paragraph_format.space_after = Pt(0)
        p.paragraph_format.line_spacing = 1.0
        run = p.add_run(line)
        run.font.name = 'Consolas'
        run.font.size = Pt(9.5)
        run.font.color.rgb = RGBColor(30, 41, 59)
    # Пустая строка-разделитель после листинга
    p_after = doc.add_paragraph()
    p_after.paragraph_format.space_before = Pt(0)
    p_after.paragraph_format.space_after = Pt(4)
    p_after.paragraph_format.line_spacing = 1.0

def build_chapter_3():
    doc = create_document()
    setup_footer_page_numbers(doc)

    img_dir = os.path.join(os.path.dirname(__file__), "images")

    # --- ЗАГОЛОВОК ГЛАВЫ ---
    add_heading_1(doc, "ГЛАВА 3. ПРОГРАММНАЯ РЕАЛИЗАЦИЯ БИБЛИОТЕКИ UI-КОМПОНЕНТОВ")

    # --- 3.1 ---
    add_heading_2(doc, "3.1. Структура проекта и организация кодовой базы")
    add_paragraph(doc, 
        "Разработка библиотеки доступных компонентов пользовательского интерфейса выполнена на языке TypeScript "
        "с использованием компонентной модели React 18. В основу архитектуры каталогов положен модульный принцип "
        "высокой связности и слабой зацепленности (High Cohesion / Low Coupling). Каждый компонент изолирован в собственной "
        "директории, содержащей исходный код реализации, типизацию интерфейсов (Props), набор модульных тестов и файл историй Storybook."
    )
    add_paragraph(doc, 
        "Структура каталогов программного проекта представлена в следующем листинге:"
    )
    
    code_structure = """ui-component-library/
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
├── tailwind.config.js        # Конфигурация Tailwind CSS с токенами
├── tsconfig.json             # Строгая конфигурация TypeScript 5.6
└── vite.config.ts            # Конфигурация сборщика Vite 6"""
    add_code_block(doc, code_structure)

    add_paragraph(doc, 
        "Конфигурация компилятора TypeScript (tsconfig.json) функционирует в строгом режиме (strict: true, noImplicitAny: true, "
        "strictNullChecks: true), что исключает появление неопределенных состояний при обработке параметров компонентов и ссылок на DOM-элементы."
    )
    add_paragraph(doc, 
        "Конфигурация утилитарного компилятора Tailwind CSS (tailwind.config.js) интегрирует семантические CSS-переменные в систему "
        "классов утилит. Все базовые классы оформления (bg-primary, text-foreground, border-focus, ring-focus) ссылаются на нативные "
        "переменные (var(--bg-primary), var(--text-primary)), объявленные в корневом контексте документа. Это позволяет осуществлять "
        "мгновенное переключение тем без повторной компиляции CSS."
    )

    # --- 3.2 ---
    add_heading_2(doc, "3.2. Программная реализация подсистемы дизайн-токенов и тем")
    add_heading_3(doc, "Математический модуль расчета контрастности")
    add_paragraph(doc, 
        "Модуль src/tokens/contrast.ts реализует строгие математические алгоритмы спецификации W3C WCAG 2.2 для вычисления "
        "относительной яркости и коэффициента контрастности цветов:"
    )

    code_contrast = """// src/tokens/contrast.ts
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
}"""
    add_code_block(doc, code_contrast)

    add_heading_3(doc, "Подсистема управления темами (ThemeProvider)")
    add_paragraph(doc, 
        "Управление темами оформления реализовано на основе React Context API в компоненте ThemeProvider (src/theme/ThemeProvider.tsx). "
        "Компонент обеспечивает синхронное обновление атрибута data-theme на элементе <html>, сохранение выбора пользователя в localStorage "
        "и реактивную обработку аппаратных медиа-запросов операционной системы prefers-color-scheme и prefers-contrast:"
    )

    code_provider = """// src/theme/ThemeProvider.tsx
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

  const [resolvedTheme, setResolvedTheme] = useState(
    theme === 'system' ? getSystemTheme() : theme
  );

  useEffect(() => {
    const active = theme === 'system' ? getSystemTheme() : theme;
    setResolvedTheme(active);
    document.documentElement.setAttribute('data-theme', active);
    localStorage.setItem(storageKey, theme);
  }, [theme, getSystemTheme, storageKey]);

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
};"""
    add_code_block(doc, code_provider)

    add_paragraph(doc, 
        "Визуальное представление компонентов во всех трех поддерживаемых темах представлено на рисунке 3.4."
    )
    add_centered_picture(doc, os.path.join(img_dir, "components_themes_preview.png"), "Рисунок 3.4 — Визуальное отображение компонентов в темах Light, Dark и High-Contrast", width_inches=6.2)

    # --- 3.3 ---
    add_heading_2(doc, "3.3. Реализация базовых доступных компонентов интерфейса")

    add_heading_3(doc, "Кнопка (Button)")
    add_paragraph(doc, 
        "Компонент Button инкапсулирует пять семантических вариантов (primary, secondary, outline, ghost, danger), "
        "три типоразмера (sm, md, lg) и доступные состояния взаимодействия (disabled, isLoading)."
    )
    add_paragraph(doc, 
        "Ключевые особенности реализации доступности кнопки:"
    )
    add_bullet_item(doc, [
        ("Видимый контур клавиатурного фокуса :focus-visible: ", True),
        ("используется двойной outline со смещением (focus-visible:ring-2 focus-visible:ring-offset-2), который не активируется при клике мыши, "
         "но четко виден при навигации по Tab;", False)
    ])
    add_bullet_item(doc, [
        ("Состояние загрузки (isLoading): ", True),
        ("элемент блокируется (aria-disabled='true' или disabled), ему выставляется атрибут aria-busy='true', а анимированный "
         "SVG-спиннер помечается как aria-hidden='true', чтобы скринридер не зачитывал текстовую репрезентацию графики;", False)
    ])
    add_bullet_item(doc, [
        ("Полиморфная передача нативных свойств: ", True),
        ("наследование свойств кнопки через React.ButtonHTMLAttributes<HTMLButtonElement>.", False)
    ])

    code_button = """// src/components/Button/Button.tsx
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
);"""
    add_code_block(doc, code_button)

    add_heading_3(doc, "Поле текстового ввода (Input)")
    add_paragraph(doc, 
        "Компонент Input обеспечивает строгое связывание с вспомогательными метками и обработку ошибок в соответствии с паттернами WCAG:"
    )
    add_bullet_item(doc, [
        ("Связка <label> и <input>: ", True),
        ("при отсутствии переданного идентификатора генерируется стабильный уникальный ключ через useId(), связывающий метку (htmlFor={inputId}) с полем ввода;", False)
    ])
    add_bullet_item(doc, [
        ("Описание и подсказки: ", True),
        ("связывание текста подсказки через атрибут aria-describedby={helperId};", False)
    ])
    add_bullet_item(doc, [
        ("Оповещение об ошибке валидации: ", True),
        ("при передаче свойства error поле помечается атрибутом aria-invalid='true', а блок с текстом ошибки связывается через aria-errormessage "
         "и снабжается атрибутом role='alert', благодаря чему программа экранного доступа немедленно озвучивает текст ошибки.", False)
    ])

    code_input = """// src/components/Input/Input.tsx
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
);"""
    add_code_block(doc, code_input)

    add_heading_3(doc, "Элементы выбора: Checkbox и Switch")
    add_paragraph(doc, 
        "Компонент Checkbox построен на базе нативного скрытого элемента <input type='checkbox'>, что гарантирует автоматическую "
        "поддержку клавиатурного переключения клавишей Space, доступность в мобильных экранных дикторах и корректную интеграцию в HTML5-формы. "
        "Для поддержки третьего неопределенного состояния реализовано управление свойством indeterminate через ссылку ref, "
        "а также динамическая установка атрибута aria-checked='mixed'."
    )
    add_paragraph(doc, 
        "Компонент Switch реализует спецификацию WAI-ARIA Switch Pattern. Элемент размечается атрибутами role='switch' и aria-checked={isChecked}. "
        "Обработчик клавиатурного ввода onKeyDown поддерживает переключение состояния как клавишей Space, так и клавишей Enter, "
        "предотвращая нежелательную прокрутку страницы (e.preventDefault())."
    )

    add_heading_3(doc, "Информационный баннер (Alert)")
    add_paragraph(doc, 
        "Компонент Alert поддерживает четыре статуса: info, success, warning, error. Для доступности критически важна правильная "
        "настройка живых регионов (WAI-ARIA Live Regions):"
    )
    add_bullet_item(doc, [
        ("Для статуса error ", True),
        ("используется атрибут role='alert' с режимом aria-live='assertive'. Экранный диктор немедленно прерывает текущую речь и озвучивает текст критической ошибки;", False)
    ])
    add_bullet_item(doc, [
        ("Для статусов info, success, warning ", True),
        ("используется атрибут role='status' с режимом вежливого оповещения aria-live='polite'. Экранный диктор дожидается паузы в речи пользователя перед зачитыванием сообщения;", False)
    ])
    add_bullet_item(doc, [
        ("Кнопка закрытия ", True),
        ("снабжена доступной меткой aria-label='Закрыть уведомление', исключающей появление безымянных элементов в дереве доступности.", False)
    ])

    # --- 3.4 ---
    add_heading_2(doc, "3.4. Реализация сложных интерактивных компонентов")

    add_heading_3(doc, "Модальное окно (Modal) и хук управления фокусом")
    add_paragraph(doc, 
        "Модальное окно выносится за пределы родительского дерева DOM с помощью механизма порталов React createPortal(..., document.body). "
        "Это устраняет проблемы с наложением контекстов наложения (z-index) и обрезкой контента (overflow: hidden)."
    )
    add_paragraph(doc, 
        "Управление клавиатурным фокусом инкапсулировано в хуке useFocusTrap (src/hooks/useFocusTrap.ts). "
        "Схема жизненного цикла и перехвата событий представлена на рисунке 3.2."
    )
    add_centered_picture(doc, os.path.join(img_dir, "modal_focus_trap_flow.png"), "Рисунок 3.2 — Схема управления фокусом и жизненного цикла компонента Modal", width_inches=6.0)

    code_focustrap = """// src/hooks/useFocusTrap.ts
export function useFocusTrap(isOpen: boolean, containerRef: React.RefObject<HTMLElement | null>) {
  const triggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    triggerRef.current = document.activeElement as HTMLElement | null;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const container = containerRef.current;
    if (container) {
      const focusable = container.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length > 0) focusable[0].focus();
      else container.focus();
    }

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

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (triggerRef.current && typeof triggerRef.current.focus === 'function') {
        triggerRef.current.focus();
      }
    };
  }, [isOpen, containerRef]);
}"""
    add_code_block(doc, code_focustrap)

    add_paragraph(doc, 
        "Модальный контейнер снабжается семантическими атрибутами role='dialog', aria-modal='true', aria-labelledby={titleId} "
        "и aria-describedby={descId}, полностью изолируя интерактивный контекст от фонового приложения."
    )

    add_heading_3(doc, "Выпадающий список (Select) по паттерну Listbox")
    add_paragraph(doc, 
        "Компонент Select реализует спецификацию WAI-ARIA Combobox & Listbox без использования нативного тега <select>, "
        "обеспечивая кастомизацию интерфейса при 100% клавиатурной доступности:"
    )
    add_bullet_item(doc, [
        ("Управление состоянием открытия: ", True),
        ("клик по триггеру или нажатие клавиш Space / Enter / ArrowDown;", False)
    ])
    add_bullet_item(doc, [
        ("Циклическая навигация: ", True),
        ("стрелки ArrowDown и ArrowUp перемещают активный индекс среди незаблокированных опций с автоматическим вызовом метода scrollIntoView({ block: 'nearest' });", False)
    ])
    add_bullet_item(doc, [
        ("Быстрый переход: ", True),
        ("клавиша Home выбирает первую доступную опцию, клавиша End — последнюю;", False)
    ])
    add_bullet_item(doc, [
        ("Закрытие и отмена: ", True),
        ("нажатие Escape или клик за пределами компонента закрывает меню с возвратом фокуса на кнопку-триггер;", False)
    ])
    add_bullet_item(doc, [
        ("Скрытый нативный <select> ", True),
        ("синхронизируется в DOM для корректной передачи значения в традиционные HTML5-формы.", False)
    ])

    add_heading_3(doc, "Панель вкладок (Tabs) и Roving Tabindex")
    add_paragraph(doc, 
        "Компонент Tabs реализован по паттерну Compound Components (Tabs, TabList, Tab, TabPanels, TabPanel). "
        "Навигация между вкладками построена на алгоритме Roving Tabindex (рисунок 3.3)."
    )
    add_centered_picture(doc, os.path.join(img_dir, "tabs_roving_tabindex.png"), "Рисунок 3.3 — Механизм навигации Roving Tabindex в компоненте Tabs", width_inches=6.0)

    add_paragraph(doc, 
        "Ключевые аспекты реализации вкладок:"
    )
    add_bullet_item(doc, [
        ("TabList: ", True),
        ("контейнер списка вкладок с role='tablist' и aria-orientation='horizontal';", False)
    ])
    add_bullet_item(doc, [
        ("Tab: ", True),
        ("элемент вкладки с role='tab'. Только выбранная вкладка получает tabIndex={0}, все остальные имеют tabIndex={-1}. "
         "Это исключает необходимость многократного нажатия Tab для прохода через группу вкладок;", False)
    ])
    add_bullet_item(doc, [
        ("Клавиатурные обработчики: ", True),
        ("нажатия клавиш со стрелками ArrowRight и ArrowLeft выполняют циклический переход по вкладкам с немедленной активацией соответствующей панели;", False)
    ])
    add_bullet_item(doc, [
        ("Связывание с панелью: ", True),
        ("панель снабжается атрибутами role='tabpanel', id={panelId}, aria-labelledby={tabId} и tabIndex={0}, что позволяет пользователю "
         "с клавиатуры войти внутрь содержимого панели очередным нажатием Tab.", False)
    ])

    # --- 3.5 ---
    add_heading_2(doc, "3.5. Применение принципов SOLID и паттернов проектирования")
    add_paragraph(doc, 
        "При разработке архитектуры и программного кода библиотеки строго соблюдались фундаментальные принципы "
        "объектно-ориентированного и компонентного проектирования SOLID:"
    )
    add_bullet_item(doc, [
        ("Single Responsibility Principle (Принцип единственной ответственности): ", True),
        ("каждый программный модуль решает строго одну задачу. Хук useFocusTrap отвечает исключительно за изоляцию фокуса; "
         "компонент ThemeProvider управляет жизненным циклом и хранилищем темы; математический модуль contrast.ts выполняет "
         "расчет колориметрических функций; компоненты отображения инкапсулируют визуальное представление и обработку пропсов;", False)
    ])
    add_bullet_item(doc, [
        ("Open/Closed Principle (Принцип открытости/закрытости): ", True),
        ("компоненты открыты для расширения, но закрыты для модификации. Все компоненты поддерживают проброс дополнительных стандартных "
         "HTML-атрибутов (...props) и расширение стилей через свойство className. Добавление новой темы оформления сводится к расширению "
         "словаря токенов в tokens.ts и добавлению соответствующего блока CSS-переменных без изменения исходного кода компонентов;", False)
    ])
    add_bullet_item(doc, [
        ("Liskov Substitution Principle (Принцип подстановки Барбары Лисков): ", True),
        ("компоненты библиотеки сохраняют поведенческие контракты стандартных элементов HTML. Компонент Button может использоваться "
         "везде, где ожидается стандартный HTMLButtonElement, принимая стандартные обработчики событий onClick, onFocus, type='submit' и др.;", False)
    ])
    add_bullet_item(doc, [
        ("Interface Segregation Principle (Принцип разделения интерфейсов): ", True),
        ("интерфейсы пропсов разделены на гранулярные типизированные контракты (ButtonProps, InputProps, ModalProps). Потребитель "
         "компонента не обязан передавать избыточные конфигурационные параметры; обязательными являются только свойства, критически необходимые для отображения и доступности;", False)
    ])
    add_bullet_item(doc, [
        ("Dependency Inversion Principle (Принцип инверсии зависимостей): ", True),
        ("компоненты не зависят от жестко заданных цветовых констант или конкретных классов оформления. Они зависят от абстракции "
         "семантических дизайн-токенов (--bg-primary, --color-focus-ring) и контекста useTheme().", False)
    ])

    add_paragraph(doc, 
        "В архитектуре системы также успешно применены паттерны проектирования:"
    )
    add_bullet_item(doc, [
        ("Provider Pattern (ThemeProvider): ", True),
        ("глобальное распределение состояния темы без проброса пропсов через промежуточные слои (Prop Drilling);", False)
    ])
    add_bullet_item(doc, [
        ("Compound Components Pattern (Tabs, TabList, Tab): ", True),
        ("обеспечение гибкой композиции связанных компонентов с неявным обменом состоянием через контекст;", False)
    ])
    add_bullet_item(doc, [
        ("Custom Hooks Pattern (useFocusTrap, useTheme): ", True),
        ("переиспользование сложной поведенческой логики между компонентами.", False)
    ])

    # --- 3.6 ---
    add_heading_2(doc, "3.6. Интерактивная витрина компонентов Storybook")
    add_paragraph(doc, 
        "Для визуального регрессионного тестирования, интерактивной проверки состояний компонентов и создания живой документации "
        "развернута среда Storybook 10 (рисунок 3.1)."
    )
    add_centered_picture(doc, os.path.join(img_dir, "storybook_showcase.png"), "Рисунок 3.1 — Интерактивная витрина компонентов в среде Storybook", width_inches=6.2)

    add_paragraph(doc, 
        "В конфигурации Storybook (.storybook/preview.ts) реализован глобальный переключатель тем, позволяющий одним кликом в панели "
        "инструментов протестировать любой компонент во всех трех цветовых схемах: Светлой (Light), Темной (Dark) и Высококонтрастной (High-Contrast AAA). "
        "Для каждого компонента разработаны изолированные истории (Stories), демонстрирующие все возможные варианты, состояния фокуса, "
        "валидации ошибок и поведение при различных размерах экрана."
    )

    # --- ВЫВОДЫ ПО ГЛАВЕ 3 ---
    add_heading_2(doc, "Выводы по главе 3")
    add_paragraph(doc, 
        "В третьей главе курсовой работы представлена программная реализация разработанной библиотеки UI-компонентов:"
    )
    add_bullet_item(doc, [
        ("1. Организована масштабируемая модульная структура проекта ", True),
        ("на базе React 18, строгого TypeScript 5.6 и компилируемого Tailwind CSS;", False)
    ])
    add_bullet_item(doc, [
        ("2. Программно реализован колориметрический модуль ", True),
        ("вычисления относительной яркости и коэффициента контрастности WCAG 2.2, а также подсистема управления темами ThemeProvider "
         "с поддержкой системных настроек ОС и устранением мерцания контента;", False)
    ])
    add_bullet_item(doc, [
        ("3. Разработаны семь эталонных компонентов доступности ", True),
        ("(Button, Input, Checkbox, Switch, Alert, Modal, Select, Tabs), удовлетворяющих рекомендациям W3C WAI-ARIA 1.2;", False)
    ])
    add_bullet_item(doc, [
        ("4. Доказано практическое соблюдение принципов SOLID ", True),
        ("и паттернов проектирования (Compound Components, Custom Hooks, Provider);", False)
    ])
    add_bullet_item(doc, [
        ("5. Развернута интерактивная витрина Storybook 10, ", True),
        ("обеспечивающая визуальный аудит компонентов во всех темах и состояниях.", False)
    ])

    out_path = os.path.join(os.path.dirname(__file__), "03_glava3.docx")
    doc.save(out_path)
    print(f"File saved to {out_path}")
    return out_path

if __name__ == "__main__":
    build_chapter_3()
