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
    p.paragraph_format.space_before = Pt(6)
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
    """Вставка таблицы по ГОСТ: 12 пт, одинарный интервал, границы 1 пт"""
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
            # Выравнивание первого столбца по левому краю, остальных по центру
            p.alignment = WD_ALIGN_PARAGRAPH.LEFT if col_idx == 0 else WD_ALIGN_PARAGRAPH.CENTER
            for r in p.runs:
                r.font.name = 'Times New Roman'
                r.font.size = Pt(11)
                if col_idx == len(row_data) - 1: # Выделение нашего столбца
                    r.font.bold = True

def build_glava1_docx():
    doc = create_document()
    setup_footer_page_numbers(doc)

    add_heading_1(doc, "ГЛАВА 1. АНАЛИЗ ПРЕДМЕТНОЙ ОБЛАСТИ И ПОСТАНОВКА ЗАДАЧИ")

    add_heading_2(doc, "1.1. Характеристика предметной области и постановка проблемы")
    add_paragraph(doc, "В современной веб-инженерии интерфейсная часть (Frontend) информационных систем превратилась из статических визуальных страниц в сложные программные комплексы с богатой интерактивностью. Однако с ростом сложности архитектуры пользовательского интерфейса обострилась проблема цифрового неравенства и барьеров доступности для людей с инвалидностью и временными ограничениями здоровья.")
    add_paragraph(doc, "Доступность веб-интерфейсов (Web Accessibility, A11y) регламентируется на международном уровне серией стандартов консорциума W3C Web Content Accessibility Guidelines (WCAG 2.1 и WCAG 2.2), а на территории Российской Федерации — национальным стандартом ГОСТ Р 52872-2019 «Интернет-ресурсы и другая информация, представленная в электронно-цифровой форме. Приложения для людей с инвалидностью и других лиц с ограничениями жизнедеятельности». Стандарты формулируют четыре основополагающих принципа построения интерфейсов:")
    
    add_paragraph(doc, [
        ("1. Воспринимаемость (Perceivable): ", True),
        ("информация и компоненты интерфейса должны быть представлены в форме, доступной для восприятия всеми органами чувств (включая достаточный цветовой контраст и альтернативный текст для графических данных).", False)
    ])
    add_paragraph(doc, [
        ("2. Управляемость (Operable): ", True),
        ("все элементы управления должны функционировать без манипулятора «мышь» (исключительно с клавиатуры), не вызывать судорожных припадков и предоставлять достаточное время для взаимодействия.", False)
    ])
    add_paragraph(doc, [
        ("3. Понятность (Understandable): ", True),
        ("интерфейс обязан обладать предсказуемым поведением, ясной навигацией и механизмами предотвращения и исправления пользовательских ошибок.", False)
    ])
    add_paragraph(doc, [
        ("4. Надёжность (Robust): ", True),
        ("контент должен стабильно интерпретироваться различными пользовательскими агентами, включая ассистивные технологии (экранные дикторы NVDA, JAWS, VoiceOver, брайлевские дисплеи).", False)
    ])

    add_paragraph(doc, "Ключевая проблема современной индустрии разработки заключается в том, что большинство программных продуктов создаются с использованием библиотек компонентов общего назначения, в которых вопросы доступности либо проигнорированы, либо переложены на конечного прикладного разработчика. В результате веб-приложения содержат критические барьеры: отсутствие фокус-ловушек в модальных окнах (клавиша Tab уводит пользователя под оверлей), невозможность управления выпадающими списками с клавиатуры, отсутствие сообщений об ошибках в ассистивных технологиях и неприспособленность цветовых схем для людей с ахроматопсией или пониженной контрастной чувствительностью.")
    add_paragraph(doc, "Решением указанной проблемы является разработка специализированной библиотеки UI-компонентов со встроенной гарантией доступности на уровне исходного кода и архитектуры дизайн-токенов.")

    add_heading_2(doc, "1.2. Обзор и сравнительный анализ существующих решений (аналогов)")
    add_paragraph(doc, "Для определения ниши и конкурентных преимуществ разрабатываемой библиотеки проведён детальный сравнительный анализ четырёх наиболее востребованных библиотек компонентов в экосистеме React:")
    add_paragraph(doc, [
        ("1. Material UI (MUI): ", True),
        ("де-факто промышленный стандарт компонентной библиотеки от Google, обладающий широким набором виджетов. Главным недостатком является использование тяжеловесного рантайма CSS-in-JS (Emotion), большой объём бандла (~120–140 kB в Gzip) и высокая сложность создания высококонтрастных тем без переопределения сотен стилевых правил.", False)
    ])
    add_paragraph(doc, [
        ("2. Ant Design (AntD): ", True),
        ("корпоративная библиотека компонентов, ориентированная на сложные админ-панели и дашборды. Обладает богатым функционалом, однако имеет существенные проблемы с доступностью: многие сложные виджеты не поддерживают спецификации WAI-ARIA, а размер полного пакета превышает 200 kB в сжатом виде.", False)
    ])
    add_paragraph(doc, [
        ("3. Chakra UI: ", True),
        ("библиотека, изначально позиционирующаяся как дружественная к доступности. Обеспечивает хорошую базовую поддержку WAI-ARIA, но использует динамический расчет стилей в рантайме (Style Props), что приводит к накладным расходам производительности и мерцанию при смене тем на слабых устройствах.", False)
    ])
    add_paragraph(doc, [
        ("4. Radix UI Primitives: ", True),
        ("низкоуровневая библиотека «безголовых» (headless) компонентов с безупречной доступностью. Её ключевой недостаток для типового продуктового цикла — полное отсутствие готовой визуальной темы оформления: разработчик вынужден с нуля реализовывать стили, цвета, геометрию и систему переключения тем оформления.", False)
    ])

    add_paragraph(doc, "Сравнительная характеристика рассмотренных аналогов представлена в таблице 1.1.")

    # Вставка таблицы 1.1
    headers = [
        "Критерий сравнения",
        "Material UI",
        "Ant Design",
        "Chakra UI",
        "Radix UI",
        "Разрабатываемая библиотека"
    ]
    rows = [
        ["Соответствие WCAG 2.1 AA", "Частично", "Низкое", "Высокое", "Полное", "Полное (AA и AAA)"],
        ["Высококонтрастная тема (AAA ≥ 7:1)", "Нет", "Нет", "Нет", "Нет (Headless)", "Встроена в ядро"],
        ["Архитектура стилизации", "CSS-in-JS (Emotion)", "CSS-in-JS / LESS", "Style Props (Runtime)", "Без стилей", "CSS Vars + Tailwind"],
        ["Объём базового пакета в Gzip", "~130 kB", "> 200 kB", "~90 kB", "~35 kB (без стилей)", "~53 kB (со стилями)"],
        ["Фокус-ловушка (Focus Trap)", "Сторонняя", "Ограниченно", "Встроена", "Встроена", "Встроенный хук"],
        ["Защита от мерцания тем (FOUC)", "Требует настройки", "Нет", "Частично", "Клиентская", "Аппаратная (CSS-vars)"]
    ]
    add_table_custom(doc, headers, rows)

    add_paragraph(doc, "На основании анализа сформулированы конкурентные преимущества разрабатываемого решения: минимальный объём бандла за счёт отказа от рантайм CSS-in-JS, встроенная сертифицированная высококонтрастная тема (WCAG AAA) и отсутствие внешних зависимостей для управления доступностью и фокусом.")

    add_heading_2(doc, "1.3. Формулировка требований к программному обеспечению")
    add_heading_3(doc, "1.3.1. Функциональные требования (ФТ)")
    add_paragraph(doc, "К разрабатываемой библиотеке предъявляются следующие функциональные требования:")
    add_paragraph(doc, "ФТ-1: Предоставление компонента кнопки Button с 5 вариантами (primary, secondary, outline, ghost, danger) и 3 размерами.")
    add_paragraph(doc, "ФТ-2: Поддержка индикации загрузки isLoading в кнопках с атрибутом aria-busy=\"true\" и блокировкой повторных кликов.")
    add_paragraph(doc, "ФТ-3: Предоставление компонента текстового ввода Input со строгой программной связкой label через уникальный id.")
    add_paragraph(doc, "ФТ-4: Привязка ошибок валидации через aria-invalid=\"true\" и aria-errormessage с оповещением через role=\"alert\".")
    add_paragraph(doc, "ФТ-5: Предоставление компонента Checkbox с промежуточным состоянием (indeterminate) через aria-checked=\"mixed\".")
    add_paragraph(doc, "ФТ-6: Предоставление тумблера Switch по спецификации WAI-ARIA role=\"switch\" с управлением клавишами Space/Enter.")
    add_paragraph(doc, "ФТ-7: Предоставление оповещений Alert с живыми регионами (role=\"alert\" / role=\"status\", aria-live=\"assertive\"/\"polite\").")
    add_paragraph(doc, "ФТ-8: Предоставление модального диалога Modal (role=\"dialog\", aria-modal=\"true\") с рендерингом через React Portal.")
    add_paragraph(doc, "ФТ-9: Реализация циклической ловушки фокуса (Focus Trap) и закрытия по нажатию клавиши Escape и бэкдропу в диалогах.")
    add_paragraph(doc, "ФТ-10: Гарантированный возврат фокуса на инициирующий элемент после закрытия модального диалога (Restore Focus).")
    add_paragraph(doc, "ФТ-11: Предоставление выпадающего списка Select (WAI-ARIA Listbox) с навигацией стрелками вверх/вниз и Home/End.")
    add_paragraph(doc, "ФТ-12: Предоставление компонента вкладок Tabs с поддержкой паттерна навигации Roving Tabindex.")
    add_paragraph(doc, "ФТ-13: Наличие провайдера тем ThemeProvider с автоопределением prefers-color-scheme и prefers-contrast: more.")

    add_heading_3(doc, "1.3.2. Нефункциональные требования (НФТ)")
    add_paragraph(doc, "НФТ-1 (Доступность): 100% компонентов должны проходить аудит движка axe-core без единого нарушения стандарта WCAG 2.1 AA.")
    add_paragraph(doc, "НФТ-2 (Контрастность): Коэффициент контрастности текста в стандартных темах не менее 4.5:1, в контрастной — не менее 7.0:1.")
    add_paragraph(doc, "НФТ-3 (Производительность): Суммарный объём скомпилированных стилей библиотеки в Gzip не должен превышать 10 kB.")
    add_paragraph(doc, "НФТ-4 (Управляемость с клавиатуры): Все интерактивные сценарии компонентов должны быть реализуемы исключительно с клавиатуры.")
    add_paragraph(doc, "НФТ-5 (Качество кода): Строгая типизация на языке TypeScript (strict: true) без использования типа any.")
    add_paragraph(doc, "НФТ-6 (Надёжность): Покрытие кода модульными, интеграционными и A11y-тестами с общим числом тестов не менее 70.")

    add_heading_2(doc, "1.4. Сценарии использования и диаграмма Use Case")
    add_paragraph(doc, "Действующими лицами системы являются фронтенд-разработчик (интегрирует компоненты и конфигурирует темы) и конечный пользователь, включая лиц с ограниченными возможностями здоровья (осуществляет навигацию с клавиатуры и воспринимает интерфейс через экранные дикторы).")
    add_paragraph(doc, "Диаграмма прецедентов использования библиотеки в нотации UML представлена на рисунке 1.1.")

    # Вставка настоящего графического файла Рисунка 1.1
    img_path = os.path.join(os.path.dirname(__file__), "images", "use_case_diagram.png")
    if os.path.exists(img_path):
        add_centered_picture(doc, img_path, "Рисунок 1.1 – Диаграмма прецедентов использования библиотеки UI-компонентов", width_inches=6.0)

    add_paragraph(doc, "Спецификация прецедентов включает: UC1 «Встраивание компонентов в приложение», UC2 «Настройка и переключение тем», UC3 «Навигация с клавиатуры без мыши», UC4 «Восприятие через экранные дикторы» и UC5 «Интерактивная отладка в Storybook витрине».")

    add_heading_2(doc, "1.5. Техническое задание на разработку библиотеки UI-компонентов")
    add_paragraph(doc, "Техническое задание разработано в соответствии с ГОСТ 34.602-89 в упрощенном виде для программных продуктов интерфейсного типа:")
    add_paragraph(doc, [
        ("1. Назначение системы: ", True),
        ("обеспечение унифицированного построения доступных веб-интерфейсов для прикладных информационных систем в соответствии с ГОСТ Р 52872-2019 и WCAG 2.1/2.2.", False)
    ])
    add_paragraph(doc, [
        ("2. Требования к стеку: ", True),
        ("React 18/19, TypeScript 5.6 (strict mode), Vite 6, Tailwind CSS 3.4, Storybook 10, Vitest и jest-axe.", False)
    ])
    add_paragraph(doc, [
        ("3. Состав поставляемых модулей: ", True),
        ("компоненты (Button, Input, Checkbox, Switch, Alert, Modal, Select, Tabs), дизайн-токены (Light, Dark, High-Contrast), ThemeProvider, интерактивная витрина Storybook, набор из более 70 автоматизированных тестов.", False)
    ])

    add_heading_2(doc, "1.6. Выводы по главе 1")
    add_paragraph(doc, "В рамках первой главы курсового проекта проведён всесторонний анализ предметной области и стандартов доступности. Сравнительный анализ аналогов подтвердил целесообразность разработки специализированной библиотеки на базе CSS Custom Properties и WAI-ARIA. Сформулировано 13 функциональных и 6 нефункциональных требований, построена UML-диаграмма вариантов использования и составлено техническое задание на разработку программного продукта.")

    output_path = os.path.join(os.path.dirname(__file__), "01_glava1.docx")
    doc.save(output_path)
    print(f"File saved to {output_path}")

if __name__ == "__main__":
    build_glava1_docx()
