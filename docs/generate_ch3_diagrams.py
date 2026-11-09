import os
import matplotlib.pyplot as plt
import matplotlib.patches as patches

def generate_storybook_showcase(output_dir):
    """Генерация витрины Storybook с компонентами и панелью тем"""
    fig, ax = plt.subplots(figsize=(11, 7), dpi=300)
    ax.set_xlim(0, 11)
    ax.set_ylim(0, 7)
    ax.axis('off')

    # Background window frame
    window = patches.FancyBboxPatch(
        (0.2, 0.2), 10.6, 6.6,
        boxstyle="round,pad=0.08,rounding_size=0.15",
        ec="#cbd5e1", fc="#ffffff", lw=1.5
    )
    ax.add_patch(window)

    # Header bar
    header = patches.Rectangle((0.2, 6.2), 10.6, 0.6, fc="#0f172a")
    ax.add_patch(header)
    # Window controls (red, yellow, green dots)
    ax.add_patch(patches.Circle((0.5, 6.5), 0.08, fc="#ef4444", ec="none"))
    ax.add_patch(patches.Circle((0.8, 6.5), 0.08, fc="#f59e0b", ec="none"))
    ax.add_patch(patches.Circle((1.1, 6.5), 0.08, fc="#10b981", ec="none"))
    ax.text(5.5, 6.5, "Storybook 10 — UI Components Library (@ui-lib/react) — A11y & Themes", fontsize=9.5, fontweight='bold', ha='center', va='center', color="#f8fafc")

    # Left sidebar (Catalog)
    sidebar = patches.Rectangle((0.2, 0.2), 2.6, 6.0, fc="#f8fafc", ec="#e2e8f0", lw=1.0)
    ax.add_patch(sidebar)
    ax.text(0.4, 5.8, "КОМПОНЕНТЫ", fontsize=9, fontweight='bold', color="#64748b")
    
    comp_list = [
        ("▾ Дизайн-система", "#1e293b", True),
        ("    • Дизайн-токены", "#2563eb", False),
        ("    • Цветовой контраст", "#475569", False),
        ("▾ Базовые элементы", "#1e293b", True),
        ("    • Button (5 вариантов)", "#2563eb", False),
        ("    • Input (с валидацией)", "#475569", False),
        ("    • Checkbox & Switch", "#475569", False),
        ("    • Alert (A11y Live)", "#475569", False),
        ("▾ Сложные структуры", "#1e293b", True),
        ("    • Modal (FocusTrap)", "#2563eb", False),
        ("    • Select (Listbox)", "#475569", False),
        ("    • Tabs (Roving Tabindex)", "#475569", False),
    ]
    curr_y = 5.4
    for item, col, is_bld in comp_list:
        ax.text(0.4, curr_y, item, fontsize=8.5, fontweight='bold' if is_bld else 'normal', color=col)
        curr_y -= 0.35

    # Top Toolbar inside Canvas
    toolbar = patches.Rectangle((2.8, 5.6), 8.0, 0.6, fc="#f1f5f9", ec="#e2e8f0", lw=1.0)
    ax.add_patch(toolbar)
    ax.text(3.0, 5.9, "Canvas", fontsize=9.5, fontweight='bold', color="#0f172a")
    ax.text(4.0, 5.9, "Docs", fontsize=9.5, color="#64748b")
    # Theme toggle pills in toolbar
    ax.add_patch(patches.FancyBboxPatch((7.0, 5.72), 1.1, 0.36, boxstyle="round,pad=0.04", fc="#ffffff", ec="#cbd5e1", lw=1))
    ax.text(7.55, 5.9, "☀️ Light", fontsize=8, ha='center', va='center', color="#0f172a")
    ax.add_patch(patches.FancyBboxPatch((8.2, 5.72), 1.1, 0.36, boxstyle="round,pad=0.04", fc="#1e293b", ec="#334155", lw=1))
    ax.text(8.75, 5.9, "🌙 Dark", fontsize=8, ha='center', va='center', color="#f8fafc")
    ax.add_patch(patches.FancyBboxPatch((9.4, 5.72), 1.2, 0.36, boxstyle="round,pad=0.04", fc="#000000", ec="#ffff00", lw=1.5))
    ax.text(10.0, 5.9, "⚡ High-Contr", fontsize=8, fontweight='bold', ha='center', va='center', color="#ffff00")

    # Main Canvas Area - Render active component: Button & Modal showcase
    canvas_bg = patches.Rectangle((2.8, 0.2), 8.0, 5.4, fc="#ffffff")
    ax.add_patch(canvas_bg)

    # Component Demo Card: Button states
    ax.text(3.1, 5.2, "Компонент Button — Варианты и доступные состояния", fontsize=11, fontweight='bold', color="#0f172a")
    
    # Primary button
    ax.add_patch(patches.FancyBboxPatch((3.1, 4.3), 1.6, 0.6, boxstyle="round,pad=0.06", fc="#2563eb", ec="none"))
    ax.text(3.9, 4.6, "Primary Button", fontsize=8.5, fontweight='bold', color="#ffffff", ha='center', va='center')

    # Secondary button
    ax.add_patch(patches.FancyBboxPatch((4.9, 4.3), 1.6, 0.6, boxstyle="round,pad=0.06", fc="#f1f5f9", ec="#cbd5e1", lw=1))
    ax.text(5.7, 4.6, "Secondary", fontsize=8.5, fontweight='bold', color="#0f172a", ha='center', va='center')

    # Outline button
    ax.add_patch(patches.FancyBboxPatch((6.7, 4.3), 1.6, 0.6, boxstyle="round,pad=0.06", fc="#ffffff", ec="#2563eb", lw=1.5))
    ax.text(7.5, 4.6, "Outline Focus", fontsize=8.5, fontweight='bold', color="#2563eb", ha='center', va='center')
    # Focus ring indicator
    ax.add_patch(patches.FancyBboxPatch((6.65, 4.25), 1.7, 0.7, boxstyle="round,pad=0.06", fc="none", ec="#60a5fa", lw=2, ls="--"))

    # Danger button
    ax.add_patch(patches.FancyBboxPatch((8.5, 4.3), 1.6, 0.6, boxstyle="round,pad=0.06", fc="#dc2626", ec="none"))
    ax.text(9.3, 4.6, "Destructive", fontsize=8.5, fontweight='bold', color="#ffffff", ha='center', va='center')

    # Second row: Input and Select
    ax.text(3.1, 3.8, "Поле ввода Input и выпадающий список Select", fontsize=11, fontweight='bold', color="#0f172a")

    # Input field
    ax.text(3.1, 3.4, "Электронная почта *", fontsize=8, fontweight='bold', color="#0f172a")
    ax.add_patch(patches.FancyBboxPatch((3.1, 2.7), 3.4, 0.55, boxstyle="round,pad=0.05", fc="#ffffff", ec="#2563eb", lw=1.5))
    ax.text(3.3, 2.97, "user@example.com", fontsize=8.5, color="#0f172a", va='center')
    ax.text(3.1, 2.45, "Обязательное поле для авторизации (aria-describedby)", fontsize=7.5, color="#64748b")

    # Select Combobox
    ax.text(7.0, 3.4, "Роль пользователя (WAI-ARIA Combobox)", fontsize=8, fontweight='bold', color="#0f172a")
    ax.add_patch(patches.FancyBboxPatch((7.0, 2.7), 3.4, 0.55, boxstyle="round,pad=0.05", fc="#ffffff", ec="#94a3b8", lw=1.2))
    ax.text(7.2, 2.97, "Администратор доступности", fontsize=8.5, color="#0f172a", va='center')
    ax.text(10.1, 2.97, "▼", fontsize=8, color="#64748b", ha='center', va='center')
    ax.text(7.0, 2.45, "Управление стрелками Up/Down и Enter", fontsize=7.5, color="#64748b")

    # Bottom: Live Alert box
    ax.add_patch(patches.FancyBboxPatch((3.1, 0.6), 7.3, 1.4, boxstyle="round,pad=0.08", fc="#eff6ff", ec="#3b82f6", lw=1.5))
    ax.text(3.4, 1.6, "ℹ️ Информация о соответствии доступности (A11y Passed)", fontsize=9.5, fontweight='bold', color="#1e3a8a")
    ax.text(3.4, 1.25, "• axe-core: 0 нарушений (WCAG 2.2 Level AAA)", fontsize=8.5, color="#1e40af")
    ax.text(3.4, 0.95, "• Клавиатурный фокус: :focus-visible ring с контрастностью CR >= 7.0:1", fontsize=8.5, color="#1e40af")

    path = os.path.join(output_dir, "storybook_showcase.png")
    plt.tight_layout()
    plt.savefig(path, dpi=300, bbox_inches='tight')
    plt.close()
    print(f"Storybook showcase saved to {path}")

def generate_modal_focus_trap_flow(output_dir):
    """Схема управления фокусом и жизненного цикла компонента Modal"""
    fig, ax = plt.subplots(figsize=(10, 6.2), dpi=300)
    ax.set_xlim(0, 10)
    ax.set_ylim(0, 7)
    ax.axis('off')

    boundary = patches.FancyBboxPatch(
        (0.2, 0.2), 9.6, 6.6,
        boxstyle="round,pad=0.08,rounding_size=0.15",
        ec="#cbd5e1", fc="#f8fafc", lw=1.5
    )
    ax.add_patch(boundary)
    ax.text(5.0, 6.5, "Конечный автомат жизненного цикла Modal и ловушки фокуса (FocusTrap)", fontsize=11, fontweight='bold', ha='center', color="#0f172a")

    # Step 1: Trigger
    box1 = patches.FancyBboxPatch((0.6, 4.4), 2.5, 1.5, boxstyle="round,pad=0.06", fc="#e0e7ff", ec="#4338ca", lw=1.4)
    ax.add_patch(box1)
    ax.text(1.85, 5.5, "1. Триггер открытия", fontsize=9.5, fontweight='bold', ha='center', color="#1e1b4b")
    ax.text(1.85, 4.9, "• Клик по кнопке или Space\n• activeElement сохраняется\nв ref триггера", fontsize=8, ha='center', color="#312e81")

    # Step 2: Mount & Lock
    box2 = patches.FancyBboxPatch((3.7, 4.4), 2.6, 1.5, boxstyle="round,pad=0.06", fc="#dbeafe", ec="#1d4ed8", lw=1.4)
    ax.add_patch(box2)
    ax.text(5.0, 5.5, "2. Монтирование Portal", fontsize=9.5, fontweight='bold', ha='center', color="#1e3a8a")
    ax.text(5.0, 4.9, "• createPortal в <body>\n• body: overflow: hidden\n• aria-modal='true'", fontsize=8, ha='center', color="#1e40af")

    # Step 3: Focus Trap Loop
    box3 = patches.FancyBboxPatch((6.9, 4.4), 2.5, 1.5, boxstyle="round,pad=0.06", fc="#fef3c7", ec="#d97706", lw=1.4)
    ax.add_patch(box3)
    ax.text(8.15, 5.5, "3. Захват фокуса", fontsize=9.5, fontweight='bold', ha='center', color="#78350f")
    ax.text(8.15, 4.9, "• Поиск фокусируемых узлов\n• Перевод фокуса на 1-й\n• Циклический Tab", fontsize=8, ha='center', color="#92400e")

    # Step 4: Active Interaction Inside Modal
    box4 = patches.FancyBboxPatch((3.0, 2.0), 4.0, 1.7, boxstyle="round,pad=0.08", fc="#ffffff", ec="#2563eb", lw=1.8)
    ax.add_patch(box4)
    ax.text(5.0, 3.35, "Диалоговое окно (role='dialog')", fontsize=10, fontweight='bold', ha='center', color="#0f172a")
    ax.text(5.0, 2.85, "• Кнопка 'Закрыть' (крестик) [Tab]\n• Поле ввода / Форма [Tab]\n• Кнопка 'Подтвердить' [Tab -> возврат на 1-й]", fontsize=8.5, ha='center', color="#334155")
    ax.text(5.0, 2.25, "Перехват Esc и клика на бэкдроп -> Закрытие", fontsize=8, fontstyle='italic', ha='center', color="#dc2626")

    # Step 5: Unmount & Restore
    box5 = patches.FancyBboxPatch((0.6, 0.6), 2.5, 1.4, boxstyle="round,pad=0.06", fc="#dcfce7", ec="#16a34a", lw=1.4)
    ax.add_patch(box5)
    ax.text(1.85, 1.65, "4. Закрытие и возврат", fontsize=9.5, fontweight='bold', ha='center', color="#14532d")
    ax.text(1.85, 1.1, "• body скролл разблокирован\n• triggerRef.current.focus()\n• Фокус не потерян", fontsize=8, ha='center', color="#166534")

    # Arrows
    ax.annotate("", xy=(3.7, 5.15), xytext=(3.1, 5.15), arrowprops=dict(arrowstyle="->", color="#1e293b", lw=1.5))
    ax.annotate("", xy=(6.9, 5.15), xytext=(6.3, 5.15), arrowprops=dict(arrowstyle="->", color="#1e293b", lw=1.5))
    ax.annotate("", xy=(5.0, 3.7), xytext=(7.5, 4.4), arrowprops=dict(arrowstyle="->", color="#1e293b", lw=1.5))
    ax.annotate("", xy=(2.0, 2.0), xytext=(3.0, 2.6), arrowprops=dict(arrowstyle="->", color="#1e293b", lw=1.5))

    path = os.path.join(output_dir, "modal_focus_trap_flow.png")
    plt.tight_layout()
    plt.savefig(path, dpi=300, bbox_inches='tight')
    plt.close()
    print(f"Modal flow saved to {path}")

def generate_tabs_roving_tabindex(output_dir):
    """Схема навигации Roving Tabindex в компоненте Tabs"""
    fig, ax = plt.subplots(figsize=(10, 5.8), dpi=300)
    ax.set_xlim(0, 10)
    ax.set_ylim(0, 6)
    ax.axis('off')

    boundary = patches.FancyBboxPatch(
        (0.2, 0.2), 9.6, 5.6,
        boxstyle="round,pad=0.08,rounding_size=0.15",
        ec="#cbd5e1", fc="#f8fafc", lw=1.5
    )
    ax.add_patch(boundary)
    ax.text(5.0, 5.4, "Паттерн Roving Tabindex в группе вкладок (Tabs / TabList)", fontsize=11, fontweight='bold', ha='center', color="#0f172a")

    # Tab 1: Inactive
    b1 = patches.FancyBboxPatch((0.8, 3.6), 2.6, 1.2, boxstyle="round,pad=0.05", fc="#f1f5f9", ec="#94a3b8", lw=1.2)
    ax.add_patch(b1)
    ax.text(2.1, 4.35, "Вкладка 1: Профиль", fontsize=9.5, fontweight='bold', ha='center', color="#475569")
    ax.text(2.1, 3.9, "tabIndex={-1} | aria-selected=false", fontsize=8, ha='center', color="#64748b")

    # Tab 2: ACTIVE (Focused)
    b2 = patches.FancyBboxPatch((3.7, 3.6), 2.6, 1.2, boxstyle="round,pad=0.05", fc="#ffffff", ec="#2563eb", lw=2.0)
    ax.add_patch(b2)
    # Focus ring
    ax.add_patch(patches.FancyBboxPatch((3.65, 3.55), 2.7, 1.3, boxstyle="round,pad=0.05", fc="none", ec="#60a5fa", lw=1.8, ls="--"))
    ax.text(5.0, 4.35, "Вкладка 2: Доступность", fontsize=9.5, fontweight='bold', ha='center', color="#2563eb")
    ax.text(5.0, 3.9, "tabIndex={0} | aria-selected=true", fontsize=8, fontweight='bold', ha='center', color="#1e40af")

    # Tab 3: Inactive
    b3 = patches.FancyBboxPatch((6.6, 3.6), 2.6, 1.2, boxstyle="round,pad=0.05", fc="#f1f5f9", ec="#94a3b8", lw=1.2)
    ax.add_patch(b3)
    ax.text(7.9, 4.35, "Вкладка 3: Темы оформления", fontsize=9.5, fontweight='bold', ha='center', color="#475569")
    ax.text(7.9, 3.9, "tabIndex={-1} | aria-selected=false", fontsize=8, ha='center', color="#64748b")

    # Keyboard navigation arrows
    ax.annotate("", xy=(6.6, 4.2), xytext=(6.3, 4.2), arrowprops=dict(arrowstyle="->", color="#1e293b", lw=1.6))
    ax.text(6.45, 4.45, "ArrowRight", fontsize=7.5, ha='center', color="#1e293b")

    ax.annotate("", xy=(3.4, 4.2), xytext=(3.7, 4.2), arrowprops=dict(arrowstyle="<-", color="#1e293b", lw=1.6))
    ax.text(3.55, 4.45, "ArrowLeft", fontsize=7.5, ha='center', color="#1e293b")

    # Content Panel linked to active Tab
    panel = patches.FancyBboxPatch((0.8, 0.6), 8.4, 2.4, boxstyle="round,pad=0.08", fc="#ffffff", ec="#2563eb", lw=1.5)
    ax.add_patch(panel)
    ax.text(1.2, 2.5, "Контентная панель (role='tabpanel', id='panel-2', aria-labelledby='tab-2')", fontsize=9, fontweight='bold', color="#0f172a")
    ax.text(1.2, 2.05, "• При нажатии клавиши Tab фокус переходит непосредственно внутрь активной панели", fontsize=8.5, color="#334155")
    ax.text(1.2, 1.65, "• Клавиша Tab не циклирует по неактивным вкладкам (благодаря tabIndex={-1})", fontsize=8.5, color="#334155")
    ax.text(1.2, 1.25, "• Клавиши Home / End осуществляют мгновенный переход к первой и последней вкладке", fontsize=8.5, color="#334155")
    ax.text(1.2, 0.85, "• Автоматическая синхронизация DOM-атрибутов: aria-controls и aria-labelledby", fontsize=8.5, color="#2563eb")

    path = os.path.join(output_dir, "tabs_roving_tabindex.png")
    plt.tight_layout()
    plt.savefig(path, dpi=300, bbox_inches='tight')
    plt.close()
    print(f"Tabs diagram saved to {path}")

def generate_components_themes_preview(output_dir):
    """Сравнительное визуальное отображение компонентов в 3 темах"""
    fig, ax = plt.subplots(figsize=(11, 6.5), dpi=300)
    ax.set_xlim(0, 11)
    ax.set_ylim(0, 7)
    ax.axis('off')

    boundary = patches.FancyBboxPatch(
        (0.2, 0.2), 10.6, 6.6,
        boxstyle="round,pad=0.08,rounding_size=0.15",
        ec="#cbd5e1", fc="#f8fafc", lw=1.5
    )
    ax.add_patch(boundary)
    ax.text(5.5, 6.5, "Отображение компонентов библиотеки в трех темах оформления", fontsize=11, fontweight='bold', ha='center', color="#0f172a")

    # Column 1: Light Theme
    col1 = patches.FancyBboxPatch((0.5, 0.5), 3.2, 5.7, boxstyle="round,pad=0.06", fc="#ffffff", ec="#cbd5e1", lw=1.5)
    ax.add_patch(col1)
    ax.text(2.1, 5.85, "1. Светлая тема (Light)", fontsize=10, fontweight='bold', ha='center', color="#0f172a")
    ax.text(2.1, 5.55, "Контраст >= 4.5:1 (AA)", fontsize=8, ha='center', color="#64748b")

    # Light Button
    ax.add_patch(patches.FancyBboxPatch((0.8, 4.6), 2.6, 0.6, boxstyle="round,pad=0.05", fc="#2563eb", ec="none"))
    ax.text(2.1, 4.9, "Сохранить изменения", fontsize=8.5, fontweight='bold', color="#ffffff", ha='center', va='center')

    # Light Input
    ax.text(0.8, 4.25, "Имя пользователя", fontsize=7.5, fontweight='bold', color="#0f172a")
    ax.add_patch(patches.FancyBboxPatch((0.8, 3.65), 2.6, 0.5, boxstyle="round,pad=0.05", fc="#ffffff", ec="#cbd5e1", lw=1.2))
    ax.text(1.0, 3.9, "Алексей Смирнов", fontsize=8, color="#0f172a", va='center')

    # Light Switch & Checkbox
    ax.add_patch(patches.Circle((1.1, 3.1), 0.12, fc="#2563eb"))
    ax.text(1.4, 3.1, "Включить звук", fontsize=8, color="#0f172a", va='center')

    # Light Alert
    ax.add_patch(patches.FancyBboxPatch((0.8, 1.2), 2.6, 1.4, boxstyle="round,pad=0.05", fc="#eff6ff", ec="#bfdbfe", lw=1.2))
    ax.text(1.0, 2.2, "Уведомление", fontsize=8.5, fontweight='bold', color="#1e40af")
    ax.text(1.0, 1.7, "Данные успешно\nсинхронизированы.", fontsize=7.5, color="#1e3a8a")

    # Column 2: Dark Theme
    col2 = patches.FancyBboxPatch((3.9, 0.5), 3.2, 5.7, boxstyle="round,pad=0.06", fc="#0f172a", ec="#334155", lw=1.5)
    ax.add_patch(col2)
    ax.text(5.5, 5.85, "2. Темная тема (Dark)", fontsize=10, fontweight='bold', ha='center', color="#f8fafc")
    ax.text(5.5, 5.55, "Контраст >= 4.5:1 (AA)", fontsize=8, ha='center', color="#94a3b8")

    # Dark Button
    ax.add_patch(patches.FancyBboxPatch((4.2, 4.6), 2.6, 0.6, boxstyle="round,pad=0.05", fc="#3b82f6", ec="none"))
    ax.text(5.5, 4.9, "Сохранить изменения", fontsize=8.5, fontweight='bold', color="#ffffff", ha='center', va='center')

    # Dark Input
    ax.text(4.2, 4.25, "Имя пользователя", fontsize=7.5, fontweight='bold', color="#f8fafc")
    ax.add_patch(patches.FancyBboxPatch((4.2, 3.65), 2.6, 0.5, boxstyle="round,pad=0.05", fc="#1e293b", ec="#334155", lw=1.2))
    ax.text(4.4, 3.9, "Алексей Смирнов", fontsize=8, color="#f8fafc", va='center')

    # Dark Switch & Checkbox
    ax.add_patch(patches.Circle((4.5, 3.1), 0.12, fc="#3b82f6"))
    ax.text(4.8, 3.1, "Включить звук", fontsize=8, color="#f8fafc", va='center')

    # Dark Alert
    ax.add_patch(patches.FancyBboxPatch((4.2, 1.2), 2.6, 1.4, boxstyle="round,pad=0.05", fc="#172554", ec="#1e40af", lw=1.2))
    ax.text(4.4, 2.2, "Уведомление", fontsize=8.5, fontweight='bold', color="#93c5fd")
    ax.text(4.4, 1.7, "Данные успешно\nсинхронизированы.", fontsize=7.5, color="#bfdbfe")

    # Column 3: High-Contrast AAA
    col3 = patches.FancyBboxPatch((7.3, 0.5), 3.2, 5.7, boxstyle="round,pad=0.06", fc="#000000", ec="#ffff00", lw=2.2)
    ax.add_patch(col3)
    ax.text(8.9, 5.85, "3. Высококонтрастная (AAA)", fontsize=10, fontweight='bold', ha='center', color="#ffff00")
    ax.text(8.9, 5.55, "Контраст >= 7.0:1 (CR 21:1)", fontsize=8, fontweight='bold', ha='center', color="#ffffff")

    # High-Contrast Button (Yellow text on black, yellow border 2px)
    ax.add_patch(patches.FancyBboxPatch((7.6, 4.6), 2.6, 0.6, boxstyle="round,pad=0.05", fc="#000000", ec="#ffff00", lw=2.5))
    ax.text(8.9, 4.9, "Сохранить изменения", fontsize=8.5, fontweight='bold', color="#ffff00", ha='center', va='center')

    # High-Contrast Input
    ax.text(7.6, 4.25, "Имя пользователя", fontsize=7.5, fontweight='bold', color="#ffffff")
    ax.add_patch(patches.FancyBboxPatch((7.6, 3.65), 2.6, 0.5, boxstyle="round,pad=0.05", fc="#000000", ec="#ffffff", lw=2.0))
    ax.text(7.8, 3.9, "Алексей Смирнов", fontsize=8, fontweight='bold', color="#ffffff", va='center')

    # High-Contrast Switch & Checkbox
    ax.add_patch(patches.Circle((7.9, 3.1), 0.12, fc="#ffff00", ec="#ffffff", lw=1.5))
    ax.text(8.2, 3.1, "Включить звук", fontsize=8, fontweight='bold', color="#ffffff", va='center')

    # High-Contrast Alert
    ax.add_patch(patches.FancyBboxPatch((7.6, 1.2), 2.6, 1.4, boxstyle="round,pad=0.05", fc="#000000", ec="#00ffff", lw=2.5))
    ax.text(7.8, 2.2, "УВЕДОМЛЕНИЕ", fontsize=8.5, fontweight='bold', color="#00ffff")
    ax.text(7.8, 1.7, "Данные успешно\nсинхронизированы.", fontsize=7.5, fontweight='bold', color="#ffffff")

    path = os.path.join(output_dir, "components_themes_preview.png")
    plt.tight_layout()
    plt.savefig(path, dpi=300, bbox_inches='tight')
    plt.close()
    print(f"Themes preview saved to {path}")

if __name__ == "__main__":
    out_dir = os.path.join(os.path.dirname(__file__), "images")
    os.makedirs(out_dir, exist_ok=True)
    generate_storybook_showcase(out_dir)
    generate_modal_focus_trap_flow(out_dir)
    generate_tabs_roving_tabindex(out_dir)
    generate_components_themes_preview(out_dir)
