import { fireEvent, render, screen } from '@testing-library/react';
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

import { AudioManager } from '@services/audio/AudioManager';
import { AudioControls } from '@ui/components/AudioControls';

describe('AudioControls', () => {
  let manager: AudioManager;

  beforeEach(() => {
    vi.clearAllMocks();
    manager = new AudioManager({ storage: null });
  });

  afterEach(() => {
    manager.dispose();
  });

  it('toggles mute and updates BGM and SFX sliders', () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});

    render(<AudioControls manager={manager} />);

    const muteButton = screen.getByRole('button', { name: /mute audio/i });
    expect(muteButton).toHaveAttribute('aria-pressed', 'false');

    fireEvent.click(muteButton);
    expect(manager.getPreferences().isMuted).toBe(true);
    expect(screen.getByRole('button', { name: /unmute audio/i })).toHaveAttribute(
      'aria-pressed',
      'true',
    );

    const bgmSlider = screen.getByRole('slider', { name: /ambient music volume/i });
    fireEvent.change(bgmSlider, { target: { value: '0.62' } });
    expect(manager.getPreferences().bgmVolume).toBe(0.62);
    expect(screen.getByText('62%')).toBeInTheDocument();

    const sfxSlider = screen.getByRole('slider', { name: /sound effects volume/i });
    fireEvent.change(sfxSlider, { target: { value: '0.35' } });
    expect(manager.getPreferences().sfxVolume).toBe(0.35);
    expect(screen.getByText('35%')).toBeInTheDocument();

    expect(errorSpy).not.toHaveBeenCalled();
    expect(warnSpy).not.toHaveBeenCalled();
  });
});
