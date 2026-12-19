import { describe, it, expect } from 'vitest';
import {
  extractColorPairFeatures,
  generateAccessiblePaletteWithAI,
  getModelTestMetrics,
  predictColorAccessibility,
} from './themePredictor';

describe('ML Module: TensorFlow.js Theme & Accessibility Predictor', () => {
  it('loads exported test metrics from training pipeline', () => {
    const metrics = getModelTestMetrics();
    expect(metrics.accuracy).toBeGreaterThanOrEqual(0.9);
    expect(metrics.f1_macro).toBeGreaterThanOrEqual(0.9);
    expect(metrics.confusion_matrix).toHaveLength(3);
  });

  it('extracts 11 normalized features for a color pair', () => {
    const features = extractColorPairFeatures('#000000', '#ffffff');
    expect(features).toHaveLength(11);
    expect(features[6]).toBeCloseTo(0, 4); // bg_lum
    expect(features[7]).toBeCloseTo(1, 4); // fg_lum
    expect(features[8]).toBeCloseTo(1, 4); // abs_lum_diff
  });

  it('predicts AAA for black/white and FAIL for low-contrast pair via TensorFlow.js', async () => {
    const aaaPred = await predictColorAccessibility('#000000', '#ffffff');
    expect(aaaPred.label).toBe('AAA');
    expect(aaaPred.contrastNormal).toBe(21);
    expect(aaaPred.probabilities.AAA).toBeGreaterThan(0.8);

    const failPred = await predictColorAccessibility('#ffffff', '#e5e7eb');
    expect(failPred.label).toBe('FAIL');
    expect(failPred.contrastNormal).toBeLessThan(2);
    expect(failPred.probabilities.FAIL).toBeGreaterThan(0.8);
  });

  it('generates and verifies accessible AAA palette for arbitrary brand hex', async () => {
    const result = await generateAccessiblePaletteWithAI('#3b82f6', 'light', 'AAA');
    expect(result.primaryEvaluation.contrastNormal).toBeGreaterThanOrEqual(7.0);
    expect(result.surfaceEvaluation.contrastNormal).toBeGreaterThanOrEqual(7.0);
    expect(result.cssVariables['--primary']).toBeTruthy();
    expect(result.cssVariables['--background']).toBeTruthy();
  });
});
