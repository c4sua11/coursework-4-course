import React, { useId, useState } from 'react';
import {
  applyGeneratedThemeTokens,
  generateAccessiblePaletteWithAI,
  getModelTestMetrics,
  resetGeneratedThemeTokens,
  type GeneratedThemeResult,
} from '../../ml';
import { useTheme } from '../../theme';
import { cn } from '../../lib/utils';
import { Alert } from '../Alert';
import { Button } from '../Button';
import { Input } from '../Input';
import { Select } from '../Select';
import type { AIThemeAssistantProps } from './types';

const PRESET_BRAND_COLORS = [
  { hex: '#2563eb', name: 'Синий (бренд)' },
  { hex: '#7c3aed', name: 'Фиолетовый' },
  { hex: '#059669', name: 'Изумрудный' },
  { hex: '#dc2626', name: 'Красный' },
  { hex: '#d97706', name: 'Янтарный' },
];

const HEX_PATTERN = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

export const AIThemeAssistant: React.FC<AIThemeAssistantProps> = ({
  defaultBrandHex = '#2563eb',
  defaultBaseMode = 'light',
  defaultTargetLevel = 'AAA',
  autoApply = true,
  onThemeGenerated,
  className,
}) => {
  const colorPickerId = useId();
  const { setTheme } = useTheme();
  const modelMetrics = getModelTestMetrics();

  const [brandHex, setBrandHex] = useState<string>(defaultBrandHex);
  const [hexInput, setHexInput] = useState<string>(defaultBrandHex);
  const [hexError, setHexError] = useState<string>('');
  const [baseMode, setBaseMode] = useState<'light' | 'dark' | 'high-contrast'>(defaultBaseMode);
  const [targetLevel, setTargetLevel] = useState<'AA' | 'AAA'>(defaultTargetLevel);

  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [isApplied, setIsApplied] = useState<boolean>(false);
  const [result, setResult] = useState<GeneratedThemeResult | null>(null);
  const [statusMessage, setStatusMessage] = useState<string>('');

  const handleHexInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setHexInput(val);
    if (HEX_PATTERN.test(val.trim())) {
      setHexError('');
      setBrandHex(val.trim());
    } else {
      setHexError('Введите корректный HEX-цвет (например, #2563eb)');
    }
  };

  const handleColorPickerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setBrandHex(val);
    setHexInput(val);
    setHexError('');
  };

  const handlePresetClick = (hex: string) => {
    setBrandHex(hex);
    setHexInput(hex);
    setHexError('');
  };

  const handleGenerate = async () => {
    if (!HEX_PATTERN.test(brandHex)) {
      setHexError('Введите корректный HEX-цвет (например, #2563eb)');
      return;
    }

    setIsGenerating(true);
    setStatusMessage('');
    try {
      const generated = await generateAccessiblePaletteWithAI(brandHex, baseMode, targetLevel);
      setResult(generated);
      onThemeGenerated?.(generated);

      if (autoApply) {
        setTheme(baseMode);
        applyGeneratedThemeTokens(generated.cssVariables);
        setIsApplied(true);
        setStatusMessage(
          `Тема сгенерирована нейросетью за ${generated.inferenceTimeMs} мс и применена (уровень акцента: ${generated.primaryEvaluation.label}).`
        );
      } else {
        setStatusMessage(
          `Палитра оценена нейросетью за ${generated.inferenceTimeMs} мс (уровень акцента: ${generated.primaryEvaluation.label}).`
        );
      }
    } finally {
      setIsGenerating(false);
    }
  };

  const handleApplyManually = () => {
    if (!result) return;
    setTheme(result.baseMode);
    applyGeneratedThemeTokens(result.cssVariables);
    setIsApplied(true);
    setStatusMessage('Сгенерированная ИИ-тема применена ко всем компонентам.');
  };

  const handleReset = () => {
    resetGeneratedThemeTokens();
    setIsApplied(false);
    setStatusMessage('Пользовательская ИИ-тема сброшена к стандартным токенам.');
  };

  return (
    <section
      aria-labelledby="ai-theme-assistant-heading"
      className={cn(
        'rounded-lg border border-border bg-card p-6 text-card-foreground shadow-sm',
        className
      )}
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between border-b border-border pb-4 mb-5">
        <div>
          <h2 id="ai-theme-assistant-heading" className="text-xl font-bold tracking-tight">
            ИИ-ассистент тем и доступности (TensorFlow.js)
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Обученная нейросеть MLP (32→16→3) оценивает читаемость палитры с учётом WCAG 2.2 и симуляции дальтонизма.
          </p>
        </div>
        <div className="text-xs font-mono px-3 py-1.5 rounded border border-border bg-muted text-muted-foreground shrink-0">
          Accuracy: <span className="font-bold text-foreground">{(modelMetrics.accuracy * 100).toFixed(1)}%</span>
          {' · '}F1: <span className="font-bold text-foreground">{(modelMetrics.f1_macro * 100).toFixed(1)}%</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
        <div className="space-y-2">
          <div className="flex items-end gap-2">
            <div className="flex-1">
              <Input
                label="Цвет бренда (HEX)"
                value={hexInput}
                onChange={handleHexInputChange}
                error={hexError}
                placeholder="#2563eb"
              />
            </div>
            <div className="flex flex-col items-center pb-0.5">
              <label htmlFor={colorPickerId} className="sr-only">
                Выбор цвета в палитре
              </label>
              <input
                id={colorPickerId}
                type="color"
                value={HEX_PATTERN.test(brandHex) ? brandHex : '#2563eb'}
                onChange={handleColorPickerChange}
                className="h-10 w-10 cursor-pointer rounded border border-border bg-background p-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Быстрый выбор цвета">
            {PRESET_BRAND_COLORS.map((preset) => (
              <button
                key={preset.hex}
                type="button"
                onClick={() => handlePresetClick(preset.hex)}
                aria-label={`Выбрать цвет: ${preset.name}`}
                className={cn(
                  'h-6 w-6 rounded-full border-2 transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
                  brandHex.toLowerCase() === preset.hex ? 'border-foreground scale-110' : 'border-border'
                )}
                style={{ backgroundColor: preset.hex }}
              />
            ))}
          </div>
        </div>

        <Select
          label="Базовый режим темы"
          value={baseMode}
          onChange={(val) => setBaseMode(val as 'light' | 'dark' | 'high-contrast')}
          options={[
            { value: 'light', label: 'Светлая (Light)' },
            { value: 'dark', label: 'Тёмная (Dark)' },
            { value: 'high-contrast', label: 'Высококонтрастная (High-Contrast)' },
          ]}
        />

        <Select
          label="Целевой стандарт WCAG"
          value={targetLevel}
          onChange={(val) => setTargetLevel(val as 'AA' | 'AAA')}
          options={[
            { value: 'AAA', label: 'WCAG AAA (контраст >= 7.0:1)' },
            { value: 'AA', label: 'WCAG AA (контраст >= 4.5:1)' },
          ]}
        />
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-5">
        <Button onClick={handleGenerate} isLoading={isGenerating}>
          Подобрать и оценить ИИ
        </Button>

        {result && !autoApply && (
          <Button variant="secondary" onClick={handleApplyManually}>
            Применить тему
          </Button>
        )}

        {isApplied && (
          <Button variant="outline" onClick={handleReset}>
            Сбросить ИИ-тему
          </Button>
        )}
      </div>

      {statusMessage && (
        <Alert status="success" title="Результат работы TensorFlow.js" className="mb-4">
          {statusMessage}
        </Alert>
      )}

      {result && (
        <div
          className="rounded-md border border-border bg-muted/40 p-4 space-y-4"
          aria-live="polite"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded border border-border bg-card p-3 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Акцент и текст кнопки
                </span>
                <span className="px-2 py-0.5 text-xs font-bold rounded bg-primary text-primary-foreground">
                  Класс: {result.primaryEvaluation.label} ({(result.primaryEvaluation.confidence * 100).toFixed(1)}%)
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono">
                <span
                  className="inline-block w-4 h-4 rounded border border-border"
                  style={{ backgroundColor: result.primaryHex }}
                  aria-hidden="true"
                />
                <span>Фон: {result.primaryHex}</span>
                <span>· Текст: {result.primaryForegroundHex}</span>
              </div>
              <div className="text-xs text-muted-foreground">
                Контраст: <strong className="text-foreground">{result.primaryEvaluation.contrastNormal}:1</strong>
                {' · '}Протанопия: <strong className="text-foreground">{result.primaryEvaluation.contrastProtanopia}:1</strong>
                {' · '}Дейтеранопия: <strong className="text-foreground">{result.primaryEvaluation.contrastDeuteranopia}:1</strong>
              </div>
            </div>

            <div className="rounded border border-border bg-card p-3 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Поверхность и основной текст
                </span>
                <span className="px-2 py-0.5 text-xs font-bold rounded border border-border bg-secondary text-secondary-foreground">
                  Класс: {result.surfaceEvaluation.label} ({(result.surfaceEvaluation.confidence * 100).toFixed(1)}%)
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono">
                <span
                  className="inline-block w-4 h-4 rounded border border-border"
                  style={{ backgroundColor: result.backgroundHex }}
                  aria-hidden="true"
                />
                <span>Фон: {result.backgroundHex}</span>
                <span>· Текст: {result.foregroundHex}</span>
              </div>
              <div className="text-xs text-muted-foreground">
                Вероятности Softmax: AAA {(result.primaryEvaluation.probabilities.AAA * 100).toFixed(1)}%
                {' · '}AA {(result.primaryEvaluation.probabilities.AA * 100).toFixed(1)}%
                {' · '}FAIL {(result.primaryEvaluation.probabilities.FAIL * 100).toFixed(1)}%
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
