import os
import matplotlib.pyplot as plt
import matplotlib.patches as patches

def draw_box(ax, x, y, w, h, title, subtitle="", tech="", bg_color="#ffffff", border_color="#2563eb", title_color="#0f172a"):
    box = patches.FancyBboxPatch(
        (x, y), w, h,
        boxstyle="round,pad=0.08,rounding_size=0.15",
        ec=border_color, fc=bg_color, lw=1.6
    )
    ax.add_patch(box)
    
    # Text positioning
    if tech:
        ax.text(x + w/2, y + h - 0.35, title, fontsize=10, fontweight='bold', ha='center', va='top', color=title_color)
        ax.text(x + w/2, y + h - 0.75, f"[{tech}]", fontsize=8, fontstyle='italic', ha='center', va='top', color="#475569")
        if subtitle:
            ax.text(x + w/2, y + 0.3, subtitle, fontsize=8, ha='center', va='bottom', color="#334155")
    elif subtitle:
        ax.text(x + w/2, y + h*0.65, title, fontsize=10, fontweight='bold', ha='center', va='center', color=title_color)
        ax.text(x + w/2, y + h*0.35, subtitle, fontsize=8, ha='center', va='center', color="#475569")
    else:
        ax.text(x + w/2, y + h/2, title, fontsize=10, fontweight='bold', ha='center', va='center', color=title_color)

def generate_c4_context(output_dir):
    fig, ax = plt.subplots(figsize=(10, 6.5), dpi=300)
    ax.set_xlim(0, 10)
    ax.set_ylim(0, 7)
    ax.axis('off')
    
    # Title boundary
    boundary = patches.FancyBboxPatch(
        (0.2, 0.2), 9.6, 6.6,
        boxstyle="round,pad=0.1,rounding_size=0.2",
        ec="#cbd5e1", fc="#f8fafc", lw=1.2, ls="--"
    )
    ax.add_patch(boundary)
    ax.text(0.5, 6.5, "Контекст программной системы (C4 System Context)", fontsize=11, fontweight='bold', color="#475569")

    # Person 1: Frontend Developer
    draw_box(ax, 0.6, 4.3, 2.5, 1.6, "Фронтенд-разработчик", "Проектирует UI и встраивает\nкомпоненты в приложение", "Пользователь", "#e0e7ff", "#4338ca", "#1e1b4b")

    # Person 2: End User (inc. A11y)
    draw_box(ax, 0.6, 1.2, 2.5, 1.8, "Конечный пользователь", "Взаимодействует с UI через\nмонитор, клавиатуру или\nскринридер (NVDA/VoiceOver)", "Пользователь с ОВЗ", "#e0e7ff", "#4338ca", "#1e1b4b")

    # Central System: UI Component Library
    draw_box(ax, 3.8, 2.4, 3.0, 2.6, "Библиотека UI-компонентов", "Предоставляет доступные\nкомпоненты, систему тем\n(WCAG AAA) и семантические\nдизайн-токены", "Программная система", "#dbeafe", "#1d4ed8", "#1e3a8a")

    # External System 1: Host Web App
    draw_box(ax, 7.3, 4.3, 2.3, 1.6, "Хост-приложение", "Пользовательское веб-приложение\n(бизнес-логика, маршрутизация)", "Внешняя система", "#f1f5f9", "#64748b", "#0f172a")

    # External System 2: Browser & Assistive Tech
    draw_box(ax, 7.3, 1.2, 2.3, 1.8, "Браузерная среда", "DOM-дерево, Accessibility Tree,\nAPI синтеза речи, драйвер\nклавиатуры", "Инфраструктура", "#f1f5f9", "#64748b", "#0f172a")

    # Connectors
    # Dev -> Library
    ax.annotate("", xy=(3.8, 4.2), xytext=(3.1, 4.9), arrowprops=dict(arrowstyle="->", color="#1e293b", lw=1.5))
    ax.text(3.4, 4.7, "Импорт и\nстилизация", fontsize=8, ha='center', color="#334155")

    # Dev -> Host App
    ax.annotate("", xy=(7.3, 5.1), xytext=(3.1, 5.3), arrowprops=dict(arrowstyle="->", color="#475569", lw=1.2, ls="--"))

    # Library -> Host App
    ax.annotate("", xy=(7.3, 4.6), xytext=(6.8, 4.2), arrowprops=dict(arrowstyle="->", color="#1e293b", lw=1.5))
    ax.text(7.0, 4.2, "Экспорт JSX/CSS", fontsize=8, ha='center', color="#334155")

    # End User -> Host App
    ax.annotate("", xy=(8.4, 4.3), xytext=(8.4, 3.0), arrowprops=dict(arrowstyle="<->", color="#1e293b", lw=1.5))
    ax.text(8.8, 3.6, "HTTP / DOM\nрендеринг", fontsize=8, ha='center', color="#334155")

    # End User -> Browser / A11y
    ax.annotate("", xy=(7.3, 2.1), xytext=(3.1, 2.1), arrowprops=dict(arrowstyle="<->", color="#1e293b", lw=1.5))
    ax.text(5.2, 1.7, "Клавиатурный ввод / Звуковой отклик", fontsize=8, ha='center', color="#334155")

    # Library -> Browser A11y Tree
    ax.annotate("", xy=(7.3, 2.5), xytext=(6.8, 2.8), arrowprops=dict(arrowstyle="->", color="#1e293b", lw=1.5))
    ax.text(7.1, 2.9, "WAI-ARIA\nроли/свойства", fontsize=8, ha='center', color="#334155")

    plt.tight_layout()
    path = os.path.join(output_dir, "c4_context.png")
    plt.savefig(path, dpi=300, bbox_inches='tight')
    plt.close()
    print(f"C4 Context saved to {path}")

def generate_c4_container(output_dir):
    fig, ax = plt.subplots(figsize=(10, 6.5), dpi=300)
    ax.set_xlim(0, 10)
    ax.set_ylim(0, 7)
    ax.axis('off')

    boundary = patches.FancyBboxPatch(
        (0.2, 0.2), 9.6, 6.6,
        boxstyle="round,pad=0.1,rounding_size=0.2",
        ec="#cbd5e1", fc="#f8fafc", lw=1.2, ls="--"
    )
    ax.add_patch(boundary)
    ax.text(0.5, 6.5, "Контейнерная диаграмма системы (C4 Container)", fontsize=11, fontweight='bold', color="#475569")

    # Container 1: UI Core Library Package
    draw_box(ax, 0.6, 2.5, 3.8, 3.5, "Пакет библиотеки UI", "Модули компонентов, хуки\nдоступности, генератор токенов\nи палитра тем", "React 18 / TypeScript / ESM", "#dbeafe", "#2563eb", "#1e3a8a")

    # Submodules inside Core
    draw_box(ax, 0.8, 4.4, 3.4, 0.9, "Компоненты (7 шт)", "Button, Input, Checkbox, Modal...", "JSX / TSX", "#ffffff", "#93c5fd", "#0f172a")
    draw_box(ax, 0.8, 3.4, 3.4, 0.8, "Хуки доступности", "useFocusTrap, useTheme...", "React Hooks", "#ffffff", "#93c5fd", "#0f172a")
    draw_box(ax, 0.8, 2.6, 3.4, 0.65, "Система токенов", "Расчет контраста, WCAG AAA", "TS / CSS Vars", "#ffffff", "#93c5fd", "#0f172a")

    # Container 2: Storybook Showcase
    draw_box(ax, 5.2, 4.2, 4.2, 1.8, "Витрина компонентов (Storybook)", "Интерактивная среда тестирования,\nдокументация, матрица состояний и тем", "Storybook 10 / Vite", "#fef3c7", "#d97706", "#78350f")

    # Container 3: Test Suite & A11y Audit
    draw_box(ax, 5.2, 2.1, 4.2, 1.7, "Тестовый контур (Vitest & Axe)", "Автотесты логики (77 тестов),\nаудит доступности axe-core (0 дефектов)", "Vitest / Testing Library / axe", "#dcfce7", "#16a34a", "#14532d")

    # Container 4: Target Application (Host)
    draw_box(ax, 2.5, 0.5, 5.0, 1.2, "Целевое веб-приложение", "Потребитель библиотеки: рендерит интерфейс и применяет темы", "Клиентское SPA (React)", "#f1f5f9", "#475569", "#0f172a")

    # Connections
    # Core -> Storybook
    ax.annotate("", xy=(5.2, 5.1), xytext=(4.4, 5.1), arrowprops=dict(arrowstyle="->", color="#1e293b", lw=1.5))
    ax.text(4.8, 5.25, "Истории", fontsize=8, ha='center', color="#334155")

    # Core -> Test Suite
    ax.annotate("", xy=(5.2, 2.9), xytext=(4.4, 2.9), arrowprops=dict(arrowstyle="->", color="#1e293b", lw=1.5))
    ax.text(4.8, 3.05, "Unit/A11y", fontsize=8, ha='center', color="#334155")

    # Core -> Host App
    ax.annotate("", xy=(3.5, 1.7), xytext=(2.5, 2.5), arrowprops=dict(arrowstyle="->", color="#1e293b", lw=1.5))
    ax.text(2.6, 1.9, "NPM импорт", fontsize=8, ha='center', color="#334155")

    plt.tight_layout()
    path = os.path.join(output_dir, "c4_container.png")
    plt.savefig(path, dpi=300, bbox_inches='tight')
    plt.close()
    print(f"C4 Container saved to {path}")

def generate_c4_component(output_dir):
    fig, ax = plt.subplots(figsize=(10.5, 6.8), dpi=300)
    ax.set_xlim(0, 10.5)
    ax.set_ylim(0, 7)
    ax.axis('off')

    boundary = patches.FancyBboxPatch(
        (0.2, 0.2), 10.1, 6.6,
        boxstyle="round,pad=0.1,rounding_size=0.2",
        ec="#cbd5e1", fc="#f8fafc", lw=1.2, ls="--"
    )
    ax.add_patch(boundary)
    ax.text(0.5, 6.5, "Компонентная архитектура библиотеки (C4 Component)", fontsize=11, fontweight='bold', color="#475569")

    # Layer 1: Tokens & Contrast Engine (Foundation)
    draw_box(ax, 0.5, 4.8, 4.4, 1.5, "Модуль дизайн-токенов", "Палитры (Light/Dark/High-Contrast)\nВычисление контрастности (WCAG AAA)", "TypeScript", "#ede9fe", "#7c3aed", "#4c1d95")

    # Layer 2: Theme Context & Provider
    draw_box(ax, 5.5, 4.8, 4.5, 1.5, "Подсистема управления темами", "ThemeProvider, useTheme, LocalStorage,\nСинхронизация системных тем OS", "React Context API", "#e0e7ff", "#4f46e5", "#312e81")

    # Layer 3: Headless A11y Primitives
    draw_box(ax, 0.5, 2.6, 4.4, 1.8, "Хуки доступности (A11y Core)", "useFocusTrap (цикл Tab/Esc),\nuseKeyboardNav (стрелки/Enter/Home),\nRoving Tabindex контроллер", "Custom Hooks", "#fef3c7", "#d97706", "#78350f")

    # Layer 4: UI Presentation Components
    draw_box(ax, 5.5, 2.6, 4.5, 1.8, "Слой UI-компонентов", "Простые: Button, Input, Checkbox, Switch\nСложные: Modal, Select, Tabs, Alert\nWAI-ARIA разметка и семантика", "React / Tailwind CSS", "#dbeafe", "#2563eb", "#1e3a8a")

    # Layer 5: Consumers / Rendering Target
    draw_box(ax, 2.5, 0.5, 5.5, 1.4, "DOM & Accessibility Tree браузера", "Семантические HTML5 теги, ARIA-атрибуты,\nCSS Custom Properties, Активный фокус", "Браузерный рантайм", "#f1f5f9", "#475569", "#0f172a")

    # Connectors
    # Tokens -> Themes
    ax.annotate("", xy=(5.5, 5.5), xytext=(4.9, 5.5), arrowprops=dict(arrowstyle="->", color="#1e293b", lw=1.5))
    ax.text(5.2, 5.65, "CSS Vars", fontsize=8, ha='center', color="#334155")

    # A11y Hooks -> UI Components
    ax.annotate("", xy=(5.5, 3.5), xytext=(4.9, 3.5), arrowprops=dict(arrowstyle="->", color="#1e293b", lw=1.5))
    ax.text(5.2, 3.65, "Логика", fontsize=8, ha='center', color="#334155")

    # Themes -> UI Components
    ax.annotate("", xy=(7.7, 4.4), xytext=(7.7, 4.8), arrowprops=dict(arrowstyle="<-", color="#1e293b", lw=1.5))
    ax.text(8.3, 4.55, "useTheme()", fontsize=8, ha='center', color="#334155")

    # UI Components -> DOM
    ax.annotate("", xy=(6.5, 1.9), xytext=(7.0, 2.6), arrowprops=dict(arrowstyle="->", color="#1e293b", lw=1.5))
    ax.text(7.2, 2.1, "Рендеринг", fontsize=8, ha='center', color="#334155")

    # A11y Hooks -> DOM
    ax.annotate("", xy=(4.0, 1.9), xytext=(3.0, 2.6), arrowprops=dict(arrowstyle="->", color="#1e293b", lw=1.5))
    ax.text(3.0, 2.1, "Управление фокусом", fontsize=8, ha='center', color="#334155")

    plt.tight_layout()
    path = os.path.join(output_dir, "c4_component.png")
    plt.savefig(path, dpi=300, bbox_inches='tight')
    plt.close()
    print(f"C4 Component saved to {path}")

def generate_tokens_architecture(output_dir):
    fig, ax = plt.subplots(figsize=(10, 6.2), dpi=300)
    ax.set_xlim(0, 10)
    ax.set_ylim(0, 7)
    ax.axis('off')

    boundary = patches.FancyBboxPatch(
        (0.2, 0.2), 9.6, 6.6,
        boxstyle="round,pad=0.1,rounding_size=0.2",
        ec="#cbd5e1", fc="#f8fafc", lw=1.2, ls="--"
    )
    ax.add_patch(boundary)
    ax.text(0.5, 6.5, "Трехуровневая архитектура дизайн-токенов", fontsize=11, fontweight='bold', color="#475569")

    # Tier 1: Global Tokens (Primitives)
    draw_box(ax, 0.6, 4.6, 2.6, 1.6, "1. Глобальные токены\n(Global Primitives)", "Базовые палитры цвета,\nшкалы отступов, радиусов\nи типографики", "Hex / Rem / Px", "#f1f5f9", "#64748b", "#1e293b")

    # Tier 2: Semantic Tokens (System Context)
    draw_box(ax, 3.7, 4.6, 2.6, 1.6, "2. Семантические токены\n(Semantic Tokens)", "Роли интерфейса:\nbackground, foreground,\nprimary, border, focus", "Семантические роли", "#ede9fe", "#7c3aed", "#4c1d95")

    # Tier 3: Theme Sets
    draw_box(ax, 6.8, 4.6, 2.6, 1.6, "3. Наборы тем\n(Theme Palettes)", "Light (светлая)\nDark (темная)\nHigh-Contrast (WCAG AAA)", "Адаптивные схемы", "#dbeafe", "#2563eb", "#1e3a8a")

    # Tier 4: CSS Custom Properties & Application
    draw_box(ax, 1.0, 1.8, 8.0, 2.2, "Генерация CSS Custom Properties в рантайме", "Внедрение через data-theme в корень документа :root [data-theme='...']\n--bg-primary, --text-foreground, --border-focus, --contrast-ratio", "CSS Variables + Tailwind CSS Engine", "#ecfdf5", "#059669", "#064e3b")

    # Arrow 1 -> 2
    ax.annotate("", xy=(3.7, 5.4), xytext=(3.2, 5.4), arrowprops=dict(arrowstyle="->", color="#1e293b", lw=1.5))
    ax.text(3.45, 5.6, "Маппинг", fontsize=8, ha='center', color="#334155")

    # Arrow 2 -> 3
    ax.annotate("", xy=(6.8, 5.4), xytext=(6.3, 5.4), arrowprops=dict(arrowstyle="->", color="#1e293b", lw=1.5))
    ax.text(6.55, 5.6, "Сборка тем", fontsize=8, ha='center', color="#334155")

    # Arrow 3 -> CSS
    ax.annotate("", xy=(5.0, 4.0), xytext=(5.0, 4.6), arrowprops=dict(arrowstyle="->", color="#1e293b", lw=1.5))
    ax.text(5.9, 4.25, "Применение в DOM", fontsize=8, ha='center', color="#334155")

    # Contrast verification badge
    badge = patches.FancyBboxPatch(
        (2.0, 0.5), 6.0, 0.9,
        boxstyle="round,pad=0.08,rounding_size=0.1",
        ec="#16a34a", fc="#dcfce7", lw=1.4
    )
    ax.add_patch(badge)
    ax.text(5.0, 0.95, "Верификация контрастности W3C: CR >= 4.5:1 (AA) и CR >= 7.0:1 (AAA)", fontsize=8.5, fontweight='bold', ha='center', color="#14532d")

    plt.tight_layout()
    path = os.path.join(output_dir, "tokens_architecture.png")
    plt.savefig(path, dpi=300, bbox_inches='tight')
    plt.close()
    print(f"Tokens architecture saved to {path}")

if __name__ == "__main__":
    out_dir = os.path.join(os.path.dirname(__file__), "images")
    os.makedirs(out_dir, exist_ok=True)
    generate_c4_context(out_dir)
    generate_c4_container(out_dir)
    generate_c4_component(out_dir)
    generate_tokens_architecture(out_dir)
