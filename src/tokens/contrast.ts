export interface RGB {
  r: number;
  g: number;
  b: number;
}

/**
 * Парсинг Hex-цвета (#RGB, #RRGGBB) в RGB объект
 */
export function hexToRgb(hex: string): RGB {
  let cleaned = hex.replace('#', '').trim();
  if (cleaned.length === 3) {
    cleaned = cleaned
      .split('')
      .map((char) => char + char)
      .join('');
  }

  const num = parseInt(cleaned, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

/**
 * Парсинг HSL строки ("hsl(h s% l%)" или "h s% l%") в RGB объект
 */
export function hslToRgb(hslStr: string): RGB {
  const match = hslStr.match(/(\d+\.?\d*)\s+(\d+\.?\d*)%\s+(\d+\.?\d*)%/);
  if (!match) {
    throw new Error(`Неверный формат HSL: ${hslStr}`);
  }

  const h = parseFloat(match[1]) / 360;
  const s = parseFloat(match[2]) / 100;
  const l = parseFloat(match[3]) / 100;

  if (s === 0) {
    const val = Math.round(l * 255);
    return { r: val, g: val, b: val };
  }

  const hue2rgb = (p: number, q: number, t: number) => {
    let tVal = t;
    if (tVal < 0) tVal += 1;
    if (tVal > 1) tVal -= 1;
    if (tVal < 1 / 6) return p + (q - p) * 6 * tVal;
    if (tVal < 1 / 2) return q;
    if (tVal < 2 / 3) return p + (q - p) * (2 / 3 - tVal) * 6;
    return p;
  };

  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;

  return {
    r: Math.round(hue2rgb(p, q, h + 1 / 3) * 255),
    g: Math.round(hue2rgb(p, q, h) * 255),
    b: Math.round(hue2rgb(p, q, h - 1 / 3) * 255),
  };
}

/**
 * Преобразование любого валидного цвета (HEX или HSL) в RGB
 */
export function toRgb(color: string): RGB {
  if (color.startsWith('#')) {
    return hexToRgb(color);
  }
  return hslToRgb(color);
}

/**
 * Расчет относительной яркости (Relative Luminance) по стандарту W3C WCAG 2.1
 * https://www.w3.org/WAI/GL/wiki/Relative_luminance
 */
export function getRelativeLuminance(rgb: RGB): number {
  const sRGB = [rgb.r / 255, rgb.g / 255, rgb.b / 255];
  const linear = sRGB.map((val) => {
    return val <= 0.04045 ? val / 12.92 : Math.pow((val + 0.055) / 1.055, 2.4);
  });

  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

/**
 * Расчет коэффициента контрастности (Contrast Ratio) между двумя цветами
 * Диапазон результата: от 1.0 (нет контраста) до 21.0 (максимальный контраст)
 */
export function getContrastRatio(color1: string, color2: string): number {
  const lum1 = getRelativeLuminance(toRgb(color1));
  const lum2 = getRelativeLuminance(toRgb(color2));

  const brighter = Math.max(lum1, lum2);
  const darker = Math.min(lum1, lum2);

  const ratio = (brighter + 0.05) / (darker + 0.05);
  return Math.round(ratio * 100) / 100;
}

/**
 * Проверка соответствия стандарту WCAG Level AA
 * - Обычный текст: >= 4.5:1
 * - Крупный текст (>= 18pt или bold >= 14pt): >= 3.0:1
 */
export function checkWcagAA(contrastRatio: number, isLargeText = false): boolean {
  return isLargeText ? contrastRatio >= 3.0 : contrastRatio >= 4.5;
}

/**
 * Проверка соответствия стандарту повышенной контрастности WCAG Level AAA
 * - Обычный текст: >= 7.0:1
 * - Крупный текст: >= 4.5:1
 */
export function checkWcagAAA(contrastRatio: number, isLargeText = false): boolean {
  return isLargeText ? contrastRatio >= 4.5 : contrastRatio >= 7.0;
}
