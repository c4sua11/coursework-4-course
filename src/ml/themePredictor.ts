import * as tf from '@tensorflow/tfjs';
import { getContrastRatio, getRelativeLuminance, hexToRgb, RGB } from '../tokens/contrast';
import exportedModelRaw from './model/theme_a11y_model.json';
import type {
  AccessibilityClass,
  ColorPredictionResult,
  ExportedModelJson,
  GeneratedThemeResult,
} from './types';

const modelSpec = exportedModelRaw as unknown as ExportedModelJson;
const CLASS_NAMES: AccessibilityClass[] = ['FAIL', 'AA', 'AAA'];

// Матрицы симуляции дальтонизма (Viénot et al., 1999) — синхронно с ml/train_model.py
const PROTANOPIA_MATRIX = [
  [0.567, 0.433, 0.0],
  [0.558, 0.442, 0.0],
  [0.0, 0.242, 0.758],
];

const DEUTERANOPIA_MATRIX = [
  [0.625, 0.375, 0.0],
  [0.7, 0.3, 0.0],
  [0.0, 0.3, 0.7],
];

let cachedModel: tf.LayersModel | null = null;
let modelInitPromise: Promise<tf.LayersModel> | null = null;

/**
 * Построение и загрузка обученной модели TensorFlow.js из экспортированных весов Keras
 */
export async function getThemeA11yModel(): Promise<tf.LayersModel> {
  if (cachedModel) return cachedModel;
  if (modelInitPromise) return modelInitPromise;

  modelInitPromise = (async () => {
    await tf.ready();

    const model = tf.sequential({ name: modelSpec.modelName });
    modelSpec.layers.forEach((layerSpec, idx) => {
      const activation = layerSpec.activation === 'softmax' ? 'softmax' : 'relu';
      model.add(
        tf.layers.dense({
          name: `${layerSpec.name}_${idx}`,
          units: layerSpec.units,
          activation,
          inputShape: idx === 0 ? [modelSpec.inputDim] : undefined,
        })
      );
    });

    // Загружаем обученные веса (kernel, bias) в каждый Dense-слой
    modelSpec.layers.forEach((layerSpec, idx) => {
      const kernel = tf.tensor2d(layerSpec.kernel, layerSpec.kernelShape);
      const bias = tf.tensor1d(layerSpec.bias);
      model.layers[idx].setWeights([kernel, bias]);
      kernel.dispose();
      bias.dispose();
    });

    cachedModel = model;
    return model;
  })();

  return modelInitPromise;
}

export function getModelTestMetrics() {
  return modelSpec.testMetrics;
}

function rgbToHsv(rNorm: number, gNorm: number, bNorm: number): [number, number] {
  const max = Math.max(rNorm, gNorm, bNorm);
  const min = Math.min(rNorm, gNorm, bNorm);
  const delta = max - min;
  let hue = 0;

  if (delta > 1e-6) {
    if (max === rNorm) {
      hue = (((gNorm - bNorm) / delta) % 6 + 6) % 6 / 6;
    } else if (max === gNorm) {
      hue = ((bNorm - rNorm) / delta + 2) / 6;
    } else {
      hue = ((rNorm - gNorm) / delta + 4) / 6;
    }
  }
  const sat = max > 1e-6 ? delta / max : 0;
  return [hue, sat];
}

function simulateCvdRgb(rgb: RGB, matrix: number[][]): RGB {
  const rN = rgb.r / 255;
  const gN = rgb.g / 255;
  const bN = rgb.b / 255;
  const clampByte = (v: number) => Math.max(0, Math.min(255, Math.round(v * 255)));
  return {
    r: clampByte(rN * matrix[0][0] + gN * matrix[0][1] + bN * matrix[0][2]),
    g: clampByte(rN * matrix[1][0] + gN * matrix[1][1] + bN * matrix[1][2]),
    b: clampByte(rN * matrix[2][0] + gN * matrix[2][1] + bN * matrix[2][2]),
  };
}

function rgbToHex(rgb: RGB): string {
  const toHex = (n: number) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0');
  return `#${toHex(rgb.r)}${toHex(rgb.g)}${toHex(rgb.b)}`;
}

export function hexToHslComponents(hex: string): { h: number; s: number; l: number } {
  const { r, g, b } = hexToRgb(hex);
  const rN = r / 255;
  const gN = g / 255;
  const bN = b / 255;
  const max = Math.max(rN, gN, bN);
  const min = Math.min(rN, gN, bN);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case rN:
        h = (gN - bN) / d + (gN < bN ? 6 : 0);
        break;
      case gN:
        h = (bN - rN) / d + 2;
        break;
      default:
        h = (rN - gN) / d + 4;
        break;
    }
    h /= 6;
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
}

export function hslToHex(h: number, s: number, l: number): string {
  const sN = Math.max(0, Math.min(100, s)) / 100;
  const lN = Math.max(0, Math.min(100, l)) / 100;
  const c = (1 - Math.abs(2 * lN - 1)) * sN;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = lN - c / 2;

  let r = 0;
  let g = 0;
  let b = 0;
  const hNorm = ((h % 360) + 360) % 360;

  if (hNorm < 60) [r, g, b] = [c, x, 0];
  else if (hNorm < 120) [r, g, b] = [x, c, 0];
  else if (hNorm < 180) [r, g, b] = [0, c, x];
  else if (hNorm < 240) [r, g, b] = [0, x, c];
  else if (hNorm < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];

  return rgbToHex({
    r: (r + m) * 255,
    g: (g + m) * 255,
    b: (b + m) * 255,
  });
}

export function hexToCssHslTriplet(hex: string): string {
  const { h, s, l } = hexToHslComponents(hex);
  return `${h} ${s}% ${l}%`;
}

/**
 * Извлечение 11 признаков цветовой пары для входа нейросети
 */
export function extractColorPairFeatures(bgHex: string, fgHex: string): number[] {
  const bg = hexToRgb(bgHex);
  const fg = hexToRgb(fgHex);

  const bgR = bg.r / 255;
  const bgG = bg.g / 255;
  const bgB = bg.b / 255;
  const fgR = fg.r / 255;
  const fgG = fg.g / 255;
  const fgB = fg.b / 255;

  const bgLum = getRelativeLuminance(bg);
  const fgLum = getRelativeLuminance(fg);
  const absLumDiff = Math.abs(bgLum - fgLum);

  const [bgHue, bgSat] = rgbToHsv(bgR, bgG, bgB);
  const [fgHue, fgSat] = rgbToHsv(fgR, fgG, fgB);

  const rawHueDiff = Math.abs(bgHue - fgHue);
  const hueDiff = Math.min(rawHueDiff, 1.0 - rawHueDiff) * 2.0;
  const satDiff = Math.abs(bgSat - fgSat);

  return [bgR, bgG, bgB, fgR, fgG, fgB, bgLum, fgLum, absLumDiff, hueDiff, satDiff];
}

function buildPredictionResult(
  bgHex: string,
  fgHex: string,
  probs: [number, number, number]
): ColorPredictionResult {
  const maxIdx = probs[2] >= probs[1] && probs[2] >= probs[0] ? 2 : probs[1] >= probs[0] ? 1 : 0;
  const bgRgb = hexToRgb(bgHex);
  const fgRgb = hexToRgb(fgHex);

  const contrastNormal = getContrastRatio(bgHex, fgHex);
  const contrastProtanopia = getContrastRatio(
    rgbToHex(simulateCvdRgb(bgRgb, PROTANOPIA_MATRIX)),
    rgbToHex(simulateCvdRgb(fgRgb, PROTANOPIA_MATRIX))
  );
  const contrastDeuteranopia = getContrastRatio(
    rgbToHex(simulateCvdRgb(bgRgb, DEUTERANOPIA_MATRIX)),
    rgbToHex(simulateCvdRgb(fgRgb, DEUTERANOPIA_MATRIX))
  );

  return {
    label: CLASS_NAMES[maxIdx],
    probabilities: {
      FAIL: Number(probs[0].toFixed(4)),
      AA: Number(probs[1].toFixed(4)),
      AAA: Number(probs[2].toFixed(4)),
    },
    confidence: Number(probs[maxIdx].toFixed(4)),
    contrastNormal,
    contrastProtanopia,
    contrastDeuteranopia,
  };
}

/**
 * Классификация доступности цветовой пары с помощью нейросети TensorFlow.js
 */
export async function predictColorAccessibility(
  bgHex: string,
  fgHex: string
): Promise<ColorPredictionResult> {
  const model = await getThemeA11yModel();
  const features = extractColorPairFeatures(bgHex, fgHex);

  const probs = tf.tidy(() => {
    const input = tf.tensor2d([features], [1, modelSpec.inputDim]);
    const output = model.predict(input) as tf.Tensor;
    return Array.from(output.dataSync()) as [number, number, number];
  });

  return buildPredictionResult(bgHex, fgHex, probs);
}

/**
 * Генерация и оптимизация доступной палитры дизайн-токенов через пакетный инференс TensorFlow.js
 */
export async function generateAccessiblePaletteWithAI(
  brandHex: string,
  baseMode: 'light' | 'dark' | 'high-contrast',
  targetLevel: 'AA' | 'AAA' = 'AAA'
): Promise<GeneratedThemeResult> {
  const t0 = typeof performance !== 'undefined' ? performance.now() : Date.now();
  const model = await getThemeA11yModel();
  const { h, s } = hexToHslComponents(brandHex);
  const safeSat = Math.max(45, Math.min(95, s || 75));

  // Формируем базовую поверхность и текст с учётом выбранного режима
  const backgroundHex =
    baseMode === 'high-contrast'
      ? '#000000'
      : baseMode === 'dark'
        ? hslToHex(h, Math.min(35, safeSat * 0.4), 6)
        : hslToHex(h, Math.min(25, safeSat * 0.25), 99);

  const foregroundHex =
    baseMode === 'high-contrast'
      ? '#ffffff'
      : baseMode === 'dark'
        ? '#f1f5f9'
        : '#0f172a';

  // Генерируем кандидатов акцентного цвета (primary) и цвета текста на нём
  interface Candidate {
    primaryHex: string;
    fgHex: string;
  }
  const candidates: Candidate[] = [];

  const lightnessGrid =
    baseMode === 'high-contrast'
      ? [65, 72, 78, 82, 88]
      : baseMode === 'dark'
        ? [52, 58, 64, 70, 76, 40, 34]
        : [38, 42, 46, 50, 56, 30, 24];

  for (const l of lightnessGrid) {
    const pHex = hslToHex(h, baseMode === 'high-contrast' ? 100 : safeSat, l);
    candidates.push({ primaryHex: pHex, fgHex: '#ffffff' });
    candidates.push({ primaryHex: pHex, fgHex: '#020617' });
  }

  // Пакетный инференс кандидатов в TensorFlow.js
  const batchFeatures = candidates.map((c) => extractColorPairFeatures(c.primaryHex, c.fgHex));
  const batchProbs = tf.tidy(() => {
    const input = tf.tensor2d(batchFeatures, [candidates.length, modelSpec.inputDim]);
    const output = model.predict(input) as tf.Tensor;
    return Array.from(output.dataSync());
  });

  // Выбираем лучшего кандидата, удовлетворяющего целевому уровню (AA/AAA) и эстетике режима
  let bestCandidate = candidates[0];
  let bestProbs: [number, number, number] = [batchProbs[0], batchProbs[1], batchProbs[2]];
  let bestScore = -Infinity;

  candidates.forEach((cand, idx) => {
    const pFail = batchProbs[idx * 3];
    const pAA = batchProbs[idx * 3 + 1];
    const pAAA = batchProbs[idx * 3 + 2];

    const cr = getContrastRatio(cand.primaryHex, cand.fgHex);
    const passesTarget = targetLevel === 'AAA' ? cr >= 7.0 : cr >= 4.5;
    const targetProb = targetLevel === 'AAA' ? pAAA : pAAA * 0.9 + pAA;

    // Небольшой штраф за экстремально тёмные/белые кнопки в обычных темах, чтобы палитра оставалась цветной
    const { l } = hexToHslComponents(cand.primaryHex);
    const vibrancyBonus = baseMode === 'high-contrast' ? 0 : 1 - Math.abs(l - 48) / 100;
    const score = (passesTarget ? 10 : 0) + targetProb * 5 - pFail * 4 + vibrancyBonus * 0.6;

    if (score > bestScore) {
      bestScore = score;
      bestCandidate = cand;
      bestProbs = [pFail, pAA, pAAA];
    }
  });

  const surfaceProbs = tf.tidy(() => {
    const feat = extractColorPairFeatures(backgroundHex, foregroundHex);
    const input = tf.tensor2d([feat], [1, modelSpec.inputDim]);
    const output = model.predict(input) as tf.Tensor;
    return Array.from(output.dataSync()) as [number, number, number];
  });

  const cardHex =
    baseMode === 'high-contrast'
      ? '#0d0d0d'
      : baseMode === 'dark'
        ? hslToHex(h, Math.min(30, safeSat * 0.35), 9)
        : '#ffffff';

  const secondaryHex =
    baseMode === 'high-contrast'
      ? '#262626'
      : baseMode === 'dark'
        ? hslToHex(h, 24, 17)
        : hslToHex(h, 30, 95);

  const secondaryFgHex = baseMode === 'dark' || baseMode === 'high-contrast' ? '#f8fafc' : '#0f172a';
  const mutedFgHex =
    baseMode === 'high-contrast' ? '#e5e5e5' : baseMode === 'dark' ? '#94a3b8' : '#475569';
  const borderHex =
    baseMode === 'high-contrast'
      ? '#ffffff'
      : baseMode === 'dark'
        ? hslToHex(h, 20, 22)
        : hslToHex(h, 25, 86);

  const cssVariables: Record<string, string> = {
    '--background': hexToCssHslTriplet(backgroundHex),
    '--foreground': hexToCssHslTriplet(foregroundHex),
    '--card': hexToCssHslTriplet(cardHex),
    '--card-foreground': hexToCssHslTriplet(foregroundHex),
    '--popover': hexToCssHslTriplet(cardHex),
    '--popover-foreground': hexToCssHslTriplet(foregroundHex),
    '--primary': hexToCssHslTriplet(bestCandidate.primaryHex),
    '--primary-foreground': hexToCssHslTriplet(bestCandidate.fgHex),
    '--secondary': hexToCssHslTriplet(secondaryHex),
    '--secondary-foreground': hexToCssHslTriplet(secondaryFgHex),
    '--muted': hexToCssHslTriplet(secondaryHex),
    '--muted-foreground': hexToCssHslTriplet(mutedFgHex),
    '--accent': hexToCssHslTriplet(secondaryHex),
    '--accent-foreground': hexToCssHslTriplet(secondaryFgHex),
    '--border': hexToCssHslTriplet(borderHex),
    '--input': hexToCssHslTriplet(borderHex),
    '--ring': hexToCssHslTriplet(bestCandidate.primaryHex),
  };

  const t1 = typeof performance !== 'undefined' ? performance.now() : Date.now();

  return {
    brandHex,
    baseMode,
    targetLevel,
    primaryHex: bestCandidate.primaryHex,
    primaryForegroundHex: bestCandidate.fgHex,
    backgroundHex,
    foregroundHex,
    cssVariables,
    surfaceEvaluation: buildPredictionResult(backgroundHex, foregroundHex, surfaceProbs),
    primaryEvaluation: buildPredictionResult(bestCandidate.primaryHex, bestCandidate.fgHex, bestProbs),
    inferenceTimeMs: Number((t1 - t0).toFixed(2)),
  };
}

const MANAGED_CSS_VARS = [
  '--background',
  '--foreground',
  '--card',
  '--card-foreground',
  '--popover',
  '--popover-foreground',
  '--primary',
  '--primary-foreground',
  '--secondary',
  '--secondary-foreground',
  '--muted',
  '--muted-foreground',
  '--accent',
  '--accent-foreground',
  '--border',
  '--input',
  '--ring',
];

export function applyGeneratedThemeTokens(cssVariables: Record<string, string>): void {
  if (typeof document === 'undefined') return;
  const rootStyle = document.documentElement.style;
  Object.entries(cssVariables).forEach(([key, value]) => {
    rootStyle.setProperty(key, value);
  });
}

export function resetGeneratedThemeTokens(): void {
  if (typeof document === 'undefined') return;
  const rootStyle = document.documentElement.style;
  MANAGED_CSS_VARS.forEach((key) => {
    rootStyle.removeProperty(key);
  });
}
