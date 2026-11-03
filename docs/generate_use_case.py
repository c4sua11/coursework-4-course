import os
import matplotlib.pyplot as plt
import matplotlib.patches as patches

def generate_use_case_diagram():
    # Настройка разрешения и холста
    fig, ax = plt.subplots(figsize=(10, 6.5), dpi=300)
    ax.set_xlim(0, 10)
    ax.set_ylim(0, 7)
    ax.axis('off')

    # Системная рамка (System Boundary)
    system_box = patches.FancyBboxPatch(
        (2.8, 0.4), 6.9, 6.2,
        boxstyle="round,pad=0.1,rounding_size=0.15",
        ec="#1e293b", fc="#f8fafc", lw=2
    )
    ax.add_patch(system_box)
    ax.text(6.25, 6.3, "Библиотека доступных UI-компонентов", fontsize=12, fontweight='bold', ha='center', color="#0f172a")

    # Прецеденты (Use Cases) в виде эллипсов
    use_cases = [
        (6.25, 5.5, "UC1: Встраивание компонентов\nв приложение"),
        (6.25, 4.4, "UC2: Настройка и переключение тем\n(Light / Dark / High-Contrast)"),
        (6.25, 3.3, "UC3: Навигация с клавиатуры\nбез мыши (Tab, Стрелки, Esc)"),
        (6.25, 2.2, "UC4: Восприятие через экранные\nдикторы (WAI-ARIA)"),
        (6.25, 1.1, "UC5: Интерактивная отладка\nв Storybook витрине")
    ]

    for x, y, label in use_cases:
        ellipse = patches.Ellipse((x, y), 3.4, 0.8, ec="#2563eb", fc="#ffffff", lw=1.5)
        ax.add_patch(ellipse)
        ax.text(x, y, label, fontsize=9.5, ha='center', va='center', color="#0f172a")

    # Актёр 1: Фронтенд-разработчик
    # Голова
    head1 = patches.Circle((1.2, 5.2), 0.25, ec="#0f172a", fc="#ffffff", lw=1.8)
    ax.add_patch(head1)
    # Тело
    ax.plot([1.2, 1.2], [4.95, 4.3], color="#0f172a", lw=1.8)
    # Руки
    ax.plot([0.8, 1.6], [4.7, 4.7], color="#0f172a", lw=1.8)
    # Ноги
    ax.plot([1.2, 0.8], [4.3, 3.7], color="#0f172a", lw=1.8)
    ax.plot([1.2, 1.6], [4.3, 3.7], color="#0f172a", lw=1.8)
    ax.text(1.2, 3.4, "Фронтенд-\nразработчик", fontsize=10, fontweight='bold', ha='center', color="#0f172a")

    # Актёр 2: Конечный пользователь (в т.ч. с ОВЗ)
    # Голова
    head2 = patches.Circle((1.2, 2.1), 0.25, ec="#0f172a", fc="#ffffff", lw=1.8)
    ax.add_patch(head2)
    # Тело
    ax.plot([1.2, 1.2], [1.85, 1.2], color="#0f172a", lw=1.8)
    # Руки
    ax.plot([0.8, 1.6], [1.6, 1.6], color="#0f172a", lw=1.8)
    # Ноги
    ax.plot([1.2, 0.8], [1.2, 0.6], color="#0f172a", lw=1.8)
    ax.plot([1.2, 1.6], [1.2, 0.6], color="#0f172a", lw=1.8)
    ax.text(1.2, 0.3, "Пользователь\n(включая лиц с ОВЗ)", fontsize=10, fontweight='bold', ha='center', color="#0f172a")

    # Связи от Разработчика
    ax.annotate("", xy=(4.55, 5.5), xytext=(1.6, 4.8), arrowprops=dict(arrowstyle="-", color="#475569", lw=1.4))
    ax.annotate("", xy=(4.55, 4.5), xytext=(1.6, 4.6), arrowprops=dict(arrowstyle="-", color="#475569", lw=1.4))
    ax.annotate("", xy=(4.55, 1.2), xytext=(1.6, 4.4), arrowprops=dict(arrowstyle="-", color="#475569", lw=1.4))

    # Связи от Пользователя
    ax.annotate("", xy=(4.55, 4.3), xytext=(1.6, 1.8), arrowprops=dict(arrowstyle="-", color="#475569", lw=1.4))
    ax.annotate("", xy=(4.55, 3.3), xytext=(1.6, 1.7), arrowprops=dict(arrowstyle="-", color="#475569", lw=1.4))
    ax.annotate("", xy=(4.55, 2.2), xytext=(1.6, 1.6), arrowprops=dict(arrowstyle="-", color="#475569", lw=1.4))

    output_dir = os.path.join(os.path.dirname(__file__), "images")
    os.makedirs(output_dir, exist_ok=True)
    img_path = os.path.join(output_dir, "use_case_diagram.png")
    plt.tight_layout()
    plt.savefig(img_path, dpi=300, bbox_inches='tight')
    plt.close()
    print(f"Diagram saved to {img_path}")
    return img_path

if __name__ == "__main__":
    generate_use_case_diagram()
