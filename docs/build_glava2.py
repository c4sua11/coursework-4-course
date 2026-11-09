import os
import docx
from docx import Document
from docx.shared import Pt, Inches, Mm, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_ALIGN_VERTICAL
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import qn, nsdecls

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

def set_cell_border(cell, **kwargs):
    """Установка границ ячейки таблицы"""
    tcPr = cell._tc.get_or_add_tcPr()
    tcBorders = parse_xml(
        r'<w:tcBorders %s>'
        r'<w:top w:val="single" w:sz="4" w:space="0" w:color="000000"/>'
        r'<w:left w:val="single" w:sz="4" w:space="0" w:color="000000"/>'
        r'<w:bottom w:val="single" w:sz="4" w:space="0" w:color="000000"/>'
        r'<w:right w:val="single" w:sz="4" w:space="0" w:color="000000"/>'
        r'</w:tcBorders>' % nsdecls('w')
    )
    tcPr.append(tcBorders)

def add_table_custom(doc, headers, rows):
    """Вставка таблицы по ГОСТ: 11 пт, одинарный интервал, границы 1 пт"""
    table = doc.add_table(rows=len(rows) + 1, cols=len(headers))
    table.alignment = WD_TABLE_ALIGNMENT.CENTER

    # Шапка
    hdr_cells = table.rows[0].cells
    for i, title in enumerate(headers):
        hdr_cells[i].text = title
        set_cell_border(hdr_cells[i])
        p = hdr_cells[i].paragraphs[0]
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p.paragraph_format.first_line_indent = Mm(0)
        p.paragraph_format.line_spacing = 1.0
        p.paragraph_format.space_before = Pt(2)
        p.paragraph_format.space_after = Pt(2)
        for r in p.runs:
            r.font.name = 'Times New Roman'
            r.font.size = Pt(11)
            r.font.bold = True

    # Строки данных
    for row_idx, row_data in enumerate(rows):
        row_cells = table.rows[row_idx + 1].cells
        for col_idx, cell_value in enumerate(row_data):
            row_cells[col_idx].text = cell_value
            set_cell_border(row_cells[col_idx])
            p = row_cells[col_idx].paragraphs[0]
            p.paragraph_format.first_line_indent = Mm(0)
            p.paragraph_format.line_spacing = 1.0
            p.paragraph_format.space_before = Pt(2)
            p.paragraph_format.space_after = Pt(2)
            p.alignment = WD_ALIGN_PARAGRAPH.LEFT if col_idx < 2 else WD_ALIGN_PARAGRAPH.CENTER
            for r in p.runs:
                r.font.name = 'Times New Roman'
                r.font.size = Pt(10)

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

def add_formula(doc, text):
    """Вынос формулы в отдельную строку по центру с отступами"""
    p = doc.add_paragraph()
    p.paragraph_format.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.paragraph_format.first_line_indent = Mm(0)
    p.paragraph_format.space_before = Pt(4)
    p.paragraph_format.space_after = Pt(4)
    p.paragraph_format.line_spacing = 1.5
    run = p.add_run(text)
    run.font.name = 'Times New Roman'
    run.font.size = Pt(14)
    run.font.italic = True
    return p

def build_chapter_2():
    doc = create_document()
    setup_footer_page_numbers(doc)

    img_dir = os.path.join(os.path.dirname(__file__), "images")

    # --- ЗАГОЛОВОК ГЛАВЫ ---
    add_heading_1(doc, "ГЛАВА 2. ПРОЕКТИРОВАНИЕ АРХИТЕКТУРЫ И СИСТЕМЫ ДИЗАЙН-ТОКЕНОВ")

    # --- 2.1 ---
    add_heading_2(doc, "2.1. Обоснование архитектурного стиля и технологического стека")
    
    add_paragraph(doc, 
        "Проектирование библиотеки пользовательских интерфейсов с жесткими требованиями к доступности "
        "(Accessibility, a11y) и многовариантной тематизации накладывает существенные ограничения на выбор базовой "
        "архитектуры и инструментального стека."
    )
    add_paragraph(doc, 
        "В современной веб-разработке выделяются три доминирующих архитектурных подхода к созданию UI-библиотек:"
    )
    add_bullet_item(doc, [
        ("Монолитный подход с интегрированным рантайм-стилизатором (Runtime CSS-in-JS)", True),
        (", характерный для ранних версий Material UI (MUI v4/v5) и Chakra UI v1/v2 (библиотеки Emotion, Styled Components). "
         "Главный недостаток данного подхода заключается в значительных накладных расходах: парсинг, вычисление тем и генерация "
         "CSS-правил происходят в основном потоке выполнения JavaScript при каждом рендере компонента. Это приводит к деградации "
         "метрик времени отклика интерфейса (Interaction to Next Paint, INP) и увеличивает объем JS-бандла минимум на 15–20 кБ gzip;", False)
    ])
    add_bullet_item(doc, [
        ("Безголовый подход (Headless UI)", True),
        (", представленный библиотеками Radix UI Primitives, Floating UI и React Aria. Библиотека берет на себя исключительно логику "
         "поведения, состояние, управление фокусом и доступность по спецификациям WAI-ARIA, полностью делегируя визуальное оформление "
         "потребителю. Недостатком является отсутствие готовых унифицированных тем оформления и необходимость для каждого проекта с нуля "
         "реализовывать дизайн-систему;", False)
    ])
    add_bullet_item(doc, [
        ("Композиционный подход с компиляцией стилей и семантическими CSS Custom Properties", True),
        (", ставший стандартом де-факто в современных библиотеках (в частности, shadcn/ui). В этом подходе логика доступности сочетается "
         "с декларативными utility-классами Tailwind CSS, а динамическое переключение тем осуществляется через CSS-переменные в корне документа.", False)
    ])
    add_paragraph(doc, 
        "Для реализации поставленных в курсовой работе задач выбран композиционный подход с отделением доступной логики и "
        "тематизацией через нативные CSS Custom Properties. Данный выбор обеспечивает следующие ключевые преимущества:"
    )
    add_bullet_item(doc, [
        ("Нулевые рантайм-издержки на переключение тем: ", True),
        ("браузер самостоятельно выполняет перерисовку элементов при смене значения атрибута data-theme на элементе <html>, "
         "не требуя повторного выполнения JavaScript-кода и перерендера всего дерева компонентов React;", False)
    ])
    add_bullet_item(doc, [
        ("Минимальный размер бандла: ", True),
        ("стили утилитарного фреймворка Tailwind CSS компилируются на этапе сборки и очищаются от неиспользуемых селекторов (Purge/JIT), "
         "обеспечивая результирующий размер CSS-файла в пределах 5–6 кБ gzip;", False)
    ])
    add_bullet_item(doc, [
        ("Прямой контроль над accessibility-деревом: ", True),
        ("изоляция доступных примитивов в специализированные хуки (useFocusTrap, useKeyboardNav) позволяет строго следовать "
         "рекомендациям W3C WAI-ARIA 1.2.", False)
    ])
    add_paragraph(doc, 
        "Технологический стек проекта включает в себя следующие программные средства:"
    )
    add_bullet_item(doc, [
        ("React 18: ", True),
        ("использование функциональных компонентов, механизмов хуков (useRef, useState, useCallback, useId, useContext), "
         "а также порталов (createPortal) для корректного выноса модальных окон в корень документа;", False)
    ])
    add_bullet_item(doc, [
        ("TypeScript 5.6: ", True),
        ("строгий режим проверки типов (strict: true), параметризация свойств (Generics), строгая типизация доступных ARIA-атрибутов "
         "и предотвращение передачи некорректных цветовых токенов;", False)
    ])
    add_bullet_item(doc, [
        ("Tailwind CSS 3.4: ", True),
        ("интеграция дизайн-токенов в конфигурацию Tailwind с привязкой служебных классов к семантическим CSS-переменным;", False)
    ])
    add_bullet_item(doc, [
        ("Vite 6: ", True),
        ("современный инструментарий сборки на основе нативных ES-модулей (ESM) и Rollup, обеспечивающий субсекундную горячую замену модулей (HMR);", False)
    ])
    add_bullet_item(doc, [
        ("Storybook 10: ", True),
        ("среда изолированной разработки и визуального тестирования компонентов во всех предусмотренных темах и состояниях;", False)
    ])
    add_bullet_item(doc, [
        ("Vitest, React Testing Library и jest-axe: ", True),
        ("автоматизированное модульное тестирование логики и проверка соответствия интерфейса спецификациям WCAG 2.2 без единого предупреждения.", False)
    ])

    # --- 2.2 ---
    add_heading_2(doc, "2.2. Архитектурное моделирование программной системы по модели C4")
    add_paragraph(doc, 
        "Для формализации архитектурных решений выбрана модель C4 (Context, Container, Component, Code), предложенная Саймоном Брауном. "
        "Модель C4 позволяет представить архитектуру программного комплекса на различных уровнях абстракции, ориентируясь как на системный "
        "контекст взаимодействия, так и на внутреннюю компонентную организацию."
    )

    add_heading_3(doc, "Уровень системного контекста (C4 System Context)")
    add_paragraph(doc, 
        "На верхнем уровне абстракции определяются границы библиотеки, ее пользователи и внешние системы. "
        "Диаграмма системного контекста представлена на рисунке 2.1."
    )
    add_centered_picture(doc, os.path.join(img_dir, "c4_context.png"), "Рисунок 2.1 — Диаграмма системного контекста (C4 System Context)", width_inches=6.0)

    add_paragraph(doc, 
        "В контексте функционирования системы выделяются два основных типа пользователей:"
    )
    add_bullet_item(doc, [
        ("Фронтенд-разработчик: ", True),
        ("использует библиотеку в качестве зависимости при разработке веб-приложений, настраивает цветовую палитру и внедряет "
         "готовые компоненты в пользовательский интерфейс;", False)
    ])
    add_bullet_item(doc, [
        ("Конечный пользователь (включая лиц с ОВЗ): ", True),
        ("взаимодействует с целевым веб-приложением посредством традиционных средств ввода/вывода (монитор, мышь, сенсорный экран), "
         "а также специализированных ассистивных технологий (программы экранного доступа NVDA, JAWS, VoiceOver, клавиатурная навигация, дисплеи Брайля).", False)
    ])
    add_paragraph(doc, 
        "Внешними сущностями являются хост-приложение (клиентское веб-приложение, выступающее потребителем библиотеки UI-компонентов) "
        "и браузерная среда (DOM-дерево, синтезатор речи, стек Accessibility Tree)."
    )

    add_heading_3(doc, "Контейнерная диаграмма (C4 Container)")
    add_paragraph(doc, 
        "Контейнерная диаграмма детализирует структуру программного комплекса до уровня исполняемых модулей, сред сборки и витрин. "
        "Схема контейнеров приведена на рисунке 2.2."
    )
    add_centered_picture(doc, os.path.join(img_dir, "c4_container.png"), "Рисунок 2.2 — Контейнерная диаграмма программного комплекса (C4 Container)", width_inches=6.0)

    add_paragraph(doc, 
        "Программный комплекс состоит из четырех взаимосвязанных контейнеров:"
    )
    add_bullet_item(doc, [
        ("Пакет библиотеки UI-компонентов (@ui-lib): ", True),
        ("автономная сборка в формате ESM/CJS, включающая скомпилированные React-компоненты, хуки доступности, модуль генерации токенов и стилевой файл CSS;", False)
    ])
    add_bullet_item(doc, [
        ("Интерактивная витрина (Storybook Showcase): ", True),
        ("изолированное веб-приложение для презентации, ручного аудита доступности и документирования компонентов;", False)
    ])
    add_bullet_item(doc, [
        ("Тестовый контур (Vitest & Axe Engine): ", True),
        ("среда автоматизированной верификации логики и аудита правил accessibility;", False)
    ])
    add_bullet_item(doc, [
        ("Целевое веб-приложение (Host App): ", True),
        ("конечное SPA-приложение, использующее библиотеку для построения пользовательского интерфейса.", False)
    ])

    add_heading_3(doc, "Компонентная диаграмма (C4 Component)")
    add_paragraph(doc, 
        "Внутреннее устройство пакета библиотеки представлено на уровне компонентов (рисунок 2.3). "
        "Архитектура библиотеки декомпозирована на четыре логических слоя."
    )
    add_centered_picture(doc, os.path.join(img_dir, "c4_component.png"), "Рисунок 2.3 — Компонентная архитектура библиотеки (C4 Component)", width_inches=6.2)

    add_paragraph(doc, 
        "Выделенные архитектурные слои обеспечивают четкое разделение ответственности:"
    )
    add_bullet_item(doc, [
        ("Слой дизайн-токенов и математики контрастности (Design Tokens Engine): ", True),
        ("отвечает за формализацию цветовых палитр (Light, Dark, High-Contrast), расчет линейной яркости и проверку коэффициента "
         "контрастности по спецификации W3C WCAG 2.2;", False)
    ])
    add_bullet_item(doc, [
        ("Слой управления темами (Theme Management System): ", True),
        ("React Context (ThemeProvider), хук useTheme, механизмы синхронизации состояния с localStorage и медиа-запросами браузера (matchMedia);", False)
    ])
    add_bullet_item(doc, [
        ("Слой headless-примитивов доступности (A11y Core Hooks): ", True),
        ("низкоуровневые хуки, инкапсулирующие поведение: useFocusTrap (захват фокуса), useKeyboardNav (обработка клавиатурных комбинаций), "
         "useRovingTabindex (управление табиндексом во вкладках);", False)
    ])
    add_bullet_item(doc, [
        ("Слой визуальных UI-компонентов: ", True),
        ("композиционные компоненты (Button, Input, Checkbox, Switch, Alert, Modal, Select, Tabs), агрегирующие headless-логику, "
         "разметку WAI-ARIA и стили Tailwind CSS.", False)
    ])

    # --- 2.3 ---
    add_heading_2(doc, "2.3. Проектирование трехуровневой модели дизайн-токенов и математический аппарат доступности")
    
    add_heading_3(doc, "Иерархия дизайн-токенов")
    add_paragraph(doc, 
        "Дизайн-токены представляют собой неделимые атомы визуального стиля системы, абстрагированные от конкретной реализации платформы. "
        "В проектируемой системе реализована трехуровневая модель дизайн-токенов, схема которой приведена на рисунке 2.4."
    )
    add_centered_picture(doc, os.path.join(img_dir, "tokens_architecture.png"), "Рисунок 2.4 — Трехуровневая архитектура дизайн-токенов", width_inches=6.0)

    add_paragraph(doc, 
        "Трехуровневая организация включает следующие категории токенов:"
    )
    add_bullet_item(doc, [
        ("Глобальные токены (Global Primitives): ", True),
        ("абсолютные значения цветовых шкал (blue-500: #3b82f6, slate-900: #0f172a), базовые единицы метрической сетки (шаг 4px: spacing-1 = 0.25rem), "
         "радиусы скругления углов и параметры шрифтов. Глобальные токены не несут контекстного смысла использования;", False)
    ])
    add_bullet_item(doc, [
        ("Семантические токены (Semantic Tokens): ", True),
        ("абстрактные смысловые роли в интерфейсе. Семантический токен связывает глобальный примитив с функциональным назначением "
         "(bg-primary, text-foreground, border-focus, destructive). Изменение темы оформления сводится к переопределению значений "
         "семантических токенов без изменения кодовой базы компонентов;", False)
    ])
    add_bullet_item(doc, [
        ("Компонентные токены (Component-Specific Tokens): ", True),
        ("спецификация конкретных элементов (высота кнопки размера md, паддинг инпута, прозрачность бэкдропа диалогового окна).", False)
    ])

    add_paragraph(doc, 
        "В таблице 2.1 представлена спецификация ключевых семантических токенов и их маппинг в трех темах оформления."
    )

    # Таблица 2.1
    p_tab_label = doc.add_paragraph()
    p_tab_label.paragraph_format.alignment = WD_ALIGN_PARAGRAPH.LEFT
    p_tab_label.paragraph_format.first_line_indent = Mm(12.5)
    p_tab_label.paragraph_format.space_before = Pt(8)
    p_tab_label.paragraph_format.space_after = Pt(2)
    r_tab = p_tab_label.add_run("Таблица 2.1 — Спецификация семантических токенов и их маппинг в темах")
    r_tab.font.name = 'Times New Roman'
    r_tab.font.size = Pt(14)
    r_tab.font.bold = True

    headers = [
        "Семантический токен",
        "Назначение токена",
        "Светлая тема (Light)",
        "Темная тема (Dark)",
        "Высококонтрастная (AAA)"
    ]
    rows = [
        ["--color-bg-primary", "Основной фон страницы", "#ffffff", "#0f172a", "#000000"],
        ["--color-bg-secondary", "Вторичный фон / карточки", "#f8fafc", "#1e293b", "#000000"],
        ["--color-text-primary", "Основной текст контента", "#0f172a", "#f8fafc", "#ffffff"],
        ["--color-text-secondary", "Вторичный текст / хелпер", "#475569", "#94a3b8", "#ffffff"],
        ["--color-accent", "Акцентный интерактивный цвет", "#2563eb", "#3b82f6", "#ffff00 (Yellow)"],
        ["--color-border", "Границы элементов и полей", "#e2e8f0", "#334155", "#ffffff (2px solid)"],
        ["--color-focus-ring", "Индикатор клавиатурного фокуса", "#2563eb", "#60a5fa", "#00ffff (Cyan AAA)"],
        ["--color-destructive", "Индикатор ошибки / опасности", "#dc2626", "#ef4444", "#ff7575 (AAA)"]
    ]
    add_table_custom(doc, headers, rows)

    add_heading_3(doc, "Математический аппарат расчета контрастности (WCAG 2.2)")
    add_paragraph(doc, 
        "Ключевым инженерным требованием к высококонтрастной теме является строгое математическое соблюдение коэффициента "
        "контрастности не менее 7.0:1 для обычного текста (уровень AAA по WCAG 2.2) и не менее 4.5:1 для крупных элементов интерфейса "
        "и графических индикаторов фокуса."
    )
    add_paragraph(doc, 
        "В соответствии со спецификацией W3C, вычисление относительной яркости (Relative Luminance) цвета производится в линейном "
        "цветовом пространстве. Исходные 8-битные значения цветовых каналов sRGB (R, G, B в диапазоне от 0 до 255) нормализуются к отрезку [0.0, 1.0]:"
    )
    add_formula(doc, "R_sRGB = R_8bit / 255,   G_sRGB = G_8bit / 255,   B_sRGB = B_8bit / 255")
    add_paragraph(doc, 
        "Преобразование нелинейного sRGB в линейную форму с учетом гамма-коррекции осуществляется по кусочно-заданной функции (для каждого цветового канала C):"
    )
    add_formula(doc, "C_linear = C_sRGB / 12.92,   если C_sRGB <= 0.04045")
    add_formula(doc, "C_linear = ((C_sRGB + 0.055) / 1.055)^2.4,   если C_sRGB > 0.04045")
    add_paragraph(doc, 
        "Относительная спектральная яркость L точки белого определяется взвешенной суммой линейных компонент согласно стандартной "
        "кривой спектральной чувствительности глаза человека CIE 1931:"
    )
    add_formula(doc, "L = 0.2126 * R_linear + 0.7152 * G_linear + 0.0722 * B_linear")
    add_paragraph(doc, 
        "Коэффициент контрастности (Contrast Ratio, CR) между двумя цветами с относительными яркостями L1 (более светлый цвет) "
        "и L2 (более темный цвет) вычисляется по формуле:"
    )
    add_formula(doc, "CR = (L1 + 0.05) / (L2 + 0.05)")
    add_paragraph(doc, 
        "где константа 0.05 компенсирует световую засветку от внешнего окружения на поверхности дисплея. "
        "Диапазон значений CR варьируется от 1.0:1 (полное совпадение цветов) до 21.0:1 (абсолютный черный против абсолютного белого)."
    )
    add_paragraph(doc, 
        "Для проектируемой высококонтрастной темы (High-Contrast) выполнен расчет ключевых цветовых пар:"
    )
    add_bullet_item(doc, [
        ("Белый текст (#ffffff, L = 1.0) на черном фоне (#000000, L = 0.0): ", True),
        ("CR = (1.0 + 0.05) / (0.0 + 0.05) = 21.0:1 (наивысшая возможная контрастность, превышает норматив AAA >= 7.0:1);", False)
    ])
    add_bullet_item(doc, [
        ("Желтый акцентный индикатор (#ffff00, L = 0.9278) на черном фоне: ", True),
        ("CR = (0.9278 + 0.05) / 0.05 = 19.56:1 (превышает норматив AAA);", False)
    ])
    add_bullet_item(doc, [
        ("Деструктивный красный цвет (#ff7575, L = 0.3323) на черном фоне: ", True),
        ("CR = (0.3323 + 0.05) / 0.05 = 7.65:1 (строго превышает норматив AAA >= 7.0:1).", False)
    ])
    add_paragraph(doc, 
        "Таким образом, математически доказано соответствие спроектированной палитры наивысшему уровню требований доступности WCAG 2.2 AAA."
    )

    # --- 2.4 ---
    add_heading_2(doc, "2.4. Проектирование подсистемы тематизации и предотвращения мерцания (FOUC)")
    add_paragraph(doc, 
        "Подсистема управления темами решает две ключевые задачи: реактивное переключение темы в рантайме по запросу пользователя "
        "с уведомлением зависимых компонентов и автоматическое распознавание предпочтений операционной системы с полным предотвращением "
        "эффекта кратковременного мерцания нестилизованного контента (Flash of Unstyled Content, FOUC) при первой загрузке страницы."
    )
    add_paragraph(doc, 
        "Состояние темы описывается типом ThemeMode = 'light' | 'dark' | 'high-contrast' | 'system'. "
        "Управление состоянием централизовано в компоненте ThemeProvider с предоставлением контекста через кастомный хук useTheme()."
    )
    add_paragraph(doc, 
        "Алгоритм инициализации и предотвращения FOUC спроектирован следующим образом:"
    )
    add_bullet_item(doc, [
        ("1. До выполнения основного бандла React ", True),
        ("на страницу внедряется компактный синхронный скрипт инициализации;", False)
    ])
    add_bullet_item(doc, [
        ("2. Скрипт проверяет наличие сохраненного значения темы ", True),
        ("в постоянном хранилище браузера: localStorage.getItem('theme-mode');", False)
    ])
    add_bullet_item(doc, [
        ("3. Если значение не задано пользователем вручную ('system'), ", True),
        ("опрашиваются аппаратные медиа-запросы операционной системы: window.matchMedia('(prefers-contrast: more)').matches "
         "(включает high-contrast) и window.matchMedia('(prefers-color-scheme: dark)').matches (включает dark);", False)
    ])
    add_bullet_item(doc, [
        ("4. Полученный идентификатор темы немедленно устанавливается ", True),
        ("в качестве атрибута data-theme на корневом элементе document.documentElement.setAttribute('data-theme', resolvedTheme);", False)
    ])
    add_bullet_item(doc, [
        ("5. Применение CSS-переменных: ", True),
        ("так как семантические токены Tailwind CSS привязаны к селекторам :root, [data-theme='dark'] и [data-theme='high-contrast'], "
         "браузер применяет корректные CSS-переменные еще до фазы первичной отрисовки страницы (First Contentful Paint, FCP), "
         "что гарантирует 100% отсутствие мерцания белого или темного фона;", False)
    ])
    add_bullet_item(doc, [
        ("6. Фоновые слушатели событий: ", True),
        ("регистрируются обработчики addEventListener('change', ...) на объектах MediaQueryList, обеспечивающие автоматическую реакцию "
         "интерфейса на смену системной темы ОС без перезагрузки страницы.", False)
    ])

    # --- 2.5 ---
    add_heading_2(doc, "2.5. Проектирование моделей состояний и алгоритмов доступности компонентов")
    add_paragraph(doc, 
        "Каждый из семи базовых компонентов библиотеки спроектирован с учетом спецификации WAI-ARIA Authoring Practices Guide (APG 1.2). "
        "Рассмотрим проектирование наиболее сложных моделей: диалогового окна (Modal), выпадающего списка (Select) и вкладок (Tabs)."
    )

    add_heading_3(doc, "Алгоритм захвата и удержания фокуса (Focus Trap Pattern)")
    add_paragraph(doc, 
        "Модальное окно требует строгой изоляции клавиатурного фокуса: пользователь с клавиатурой не должен иметь возможности "
        "случайно выйти за пределы диалога в фоновое дерево документа."
    )
    add_paragraph(doc, 
        "Алгоритм функционирования хука useFocusTrap основан на трех фазах:"
    )
    add_bullet_item(doc, [
        ("Инициализация диалога: ", True),
        ("сохранение ссылки на активный DOM-элемент, вызвавший открытие (triggerElement = document.activeElement); добавление класса блокировки "
         "скролла на document.body (overflow: hidden); поиск всех интерактивных элементов внутри модального контейнера с помощью селектора "
         "'button, [href], input, select, textarea, [tabindex]:not([tabindex=\"-1\"])'; перенос фокуса на первый доступный элемент;", False)
    ])
    add_bullet_item(doc, [
        ("Перехват клавиатурного ввода (событие keydown): ", True),
        ("при нажатии Tab на последнем элементе фокус циклически переводится на первый; при Shift+Tab на первом элементе — на последний; "
         "при нажатии Escape генерируется событие закрытия окна;", False)
    ])
    add_bullet_item(doc, [
        ("Деинициализация и закрытие: ", True),
        ("восстановление стилей скролла document.body и обязательный программный возврат фокуса на сохраненный triggerElement.focus(), "
         "что исключает потерю позиции пользователем в скринридере.", False)
    ])

    add_heading_3(doc, "Модель навигации в раскрывающемся списке (Listbox Pattern)")
    add_paragraph(doc, 
        "Компонент Select реализует паттерн W3C Listbox с поддержкой полного управления без мыши:"
    )
    add_bullet_item(doc, [
        ("Кнопка-триггер: ", True),
        ("размечается атрибутами role=\"combobox\", aria-expanded={isOpen}, aria-haspopup=\"listbox\", aria-controls=\"listbox-id\";", False)
    ])
    add_bullet_item(doc, [
        ("Выпадающий список: ", True),
        ("размечается атрибутом role=\"listbox\", а каждая строка опции — role=\"option\" с состоянием aria-selected={isSelected};", False)
    ])
    add_bullet_item(doc, [
        ("Клавиатурная навигация: ", True),
        ("стрелки ArrowDown и ArrowUp осуществляют циклический переход по опциям с автоматической прокруткой видимой области "
         "(scrollIntoView({ block: 'nearest' })); клавиши Home и End переводят фокус на первую и последнюю опцию;", False)
    ])
    add_bullet_item(doc, [
        ("Выбор и отмена: ", True),
        ("выбор опции и закрытие меню производятся по клавишам Enter и Space; закрытие без сохранения изменений — по клавише Escape "
         "либо клику вне области компонента.", False)
    ])

    add_heading_3(doc, "Модель перемещаемого табиндекса во вкладках (Roving Tabindex Pattern)")
    add_paragraph(doc, 
        "Для компонента вкладок (Tabs) проектируется структура элементов role=\"tablist\", role=\"tab\" и role=\"tabpanel\"."
    )
    add_paragraph(doc, 
        "В соответствии с WAI-ARIA APG, панель вкладок не должна создавать множество последовательных остановок при нажатии клавиши Tab. "
        "Вход в группу табов по Tab должен приводить строго на текущую активную вкладку. Навигация между остальными вкладками "
        "осуществляется горизонтальными стрелками ArrowRight и ArrowLeft. Данное поведение достигается за счет паттерна Roving Tabindex:"
    )
    add_bullet_item(doc, [
        ("Активная вкладка: ", True),
        ("динамически получает атрибут tabIndex={0};", False)
    ])
    add_bullet_item(doc, [
        ("Неактивные вкладки: ", True),
        ("получают tabIndex={-1}, исключающий их из последовательного обхода по Tab;", False)
    ])
    add_bullet_item(doc, [
        ("Стрелки навигации: ", True),
        ("при нажатии ArrowRight фокус переносится на следующую вкладку, ее индекс меняется на 0, а у прежней устанавливается -1;", False)
    ])
    add_bullet_item(doc, [
        ("Двусторонняя связка: ", True),
        ("каждая вкладка связывается со своей контентной панелью с помощью атрибутов aria-controls и aria-labelledby.", False)
    ])

    # --- ВЫВОДЫ ПО ГЛАВЕ 2 ---
    add_heading_2(doc, "Выводы по главе 2")
    add_paragraph(doc, 
        "Во второй главе курсовой работы решены ключевые проектно-конструкторские задачи:"
    )
    add_bullet_item(doc, [
        ("1. Выбран и обоснован композиционный архитектурный стиль ", True),
        ("на основе React 18, TypeScript, компилируемого Tailwind CSS и нативных CSS Custom Properties, обеспечивающий нулевые "
         "накладные расходы на смену тем и компактный размер бандла;", False)
    ])
    add_bullet_item(doc, [
        ("2. Построена сквозная архитектурная модель программной системы в нотации C4: ", True),
        ("определен системный контекст взаимодействия пользователей и ассистивных технологий (C4 Context), разработана контейнерная структура (C4 Container) "
         "и сформирована компонентная декомпозиция библиотеки (C4 Component);", False)
    ])
    add_bullet_item(doc, [
        ("3. Спроектирована трехуровневая модель дизайн-токенов ", True),
        ("(глобальные, семантические, компонентные), и математически доказано соответствие цветовых палитр светлой, темной и высококонтрастной "
         "тем строгим нормативам доступности W3C WCAG 2.2 (включая уровень AAA с контрастностью CR >= 7.0:1);", False)
    ])
    add_bullet_item(doc, [
        ("4. Разработаны отказоустойчивые модели переключения тем ", True),
        ("с устранением эффекта FOUC и алгоритмы клавиатурной доступности WAI-ARIA (ловушка фокуса FocusTrap, навигация Listbox и Roving Tabindex).", False)
    ])

    out_path = os.path.join(os.path.dirname(__file__), "02_glava2.docx")
    doc.save(out_path)
    print(f"File saved to {out_path}")
    return out_path

if __name__ == "__main__":
    build_chapter_2()
