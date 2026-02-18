import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './test-setup.ts',
    include: ['projects/jalali-date-picker/src/**/*.spec.ts'],
    exclude: ['**/node_modules/**', '**/dist/**'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html', 'lcov'],
      exclude: [
        'node_modules/',
        'dist/',
        'tests-html/',
        '**/*.spec.ts',
        '**/*.config.ts',
        '**/test-setup.ts'
      ],
      statements: 80,
      branches: 75,
      functions: 80,
      lines: 80
    }
  },
});
