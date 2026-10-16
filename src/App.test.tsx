import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { axe } from 'jest-axe';
import './test/setup';
import App from './App';

describe('App Smoke & Accessibility Test', () => {
  it('renders application heading correctly', () => {
    render(<App />);
    expect(
      screen.getByRole('heading', { name: /Библиотека UI-компонентов/i })
    ).toBeInTheDocument();
  });

  it('has no accessibility violations by axe-core', async () => {
    const { container } = render(<App />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
