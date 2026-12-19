export type AccessibilityClass = 'FAIL' | 'AA' | 'AAA';

export interface ColorPredictionResult {
  label: AccessibilityClass;
  probabilities: {
    FAIL: number;
    AA: number;
    AAA: number;
  };
  confidence: number;
  contrastNormal: number;
  contrastProtanopia: number;
  contrastDeuteranopia: number;
}

export interface GeneratedThemeResult {
  brandHex: string;
  baseMode: 'light' | 'dark' | 'high-contrast';
  targetLevel: 'AA' | 'AAA';
  primaryHex: string;
  primaryForegroundHex: string;
  backgroundHex: string;
  foregroundHex: string;
  /** CSS Custom Properties в формате HSL-триплетов Tailwind ("H S% L%") */
  cssVariables: Record<string, string>;
  /** Оценка пары фон/текст нейросетью */
  surfaceEvaluation: ColorPredictionResult;
  /** Оценка пары кнопка(акцент)/текст кнопки нейросетью */
  primaryEvaluation: ColorPredictionResult;
  inferenceTimeMs: number;
}

export interface ExportedLayerSpec {
  name: string;
  units: number;
  activation: string;
  kernelShape: [number, number];
  kernel: number[];
  biasShape: [number];
  bias: number[];
}

export interface ExportedModelJson {
  modelName: string;
  inputDim: number;
  classNames: AccessibilityClass[];
  layers: ExportedLayerSpec[];
  testMetrics: {
    accuracy: number;
    precision_macro: number;
    recall_macro: number;
    f1_macro: number;
    per_class_f1: number[];
    confusion_matrix: number[][];
  };
}
