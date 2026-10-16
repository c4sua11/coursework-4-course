import { describe, it, expect } from 'vitest';
import {
  getContrastRatio,
  checkWcagAA,
  checkWcagAAA,
  getRelativeLuminance,
  hexToRgb,
} from './contrast';
import { lightTokens, darkTokens, highContrastTokens } from './tokens';

describe('Контрастность и соответствие стандарту WCAG 2.1', () => {
  describe('Математический расчет формулы W3C', () => {
    it('рассчитывает относительную яркость чистого черного и белого', () => {
      const white = hexToRgb('#ffffff');
      const black = hexToRgb('#000000');

      expect(getRelativeLuminance(white)).toBe(1);
      expect(getRelativeLuminance(black)).toBe(0);
    });

    it('дает максимальный контраст 21:1 для черного и белого', () => {
      const ratio = getContrastRatio('#ffffff', '#000000');
      expect(ratio).toBe(21);
    });

    it('дает минимальный контраст 1:1 для одинаковых цветов', () => {
      const ratio = getContrastRatio('#3b82f6', '#3b82f6');
      expect(ratio).toBe(1);
    });
  });

  describe('Светлая тема (Light Theme) — соответствие WCAG AA (>= 4.5:1)', () => {
    it('основной текст на фоне соответствует WCAG AA и AAA', () => {
      const ratio = getContrastRatio(lightTokens.colors.background, lightTokens.colors.foreground);
      expect(ratio).toBeGreaterThanOrEqual(7.0); // > 15:1
      expect(checkWcagAA(ratio)).toBe(true);
      expect(checkWcagAAA(ratio)).toBe(true);
    });

    it('кнопка Primary соответствует WCAG AA (>= 4.5:1)', () => {
      const ratio = getContrastRatio(lightTokens.colors.primary, lightTokens.colors.primaryForeground);
      expect(ratio).toBeGreaterThanOrEqual(4.5);
      expect(checkWcagAA(ratio)).toBe(true);
    });

    it('кнопка Destructive соответствует WCAG AA (>= 4.5:1)', () => {
      const ratio = getContrastRatio(lightTokens.colors.destructive, lightTokens.colors.destructiveForeground);
      expect(ratio).toBeGreaterThanOrEqual(4.5);
      expect(checkWcagAA(ratio)).toBe(true);
    });

    it('статус Success соответствует WCAG AA (>= 4.5:1)', () => {
      const ratio = getContrastRatio(lightTokens.colors.success, lightTokens.colors.successForeground);
      expect(ratio).toBeGreaterThanOrEqual(4.5);
      expect(checkWcagAA(ratio)).toBe(true);
    });

    it('статус Warning соответствует WCAG AA (>= 4.5:1)', () => {
      const ratio = getContrastRatio(lightTokens.colors.warning, lightTokens.colors.warningForeground);
      expect(ratio).toBeGreaterThanOrEqual(4.5);
      expect(checkWcagAA(ratio)).toBe(true);
    });
  });

  describe('Тёмная тема (Dark Theme) — соответствие WCAG AA (>= 4.5:1)', () => {
    it('основной текст на тёмном фоне соответствует WCAG AA и AAA', () => {
      const ratio = getContrastRatio(darkTokens.colors.background, darkTokens.colors.foreground);
      expect(ratio).toBeGreaterThanOrEqual(7.0);
      expect(checkWcagAA(ratio)).toBe(true);
      expect(checkWcagAAA(ratio)).toBe(true);
    });

    it('кнопка Primary соответствует WCAG AA (>= 4.5:1)', () => {
      const ratio = getContrastRatio(darkTokens.colors.primary, darkTokens.colors.primaryForeground);
      expect(ratio).toBeGreaterThanOrEqual(4.5);
      expect(checkWcagAA(ratio)).toBe(true);
    });

    it('кнопка Destructive соответствует WCAG AA (>= 4.5:1)', () => {
      const ratio = getContrastRatio(darkTokens.colors.destructive, darkTokens.colors.destructiveForeground);
      expect(ratio).toBeGreaterThanOrEqual(4.5);
      expect(checkWcagAA(ratio)).toBe(true);
    });

    it('статус Success соответствует WCAG AA (>= 4.5:1)', () => {
      const ratio = getContrastRatio(darkTokens.colors.success, darkTokens.colors.successForeground);
      expect(ratio).toBeGreaterThanOrEqual(4.5);
      expect(checkWcagAA(ratio)).toBe(true);
    });
  });

  describe('Высококонтрастная тема (High-Contrast Theme) — соответствие WCAG AAA (>= 7.0:1)', () => {
    it('основной текст на черном фоне имеет максимальный контраст 21:1', () => {
      const ratio = getContrastRatio(highContrastTokens.colors.background, highContrastTokens.colors.foreground);
      expect(ratio).toBe(21);
      expect(checkWcagAAA(ratio)).toBe(true);
    });

    it('акцентная кнопка Primary соответствует строгому стандарту WCAG AAA (>= 7.0:1)', () => {
      const ratio = getContrastRatio(highContrastTokens.colors.primary, highContrastTokens.colors.primaryForeground);
      expect(ratio).toBeGreaterThanOrEqual(7.0);
      expect(checkWcagAAA(ratio)).toBe(true);
    });

    it('кнопка Destructive соответствует стандарту WCAG AAA (>= 7.0:1)', () => {
      const ratio = getContrastRatio(highContrastTokens.colors.destructive, highContrastTokens.colors.destructiveForeground);
      expect(ratio).toBeGreaterThanOrEqual(7.0);
      expect(checkWcagAAA(ratio)).toBe(true);
    });

    it('статус Success соответствует стандарту WCAG AAA (>= 7.0:1)', () => {
      const ratio = getContrastRatio(highContrastTokens.colors.success, highContrastTokens.colors.successForeground);
      expect(ratio).toBeGreaterThanOrEqual(7.0);
      expect(checkWcagAAA(ratio)).toBe(true);
    });
  });
});
