import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { mockSound, sfxChannel, bgmChannel, resumeSpy } = vi.hoisted(() => {
  const sfxChan = { volume: 1 };
  const bgmChan = { volume: 1 };
  const resume = vi.fn().mockResolvedValue(undefined);
  const channels: Record<string, { volume: number }> = {
    sfx: sfxChan,
    bgm: bgmChan,
  };

  return {
    sfxChannel: sfxChan,
    bgmChannel: bgmChan,
    resumeSpy: resume,
    mockSound: {
      add: vi.fn(),
      exists: vi.fn(() => false),
      play: vi.fn(),
      stop: vi.fn(),
      muteAll: vi.fn(),
      unmuteAll: vi.fn(),
      pauseAll: vi.fn(),
      resumeAll: vi.fn(),
      channel: vi.fn((name: string) => {
        if (!channels[name]) {
          channels[name] = { volume: 1 };
        }
        return channels[name];
      }),
      context: {
        audioContext: {
          state: 'suspended',
          resume,
        },
      },
    },
  };
});

vi.mock('@pixi/sound', () => ({
  sound: mockSound,
}));

import {
  AUDIO_MANIFEST,
  AUDIO_PREFERENCES_STORAGE_KEY,
  AudioManager,
  DEFAULT_AUDIO_PREFERENCES,
  clampVolume,
  loadAudioPreferences,
} from '@services/audio/AudioManager';

function createMemoryStorage(): Storage {
  const map = new Map<string, string>();
  return {
    get length() {
      return map.size;
    },
    clear: () => map.clear(),
    getItem: (key: string) => map.get(key) ?? null,
    key: (index: number) => Array.from(map.keys())[index] ?? null,
    removeItem: (key: string) => {
      map.delete(key);
    },
    setItem: (key: string, value: string) => {
      map.set(key, value);
    },
  };
}

describe('AudioManager', () => {
  let storage: Storage;
  let manager: AudioManager;
  let visibilityStateValue: DocumentVisibilityState;
  let hiddenValue: boolean;

  beforeEach(() => {
    vi.clearAllMocks();
    sfxChannel.volume = 1;
    bgmChannel.volume = 1;
    mockSound.exists.mockReturnValue(false);
    mockSound.context.audioContext.state = 'suspended';

    storage = createMemoryStorage();
    manager = new AudioManager({ storage });

    visibilityStateValue = 'visible';
    hiddenValue = false;
    Object.defineProperty(document, 'visibilityState', {
      configurable: true,
      get: () => visibilityStateValue,
    });
    Object.defineProperty(document, 'hidden', {
      configurable: true,
      get: () => hiddenValue,
    });
  });

  afterEach(() => {
    manager.dispose();
  });

  it('preloads all bundled audio assets from public/assets/audio/', () => {
    const ok = manager.init();
    expect(ok).toBe(true);
    expect(mockSound.add).toHaveBeenCalledTimes(Object.keys(AUDIO_MANIFEST).length);
    expect(mockSound.add).toHaveBeenCalledWith(
      'sfx_shuffle',
      expect.objectContaining({
        url: '/assets/audio/sfx_shuffle.mp3',
        channel: 'sfx',
        loop: false,
        preload: true,
      }),
    );
    expect(mockSound.add).toHaveBeenCalledWith(
      'bgm_parlor_ambient',
      expect.objectContaining({
        url: '/assets/audio/bgm_parlor_ambient.mp3',
        channel: 'bgm',
        loop: true,
        preload: true,
      }),
    );
  });

  it('clamps SFX and BGM volumes strictly to [0, 1] and persists them', () => {
    manager.init();

    expect(clampVolume(-0.25)).toBe(0);
    expect(clampVolume(1.75)).toBe(1);
    expect(clampVolume(Number.NaN, 0.5)).toBe(0.5);

    expect(manager.setSfxVolume(1.8)).toBe(1);
    expect(sfxChannel.volume).toBe(1);

    expect(manager.setSfxVolume(-0.4)).toBe(0);
    expect(sfxChannel.volume).toBe(0);

    expect(manager.setBgmVolume(2.5)).toBe(1);
    expect(bgmChannel.volume).toBe(1);

    expect(manager.setBgmVolume(Number.NEGATIVE_INFINITY)).toBe(0);
    expect(bgmChannel.volume).toBe(0);

    expect(manager.setBgmVolume(0.35)).toBe(0.35);
    expect(manager.setSfxVolume(Number.NaN)).toBe(0);

    const saved = JSON.parse(storage.getItem(AUDIO_PREFERENCES_STORAGE_KEY) ?? '{}') as {
      bgmVolume: number;
      sfxVolume: number;
      isMuted: boolean;
    };
    expect(saved).toEqual({
      bgmVolume: 0.35,
      sfxVolume: 0,
      isMuted: false,
    });
  });

  it('normalizes malformed or out-of-range stored preferences', () => {
    storage.setItem(
      AUDIO_PREFERENCES_STORAGE_KEY,
      JSON.stringify({ bgmVolume: 4, sfxVolume: -2, isMuted: true }),
    );
    expect(loadAudioPreferences(storage)).toEqual({
      bgmVolume: 1,
      sfxVolume: 0,
      isMuted: true,
    });

    storage.setItem(AUDIO_PREFERENCES_STORAGE_KEY, '{not-valid-json');
    expect(loadAudioPreferences(storage)).toEqual(DEFAULT_AUDIO_PREFERENCES);
  });

  it('toggles mute state, updates @pixi/sound, and persists preference', () => {
    manager.init();
    expect(manager.getPreferences().isMuted).toBe(false);

    expect(manager.setMuted(true)).toBe(true);
    expect(mockSound.muteAll).toHaveBeenCalledTimes(1);
    expect(manager.getPreferences().isMuted).toBe(true);

    expect(manager.toggleMute()).toBe(false);
    expect(mockSound.unmuteAll).toHaveBeenCalledTimes(2);
    expect(manager.getPreferences().isMuted).toBe(false);

    const saved = JSON.parse(storage.getItem(AUDIO_PREFERENCES_STORAGE_KEY) ?? '{}') as {
      isMuted: boolean;
    };
    expect(saved.isMuted).toBe(false);
  });

  it('unlocks audio on first user gesture and starts deferred BGM', () => {
    manager.init();

    // Before first gesture, BGM and SFX wait for unlock
    manager.startBgm();
    expect(manager.playSfx('sfx_ui_click')).toBe(false);
    expect(mockSound.play).not.toHaveBeenCalled();

    // First user pointer gesture unlocks AudioContext and starts deferred BGM
    document.dispatchEvent(new Event('pointerdown'));

    expect(manager.isUnlocked()).toBe(true);
    expect(resumeSpy).toHaveBeenCalledTimes(1);
    expect(mockSound.play).toHaveBeenCalledWith('bgm_parlor_ambient', { loop: true });

    expect(manager.playSfx('sfx_card_flip')).toBe(true);
    expect(mockSound.play).toHaveBeenCalledWith('sfx_card_flip');

    manager.stopBgm();
    expect(mockSound.stop).toHaveBeenCalledWith('bgm_parlor_ambient');
  });

  it('pauses on visibility hidden and resumes when visible again', () => {
    manager.init();
    document.dispatchEvent(new Event('keydown'));
    manager.startBgm();

    visibilityStateValue = 'hidden';
    hiddenValue = true;
    document.dispatchEvent(new Event('visibilitychange'));
    expect(mockSound.pauseAll).toHaveBeenCalledTimes(1);

    visibilityStateValue = 'visible';
    hiddenValue = false;
    document.dispatchEvent(new Event('visibilitychange'));
    expect(mockSound.resumeAll).toHaveBeenCalledTimes(1);
  });

  it('keeps muted state when resuming from visibility hidden', () => {
    manager.init();
    manager.setMuted(true);
    mockSound.muteAll.mockClear();

    visibilityStateValue = 'hidden';
    hiddenValue = true;
    document.dispatchEvent(new Event('visibilitychange'));

    visibilityStateValue = 'visible';
    hiddenValue = false;
    document.dispatchEvent(new Event('visibilitychange'));

    expect(mockSound.resumeAll).toHaveBeenCalledTimes(1);
    expect(mockSound.muteAll).toHaveBeenCalledTimes(1);
  });

  it('degrades to safe no-op when audio initialization fails', () => {
    mockSound.add.mockImplementation(() => {
      throw new Error('AudioContext unsupported in headless environment');
    });

    expect(manager.init()).toBe(false);
    expect(manager.isAvailable()).toBe(false);

    expect(() => manager.startBgm()).not.toThrow();
    expect(manager.playSfx('sfx_shuffle')).toBe(false);
    expect(() => manager.stopBgm()).not.toThrow();
    expect(manager.setSfxVolume(0.5)).toBe(0.5);
    expect(manager.setBgmVolume(0.25)).toBe(0.25);
    expect(manager.setMuted(true)).toBe(true);

    visibilityStateValue = 'hidden';
    hiddenValue = true;
    expect(() => document.dispatchEvent(new Event('visibilitychange'))).not.toThrow();
  });

  it('handles async decode errors via loaded callback without throwing', () => {
    mockSound.add.mockImplementation(
      (_alias: string, opts: { loaded?: (err: Error | null) => void }) => {
        opts.loaded?.(new Error('decode failed'));
      },
    );

    expect(manager.init()).toBe(true);
    document.dispatchEvent(new Event('pointerdown'));

    expect(manager.playSfx('sfx_cut')).toBe(false);
    expect(mockSound.play).not.toHaveBeenCalled();
  });
});
