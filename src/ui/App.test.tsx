import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { mockSound } = vi.hoisted(() => {
  const sfxChan = { volume: 1 };
  const bgmChan = { volume: 1 };
  return {
    mockSound: {
      add: vi.fn(),
      exists: vi.fn(() => false),
      play: vi.fn(),
      stop: vi.fn(),
      muteAll: vi.fn(),
      unmuteAll: vi.fn(),
      pauseAll: vi.fn(),
      resumeAll: vi.fn(),
      channel: vi.fn((name: string) => (name === 'bgm' ? bgmChan : sfxChan)),
      context: {
        audioContext: {
          state: 'running',
          resume: vi.fn().mockResolvedValue(undefined),
        },
      },
    },
  };
});

vi.mock('@pixi/sound', () => ({
  sound: mockSound,
}));

vi.mock('@ui/components/PixiTableCanvas', () => ({
  PixiTableCanvas: function MockPixiTableCanvas() {
    return <div data-testid="pixi-table-canvas" />;
  },
}));

import App from '@ui/App';

describe('App shell', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('renders Reading Table HUD, AudioControls, Language switcher, and AuthModal cleanly', () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});

    render(<App />);

    expect(screen.getByRole('heading', { name: /arcana atelier/i })).toBeInTheDocument();
    expect(screen.getByTestId('pixi-table-canvas')).toBeInTheDocument();
    expect(screen.getByTestId('reading-setup-drawer')).toBeInTheDocument();
    expect(screen.getByRole('complementary', { name: /audio controls/i })).toBeInTheDocument();

    // Switch language EN -> VI
    fireEvent.click(screen.getByTestId('language-switcher'));
    expect(screen.getByText(/bàn trải bài/i)).toBeInTheDocument();

    // Switch to another navigation tab and back
    fireEvent.click(screen.getByRole('button', { name: /nhật ký trải bài/i }));
    expect(screen.getByRole('heading', { name: /nhật ký trải bài/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /quay lại bàn trải bài/i }));
    expect(screen.getByTestId('pixi-table-canvas')).toBeInTheDocument();

    // Open AuthModal
    fireEvent.click(screen.getByTestId('auth-modal-trigger'));
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    expect(errorSpy).not.toHaveBeenCalled();
    expect(warnSpy).not.toHaveBeenCalled();
  });

  it('renders Compendium, Atelier Shop, and Story Mode Prologue tabs', async () => {
    render(<App />);

    // Compendium tab
    fireEvent.click(screen.getByRole('button', { name: /compendium/i }));
    expect(await screen.findByTestId('compendium-view')).toBeInTheDocument();

    // Shop tab
    fireEvent.click(screen.getByRole('button', { name: /atelier shop/i }));
    expect(await screen.findByTestId('shop-view')).toBeInTheDocument();

    // Prologue Story Mode tab
    fireEvent.click(screen.getByRole('button', { name: /prologue/i }));
    expect(await screen.findByTestId('story-mode-view')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /the watchmaker's crossroads/i }),
    ).toBeInTheDocument();
  });
});
