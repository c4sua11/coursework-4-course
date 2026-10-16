import type { Meta, StoryObj } from '@storybook/react';
import { useTheme } from '../theme';
import { themes } from './tokens';
import { getContrastRatio, checkWcagAA, checkWcagAAA } from './contrast';

const meta: Meta = {
  title: 'Дизайн-система/Токены и Контрастность',
  parameters: {
    docs: {
      description: {
        component:
          'Таблица семантических дизайн-токенов текущей темы с автоматическим расчетом контрастности по спецификации W3C WCAG 2.1.',
      },
    },
  },
};

export default meta;

export const PaletteOverview: StoryObj = {
  render: () => {
    const { resolvedTheme, isHighContrast } = useTheme();
    const currentTokens = themes[resolvedTheme] || themes.light;

    const colorPairs = [
      {
        name: 'Background & Foreground (Основной текст)',
        bg: currentTokens.colors.background,
        fg: currentTokens.colors.foreground,
        bgVar: 'bg-background',
        fgVar: 'text-foreground',
      },
      {
        name: 'Card & Card Foreground (Контентные карточки)',
        bg: currentTokens.colors.card,
        fg: currentTokens.colors.cardForeground,
        bgVar: 'bg-card',
        fgVar: 'text-card-foreground',
      },
      {
        name: 'Primary (Основное действие)',
        bg: currentTokens.colors.primary,
        fg: currentTokens.colors.primaryForeground,
        bgVar: 'bg-primary',
        fgVar: 'text-primary-foreground',
      },
      {
        name: 'Secondary (Вторичное действие)',
        bg: currentTokens.colors.secondary,
        fg: currentTokens.colors.secondaryForeground,
        bgVar: 'bg-secondary',
        fgVar: 'text-secondary-foreground',
      },
      {
        name: 'Destructive (Опасное действие / Ошибка)',
        bg: currentTokens.colors.destructive,
        fg: currentTokens.colors.destructiveForeground,
        bgVar: 'bg-destructive',
        fgVar: 'text-destructive-foreground',
      },
      {
        name: 'Success (Успешное завершение)',
        bg: currentTokens.colors.success,
        fg: currentTokens.colors.successForeground,
        bgVar: 'bg-success',
        fgVar: 'text-success-foreground',
      },
      {
        name: 'Warning (Предупреждение)',
        bg: currentTokens.colors.warning,
        fg: currentTokens.colors.warningForeground,
        bgVar: 'bg-warning',
        fgVar: 'text-warning-foreground',
      },
    ];

    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Палитра семантических токенов</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Активная тема: <strong className="text-foreground capitalize">{resolvedTheme}</strong>{' '}
            {isHighContrast && ' (WCAG AAA Compliance Mode)'}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {colorPairs.map((pair) => {
            const ratio = getContrastRatio(pair.bg, pair.fg);
            const passAA = checkWcagAA(ratio);
            const passAAA = checkWcagAAA(ratio);

            return (
              <div
                key={pair.name}
                className="p-4 rounded-lg border flex flex-col md:flex-row md:items-center justify-between gap-4"
                style={{ backgroundColor: pair.bg, color: pair.fg }}
              >
                <div>
                  <div className="font-semibold text-base">{pair.name}</div>
                  <div className="text-xs opacity-80 mt-1 font-mono">
                    Фон: {pair.bg} | Текст: {pair.fg}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-sm px-2.5 py-1 rounded border bg-black/10 dark:bg-white/10">
                    {ratio}:1
                  </span>

                  <span
                    className={`text-xs px-2 py-0.5 rounded font-semibold ${
                      passAA
                        ? 'bg-green-600 text-white'
                        : 'bg-red-600 text-white'
                    }`}
                  >
                    WCAG AA {passAA ? '✓' : '✗'}
                  </span>

                  <span
                    className={`text-xs px-2 py-0.5 rounded font-semibold ${
                      passAAA
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-400 text-white opacity-60'
                    }`}
                  >
                    WCAG AAA {passAAA ? '✓' : '✗'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="pt-4 border-t">
          <h3 className="text-lg font-semibold mb-3">Радиусы скруглений (Radii)</h3>
          <div className="flex flex-wrap gap-4 items-center">
            {Object.entries(currentTokens.radii).map(([name, value]) => (
              <div
                key={name}
                className="w-24 h-16 border-2 border-primary bg-primary/10 flex flex-col items-center justify-center text-xs font-mono font-semibold"
                style={{ borderRadius: value }}
              >
                <span>{name}</span>
                <span className="text-[10px] text-muted-foreground">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  },
};
