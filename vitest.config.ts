/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';

const dirname =
  typeof __dirname !== 'undefined'
    ? __dirname
    : path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react()],
  test: {
    projects: [
      {
        extends: true,
        test: {
          name: 'unit',
          globals: true,
          environment: 'jsdom',
          setupFiles: ['./src/test/setup.ts'],
          css: true,
          include: ['src/**/*.{test,spec}.{ts,tsx}'],
        },
      },
      {
        extends: true,
        plugins: [
          storybookTest({
            configDir: path.join(dirname, '.storybook'),
          }),
          // Фикс совместимости @storybook/addon-vitest 10.6.2 с Vitest 5:
          // 1) декодирование кириллицы в import.meta.url;
          // 2) адаптер default-экспорта для coverage-reporter.
          {
            name: 'storybook-vitest5-compat',
            enforce: 'post',
            transform(code, id) {
              if (!id.includes('.stories.')) return null;
              const target = 'convertToFilePath(import.meta.url)';
              if (!code.includes(target)) return null;
              return {
                code: code.replace(target, 'convertToFilePath(decodeURIComponent(import.meta.url))'),
                map: null,
              };
            },
            configureVitest({ vitest }) {
              const reporters = vitest.config.coverage?.reporter;
              const shimPath = path.join(dirname, '.storybook', 'coverage-reporter-shim.mjs');
              if (Array.isArray(reporters)) {
                for (const r of reporters) {
                  if (Array.isArray(r) && r[0] === '@storybook/addon-vitest/internal/coverage-reporter') {
                    r[0] = shimPath;
                  }
                }
              }
            },
          },
        ],
        test: {
          name: 'storybook',
          browser: {
            enabled: true,
            headless: true,
            provider: playwright({}),
            instances: [
              {
                browser: 'chromium',
              },
            ],
          },
        },
      },
    ],
  },
});
