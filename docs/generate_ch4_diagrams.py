import os
import matplotlib.pyplot as plt
import matplotlib.patches as patches

def generate_test_pyramid_matrix(output_dir):
    """Пирамида тестирования и матрица верификации доступности"""
    fig, ax = plt.subplots(figsize=(10, 6.5), dpi=300)
    ax.set_xlim(0, 10)
    ax.set_ylim(0, 7)
    ax.axis('off')

    boundary = patches.FancyBboxPatch(
        (0.2, 0.2), 9.6, 6.6,
        boxstyle="round,pad=0.08,rounding_size=0.15",
        ec="#cbd5e1", fc="#f8fafc", lw=1.5
    )
    ax.add_patch(boundary)
    ax.text(5.0, 6.5, "Комплексная стратегия тестирования библиотеки UI-компонентов", fontsize=11, fontweight='bold', ha='center', color="#0f172a")

    # Left: Testing Pyramid (4 tiers)
    # Tier 1 (Top): E2E & Screen Readers
    p1 = patches.Polygon([[2.5, 5.8], [1.7, 4.8], [3.3, 4.8]], fc="#ede9fe", ec="#7c3aed", lw=1.5)
    ax.add_patch(p1)
    ax.text(2.5, 5.15, "Ручной аудит A11y\n(NVDA / VoiceOver)", fontsize=7.5, fontweight='bold', ha='center', color="#4c1d95")

    # Tier 2: Integration Tests
    p2 = patches.Polygon([[1.7, 4.75], [3.3, 4.75], [3.9, 3.65], [1.1, 3.65]], fc="#dbeafe", ec="#2563eb", lw=1.5)
    ax.add_patch(p2)
    ax.text(2.5, 4.15, "Сквозные интеграционные тесты\n(Форма + Модалка + Темы)", fontsize=8, fontweight='bold', ha='center', color="#1e3a8a")

    # Tier 3: Automated A11y Matrix (axe-core)
    p3 = patches.Polygon([[1.1, 3.6], [3.9, 3.6], [4.4, 2.3], [0.6, 2.3]], fc="#fef3c7", ec="#d97706", lw=1.5)
    ax.add_patch(p3)
    ax.text(2.5, 2.9, "Матричный аудит axe-core\n(7 компонентов x 3 темы = 0 дефектов)", fontsize=8, fontweight='bold', ha='center', color="#78350f")

    # Tier 4 (Base): Unit Tests
    p4 = patches.Polygon([[0.6, 2.25], [4.4, 2.25], [4.8, 0.8], [0.2, 0.8]], fc="#dcfce7", ec="#16a34a", lw=1.5)
    ax.add_patch(p4)
    ax.text(2.5, 1.45, "Модульные Unit-тесты\n(77 тестов: рендер, пропсы, события)", fontsize=8.5, fontweight='bold', ha='center', color="#14532d")

    # Right: Results & Verification Metrics Summary Box
    box_metrics = patches.FancyBboxPatch((5.2, 0.8), 4.4, 5.2, boxstyle="round,pad=0.08", fc="#ffffff", ec="#2563eb", lw=1.6)
    ax.add_patch(box_metrics)
    ax.text(7.4, 5.65, "Итоговые показатели качества", fontsize=10, fontweight='bold', ha='center', color="#0f172a")

    metrics_lines = [
        ("Всего unit/интеграционных тестов:", "77 тестов"),
        ("Тестовых файлов / сьютов:", "14 сьютов"),
        ("Статус прохождения (Pass Rate):", "100% (77/77)"),
        ("Нарушений по правилам axe-core:", "0 (Zero Violations)"),
        ("Соответствие WCAG 2.2:", "Уровень AAA"),
        ("Клавиатурная навигация:", "100% без мыши"),
        ("Изоляция фокуса (FocusTrap):", "Подтверждена"),
        ("Поддержка Roving Tabindex:", "Подтверждена"),
        ("Защита от сбоя FOUC:", "Подтверждена"),
    ]
    curr_y = 5.15
    for label, val in metrics_lines:
        ax.text(5.4, curr_y, label, fontsize=8, color="#334155")
        ax.text(9.4, curr_y, val, fontsize=8, fontweight='bold', ha='right', color="#16a34a" if "0" in val or "100" in val or "Подтверждена" in val or "AAA" in val else "#0f172a")
        curr_y -= 0.48

    path = os.path.join(output_dir, "test_pyramid_matrix.png")
    plt.tight_layout()
    plt.savefig(path, dpi=300, bbox_inches='tight')
    plt.close()
    print(f"Test pyramid saved to {path}")

def generate_performance_comparison(output_dir):
    """Сравнительный анализ бандла и времени смены тем (AS-IS vs TO-BE)"""
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(11, 5.5), dpi=300)

    # Subplot 1: Bundle Size Comparison (kB gzip)
    libs = ['MUI v5\n(Emotion)', 'Chakra UI\n(CSS-in-JS)', 'Разработанная\nбиблиотека']
    css_sizes = [65.0, 48.0, 5.24]
    js_sizes = [145.0, 118.0, 48.23]

    x = range(len(libs))
    width = 0.35

    ax1.bar([i - width/2 for i in x], css_sizes, width, label='CSS (gzip, кБ)', color='#3b82f6', edgecolor='#1d4ed8')
    ax1.bar([i + width/2 for i in x], js_sizes, width, label='JS Core (gzip, кБ)', color='#93c5fd', edgecolor='#2563eb')

    ax1.set_ylabel('Размер бандла (кБ gzip)', fontsize=9, fontweight='bold')
    ax1.set_title('Сравнение размера бандла (gzip)', fontsize=10, fontweight='bold', color='#0f172a')
    ax1.set_xticks(x)
    ax1.set_xticklabels(libs, fontsize=8.5)
    ax1.legend(fontsize=8)
    ax1.grid(axis='y', linestyle='--', alpha=0.5)

    # Values on bars
    for i, (css, js) in enumerate(zip(css_sizes, js_sizes)):
        ax1.text(i - width/2, css + 2, f"{css} кБ", ha='center', fontsize=7.5, fontweight='bold', color='#1e3a8a')
        ax1.text(i + width/2, js + 2, f"{js} кБ", ha='center', fontsize=7.5, fontweight='bold', color='#1e3a8a')

    # Subplot 2: Theme Switching Latency (ms)
    switch_times = [38.5, 27.2, 0.4]
    colors = ['#f87171', '#fb923c', '#4ade80']
    bars = ax2.bar(libs, switch_times, color=colors, edgecolor='#334155', width=0.5)

    ax2.set_ylabel('Задержка смены темы (мс)', fontsize=9, fontweight='bold')
    ax2.set_title('Время переключения темы (INP overhead)', fontsize=10, fontweight='bold', color='#0f172a')
    ax2.set_xticklabels(libs, fontsize=8.5)
    ax2.grid(axis='y', linestyle='--', alpha=0.5)

    for bar, val in zip(bars, switch_times):
        yval = bar.get_height()
        ax2.text(bar.get_x() + bar.get_width()/2, yval + 1, f"{val} мс", ha='center', fontsize=8, fontweight='bold', color='#0f172a')

    ax2.text(2, 8, "В 90+ раз быстрее\n(CSS Custom Properties)", ha='center', fontsize=7.5, fontweight='bold', color='#16a34a')

    plt.tight_layout()
    path = os.path.join(output_dir, "performance_comparison.png")
    plt.savefig(path, dpi=300, bbox_inches='tight')
    plt.close()
    print(f"Performance comparison saved to {path}")

if __name__ == "__main__":
    out_dir = os.path.join(os.path.dirname(__file__), "images")
    os.makedirs(out_dir, exist_ok=True)
    generate_test_pyramid_matrix(out_dir)
    generate_performance_comparison(out_dir)
