import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import App from '@ui/App';

describe('App shell', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('mounts the Vintage Engraving placeholder shell without console errors', () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});

    render(<App />);

    expect(screen.getByRole('heading', { name: /arcana atelier/i })).toBeInTheDocument();
    expect(
      screen.getByText(/vintage engraving tarot reading table workspace initialized/i),
    ).toBeInTheDocument();
    expect(errorSpy).not.toHaveBeenCalled();
    expect(warnSpy).not.toHaveBeenCalled();
  });
});
