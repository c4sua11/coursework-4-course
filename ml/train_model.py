import os
import json
import csv
import numpy as np
import matplotlib.pyplot as plt
import tensorflow as tf

# Фиксируем seed для воспроизводимости экспериментов
SEED = 42
np.random.seed(SEED)
tf.random.set_seed(SEED)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_ROOT = os.path.abspath(os.path.join(BASE_DIR, ".."))
DATA_DIR = os.path.join(BASE_DIR, "data")
ARTIFACTS_DIR = os.path.join(BASE_DIR, "artifacts")
EXPORT_MODEL_DIR = os.path.join(PROJECT_ROOT, "src", "ml", "model")
DOCS_IMAGES_DIR = os.path.join(PROJECT_ROOT, "docs", "images")

os.makedirs(DATA_DIR, exist_ok=True)
os.makedirs(ARTIFACTS_DIR, exist_ok=True)
os.makedirs(EXPORT_MODEL_DIR, exist_ok=True)
os.makedirs(DOCS_IMAGES_DIR, exist_ok=True)


def srgb_to_linear(c: np.ndarray) -> np.ndarray:
    return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)


def relative_luminance(rgb: np.ndarray) -> np.ndarray:
    lin = srgb_to_linear(rgb)
    return 0.2126 * lin[..., 0] + 0.7152 * lin[..., 1] + 0.0722 * lin[..., 2]


def contrast_ratio(l1: np.ndarray, l2: np.ndarray) -> np.ndarray:
    lighter = np.maximum(l1, l2)
    darker = np.minimum(l1, l2)
    return (lighter + 0.05) / (darker + 0.05)


# Матрицы симуляции нарушений цветового зрения (Viénot et al., 1999 / Machado sRGB)
PROTANOPIA_MATRIX = np.array([
    [0.567, 0.433, 0.000],
    [0.558, 0.442, 0.000],
    [0.000, 0.242, 0.758],
], dtype=np.float32)

DEUTERANOPIA_MATRIX = np.array([
    [0.625, 0.375, 0.000],
    [0.700, 0.300, 0.000],
    [0.000, 0.300, 0.700],
], dtype=np.float32)


def simulate_cvd(rgb: np.ndarray, matrix: np.ndarray) -> np.ndarray:
    return np.clip(rgb @ matrix.T, 0.0, 1.0)


def compute_hue_saturation(rgb: np.ndarray):
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    c_max = np.max(rgb, axis=-1)
    c_min = np.min(rgb, axis=-1)
    delta = c_max - c_min

    hue = np.zeros_like(c_max)
    mask = delta > 1e-6
    r_mask = mask & (c_max == r)
    g_mask = mask & (c_max == g)
    b_mask = mask & (c_max == b)

    hue[r_mask] = (((g[r_mask] - b[r_mask]) / delta[r_mask]) % 6) / 6.0
    hue[g_mask] = (((b[g_mask] - r[g_mask]) / delta[g_mask]) + 2.0) / 6.0
    hue[b_mask] = (((r[b_mask] - g[b_mask]) / delta[b_mask]) + 4.0) / 6.0

    sat = np.where(c_max > 1e-6, delta / c_max, 0.0)
    return hue, sat


def generate_dataset(num_samples: int = 3600):
    """Генерация сбалансированного датасета цветовых пар UI с имитацией дальтонизма."""
    rng = np.random.default_rng(SEED)

    # Смесь реалистичных UI-цветов (светлые/тёмные фоны + произвольные пары)
    n_ui = int(num_samples * 0.65)
    n_rand = num_samples - n_ui

    # Реалистичные UI фоны (очень светлые или очень тёмные) и тексты/акценты
    bg_ui = np.vstack([
        rng.uniform(0.82, 1.0, size=(n_ui // 2, 3)),   # Light surfaces
        rng.uniform(0.0, 0.22, size=(n_ui - n_ui // 2, 3)),  # Dark surfaces
    ])
    fg_ui = rng.uniform(0.0, 1.0, size=(n_ui, 3))

    bg_rand = rng.uniform(0.0, 1.0, size=(n_rand, 3))
    fg_rand = rng.uniform(0.0, 1.0, size=(n_rand, 3))

    bg_rgb = np.vstack([bg_ui, bg_rand]).astype(np.float32)
    fg_rgb = np.vstack([fg_ui, fg_rand]).astype(np.float32)

    # Перемешиваем выборку
    perm = rng.permutation(num_samples)
    bg_rgb = bg_rgb[perm]
    fg_rgb = fg_rgb[perm]

    bg_lum = relative_luminance(bg_rgb)
    fg_lum = relative_luminance(fg_rgb)
    cr_normal = contrast_ratio(bg_lum, fg_lum)

    bg_prot = simulate_cvd(bg_rgb, PROTANOPIA_MATRIX)
    fg_prot = simulate_cvd(fg_rgb, PROTANOPIA_MATRIX)
    cr_prot = contrast_ratio(relative_luminance(bg_prot), relative_luminance(fg_prot))

    bg_deut = simulate_cvd(bg_rgb, DEUTERANOPIA_MATRIX)
    fg_deut = simulate_cvd(fg_rgb, DEUTERANOPIA_MATRIX)
    cr_deut = contrast_ratio(relative_luminance(bg_deut), relative_luminance(fg_deut))

    bg_hue, bg_sat = compute_hue_saturation(bg_rgb)
    fg_hue, fg_sat = compute_hue_saturation(fg_rgb)
    hue_diff = np.abs(bg_hue - fg_hue)
    hue_diff = np.minimum(hue_diff, 1.0 - hue_diff) * 2.0  # [0, 1]

    # Классы доступности с учётом WCAG 2.2 и устойчивости к нарушениям цветового зрения:
    # 2 (AAA): cr_normal >= 7.0 и min(cr_prot, cr_deut) >= 4.5
    # 1 (AA):  cr_normal >= 4.5 и min(cr_prot, cr_deut) >= 3.0 (но не AAA)
    # 0 (FAIL): всё остальное
    min_cvd_cr = np.minimum(cr_prot, cr_deut)
    labels = np.zeros(num_samples, dtype=np.int32)
    aa_mask = (cr_normal >= 4.5) & (min_cvd_cr >= 3.0)
    aaa_mask = (cr_normal >= 7.0) & (min_cvd_cr >= 4.5)
    labels[aa_mask] = 1
    labels[aaa_mask] = 2

    # Признаки X (10 признаков, все нормализованы примерно в [0, 1]):
    # bg_r, bg_g, bg_b, fg_r, fg_g, fg_b, bg_lum, fg_lum, abs_lum_diff, hue_diff, sat_diff
    abs_lum_diff = np.abs(bg_lum - fg_lum)
    sat_diff = np.abs(bg_sat - fg_sat)
    X = np.column_stack([
        bg_rgb[:, 0], bg_rgb[:, 1], bg_rgb[:, 2],
        fg_rgb[:, 0], fg_rgb[:, 1], fg_rgb[:, 2],
        bg_lum, fg_lum, abs_lum_diff, hue_diff, sat_diff
    ]).astype(np.float32)

    # Сохраняем CSV-датасет для прозрачности и воспроизводимости
    csv_path = os.path.join(DATA_DIR, "color_accessibility_dataset.csv")
    headers = [
        "bg_r", "bg_g", "bg_b", "fg_r", "fg_g", "fg_b",
        "bg_lum", "fg_lum", "abs_lum_diff", "hue_diff", "sat_diff",
        "cr_normal", "cr_protanopia", "cr_deuteranopia", "label"
    ]
    with open(csv_path, "w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerow(headers)
        for i in range(num_samples):
            row = [
                *[f"{v:.5f}" for v in X[i]],
                f"{cr_normal[i]:.3f}",
                f"{cr_prot[i]:.3f}",
                f"{cr_deut[i]:.3f}",
                int(labels[i]),
            ]
            writer.writerow(row)

    print(f"Dataset saved to {csv_path} ({num_samples} rows)")
    unique, counts = np.unique(labels, return_counts=True)
    print("Class distribution (0=FAIL, 1=AA, 2=AAA):", dict(zip(unique.tolist(), counts.tolist())))
    return X, labels


def compute_metrics(y_true: np.ndarray, y_pred: np.ndarray, num_classes: int = 3):
    cm = np.zeros((num_classes, num_classes), dtype=int)
    for t, p in zip(y_true, y_pred):
        cm[t, p] += 1

    acc = float(np.mean(y_true == y_pred))
    precisions, recalls, f1s = [], [], []
    for c in range(num_classes):
        tp = cm[c, c]
        fp = np.sum(cm[:, c]) - tp
        fn = np.sum(cm[c, :]) - tp
        prec = tp / (tp + fp) if (tp + fp) > 0 else 0.0
        rec = tp / (tp + fn) if (tp + fn) > 0 else 0.0
        f1 = (2 * prec * rec / (prec + rec)) if (prec + rec) > 0 else 0.0
        precisions.append(prec)
        recalls.append(rec)
        f1s.append(f1)

    return {
        "accuracy": round(acc, 4),
        "precision_macro": round(float(np.mean(precisions)), 4),
        "recall_macro": round(float(np.mean(recalls)), 4),
        "f1_macro": round(float(np.mean(f1s)), 4),
        "per_class_f1": [round(float(x), 4) for x in f1s],
        "confusion_matrix": cm.tolist(),
    }


def build_and_train():
    X, y = generate_dataset(3600)

    # Разбиение train / val / test: 70% / 15% / 15%
    n = len(X)
    n_train = int(n * 0.70)
    n_val = int(n * 0.15)

    X_train, y_train = X[:n_train], y[:n_train]
    X_val, y_val = X[n_train:n_train + n_val], y[n_train:n_train + n_val]
    X_test, y_test = X[n_train + n_val:], y[n_train + n_val:]

    # Модель 1 (Baseline): Линейный классификатор (Softmax Regression)
    baseline = tf.keras.Sequential([
        tf.keras.layers.Input(shape=(11,)),
        tf.keras.layers.Dense(3, activation="softmax")
    ], name="baseline_linear")
    baseline.compile(
        optimizer=tf.keras.optimizers.Adam(learning_rate=0.01),
        loss="sparse_categorical_crossentropy",
        metrics=["accuracy"]
    )
    baseline.fit(X_train, y_train, validation_data=(X_val, y_val), epochs=30, batch_size=64, verbose=0)
    y_pred_base = np.argmax(baseline.predict(X_test, verbose=0), axis=1)
    metrics_base = compute_metrics(y_test, y_pred_base)
    print("Baseline Linear Metrics:", metrics_base)

    # Модель 2 (Shallow MLP): 1 скрытый слой (16 нейронов)
    shallow = tf.keras.Sequential([
        tf.keras.layers.Input(shape=(11,)),
        tf.keras.layers.Dense(16, activation="relu"),
        tf.keras.layers.Dense(3, activation="softmax")
    ], name="shallow_mlp")
    shallow.compile(
        optimizer=tf.keras.optimizers.Adam(learning_rate=0.005),
        loss="sparse_categorical_crossentropy",
        metrics=["accuracy"]
    )
    shallow.fit(X_train, y_train, validation_data=(X_val, y_val), epochs=35, batch_size=64, verbose=0)
    y_pred_shallow = np.argmax(shallow.predict(X_test, verbose=0), axis=1)
    metrics_shallow = compute_metrics(y_test, y_pred_shallow)
    print("Shallow MLP Metrics:", metrics_shallow)

    # Модель 3 (Основная, выбрана): Deep MLP (32 -> 16 -> 3) с Dropout
    model = tf.keras.Sequential([
        tf.keras.layers.Input(shape=(11,)),
        tf.keras.layers.Dense(32, activation="relu", name="dense_1"),
        tf.keras.layers.Dropout(0.1, name="dropout_1"),
        tf.keras.layers.Dense(16, activation="relu", name="dense_2"),
        tf.keras.layers.Dense(3, activation="softmax", name="output"),
    ], name="theme_a11y_mlp")

    model.compile(
        optimizer=tf.keras.optimizers.Adam(learning_rate=0.004),
        loss="sparse_categorical_crossentropy",
        metrics=["accuracy"]
    )

    history = model.fit(
        X_train, y_train,
        validation_data=(X_val, y_val),
        epochs=55,
        batch_size=64,
        verbose=0
    )

    y_pred_main = np.argmax(model.predict(X_test, verbose=0), axis=1)
    metrics_main = compute_metrics(y_test, y_pred_main)
    print("Main Deep MLP Metrics:", metrics_main)

    # Экспорт весов в формат JSON для прямой загрузки в TensorFlow.js
    layers_export = []
    for layer in model.layers:
        if isinstance(layer, tf.keras.layers.Dense):
            w, b = layer.get_weights()
            layers_export.append({
                "name": layer.name,
                "units": int(layer.units),
                "activation": layer.activation.__name__,
                "kernelShape": list(w.shape),
                "kernel": w.flatten().tolist(),
                "biasShape": list(b.shape),
                "bias": b.flatten().tolist(),
            })

    model_json_path = os.path.join(EXPORT_MODEL_DIR, "theme_a11y_model.json")
    with open(model_json_path, "w", encoding="utf-8") as f:
        json.dump({
            "modelName": "theme_a11y_mlp",
            "inputDim": 11,
            "classNames": ["FAIL", "AA", "AAA"],
            "layers": layers_export,
            "testMetrics": metrics_main,
        }, f, ensure_ascii=False)
    print(f"Exported TF.js weights to {model_json_path}")

    # Сохраняем полный отчёт метрик
    all_metrics = {
        "dataset": {
            "total": n,
            "train": len(X_train),
            "val": len(X_val),
            "test": len(X_test),
            "features": 11,
        },
        "models": {
            "baseline_linear": metrics_base,
            "shallow_mlp": metrics_shallow,
            "deep_mlp": metrics_main,
        },
        "history": {
            "loss": [round(float(x), 4) for x in history.history["loss"]],
            "val_loss": [round(float(x), 4) for x in history.history["val_loss"]],
            "accuracy": [round(float(x), 4) for x in history.history["accuracy"]],
            "val_accuracy": [round(float(x), 4) for x in history.history["val_accuracy"]],
        }
    }
    metrics_path = os.path.join(ARTIFACTS_DIR, "metrics.json")
    with open(metrics_path, "w", encoding="utf-8") as f:
        json.dump(all_metrics, f, indent=2, ensure_ascii=False)

    # График 1: Кривые обучения (Loss и Accuracy)
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(11, 4.8), dpi=300)
    epochs_range = range(1, len(history.history["loss"]) + 1)

    ax1.plot(epochs_range, history.history["loss"], label="Train Loss", color="#2563eb", lw=2)
    ax1.plot(epochs_range, history.history["val_loss"], label="Validation Loss", color="#f59e0b", lw=2, ls="--")
    ax1.set_title("Функция потерь (Categorical Cross-Entropy)", fontsize=10, fontweight="bold")
    ax1.set_xlabel("Эпоха обучения", fontsize=9)
    ax1.set_ylabel("Loss", fontsize=9)
    ax1.legend(fontsize=8.5)
    ax1.grid(alpha=0.4, ls="--")

    ax2.plot(epochs_range, history.history["accuracy"], label="Train Accuracy", color="#16a34a", lw=2)
    ax2.plot(epochs_range, history.history["val_accuracy"], label="Validation Accuracy", color="#7c3aed", lw=2, ls="--")
    ax2.set_title("Точность классификации (Accuracy)", fontsize=10, fontweight="bold")
    ax2.set_xlabel("Эпоха обучения", fontsize=9)
    ax2.set_ylabel("Accuracy", fontsize=9)
    ax2.legend(fontsize=8.5)
    ax2.grid(alpha=0.4, ls="--")

    plt.tight_layout()
    curves_path = os.path.join(DOCS_IMAGES_DIR, "ml_training_curves.png")
    plt.savefig(curves_path, dpi=300, bbox_inches="tight")
    plt.close()
    print(f"Saved training curves to {curves_path}")

    # График 2: Матрица ошибок + Сравнение моделей
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(11, 4.8), dpi=300)
    cm = np.array(metrics_main["confusion_matrix"])
    class_labels = ["FAIL (<AA)", "WCAG AA", "WCAG AAA"]

    im = ax1.imshow(cm, cmap="Blues")
    ax1.set_xticks(range(3))
    ax1.set_yticks(range(3))
    ax1.set_xticklabels(class_labels, fontsize=8.5)
    ax1.set_yticklabels(class_labels, fontsize=8.5)
    ax1.set_xlabel("Предсказанный класс", fontsize=9, fontweight="bold")
    ax1.set_ylabel("Истинный класс", fontsize=9, fontweight="bold")
    ax1.set_title(f"Матрица ошибок (Test N={len(X_test)}, Acc={metrics_main['accuracy']*100:.1f}%)", fontsize=9.5, fontweight="bold")

    thresh = cm.max() / 2.0
    for i in range(3):
        for j in range(3):
            ax1.text(j, i, str(cm[i, j]), ha="center", va="center",
                     color="white" if cm[i, j] > thresh else "#0f172a", fontsize=10, fontweight="bold")

    model_names = ["Linear\nBaseline", "Shallow MLP\n(16)", "Deep MLP\n(32-16, Выбрана)"]
    accs = [metrics_base["accuracy"] * 100, metrics_shallow["accuracy"] * 100, metrics_main["accuracy"] * 100]
    f1s = [metrics_base["f1_macro"] * 100, metrics_shallow["f1_macro"] * 100, metrics_main["f1_macro"] * 100]

    x_pos = np.arange(len(model_names))
    w = 0.34
    ax2.bar(x_pos - w/2, accs, w, label="Accuracy (%)", color="#2563eb")
    ax2.bar(x_pos + w/2, f1s, w, label="Macro F1 (%)", color="#10b981")
    ax2.set_xticks(x_pos)
    ax2.set_xticklabels(model_names, fontsize=8.5)
    ax2.set_ylim(0, 112)
    ax2.set_ylabel("Метрика (%)", fontsize=9, fontweight="bold")
    ax2.set_title("Сравнение ML-архитектур на тестовой выборке", fontsize=9.5, fontweight="bold")
    ax2.legend(fontsize=8)
    ax2.grid(axis="y", ls="--", alpha=0.4)
    for i, (a, f_val) in enumerate(zip(accs, f1s)):
        ax2.text(i - w/2, a + 1.5, f"{a:.1f}%", ha="center", fontsize=7.5, fontweight="bold")
        ax2.text(i + w/2, f_val + 1.5, f"{f_val:.1f}%", ha="center", fontsize=7.5, fontweight="bold")

    plt.tight_layout()
    cm_path = os.path.join(DOCS_IMAGES_DIR, "ml_confusion_matrix.png")
    plt.savefig(cm_path, dpi=300, bbox_inches="tight")
    plt.close()
    print(f"Saved confusion matrix & comparison to {cm_path}")


if __name__ == "__main__":
    build_and_train()
