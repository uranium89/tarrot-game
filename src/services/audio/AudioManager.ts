import { sound } from '@pixi/sound';

export type SfxKey =
  | 'sfx_shuffle'
  | 'sfx_cut'
  | 'sfx_card_hover'
  | 'sfx_card_pick'
  | 'sfx_card_flip'
  | 'sfx_reading_complete'
  | 'sfx_ui_click';

export type BgmKey = 'bgm_parlor_ambient';

export type SoundKey = SfxKey | BgmKey;

export type AudioChannel = 'sfx' | 'bgm';

export interface AudioManifestEntry {
  url: string;
  channel: AudioChannel;
  loop: boolean;
}

export interface AudioPreferences {
  bgmVolume: number;
  sfxVolume: number;
  isMuted: boolean;
}

export interface AudioManagerOptions {
  storage?: Storage | null;
}

export type AudioPreferencesListener = (preferences: AudioPreferences) => void;

export const BGM_KEY: BgmKey = 'bgm_parlor_ambient';

export const AUDIO_PREFERENCES_STORAGE_KEY = 'arcana_atelier_audio_preferences';

export const DEFAULT_AUDIO_PREFERENCES: AudioPreferences = {
  bgmVolume: 0.45,
  sfxVolume: 0.8,
  isMuted: false,
};

function resolveAssetUrl(filename: string): string {
  const baseUrl = import.meta.env?.BASE_URL ?? '/';
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  return `${normalizedBase}assets/audio/${filename}`;
}

export const AUDIO_MANIFEST: Record<SoundKey, AudioManifestEntry> = {
  sfx_shuffle: {
    url: resolveAssetUrl('sfx_shuffle.mp3'),
    channel: 'sfx',
    loop: false,
  },
  sfx_cut: {
    url: resolveAssetUrl('sfx_cut.mp3'),
    channel: 'sfx',
    loop: false,
  },
  sfx_card_hover: {
    url: resolveAssetUrl('sfx_card_hover.mp3'),
    channel: 'sfx',
    loop: false,
  },
  sfx_card_pick: {
    url: resolveAssetUrl('sfx_card_pick.mp3'),
    channel: 'sfx',
    loop: false,
  },
  sfx_card_flip: {
    url: resolveAssetUrl('sfx_card_flip.mp3'),
    channel: 'sfx',
    loop: false,
  },
  sfx_reading_complete: {
    url: resolveAssetUrl('sfx_reading_complete.mp3'),
    channel: 'sfx',
    loop: false,
  },
  sfx_ui_click: {
    url: resolveAssetUrl('sfx_ui_click.mp3'),
    channel: 'sfx',
    loop: false,
  },
  bgm_parlor_ambient: {
    url: resolveAssetUrl('bgm_parlor_ambient.mp3'),
    channel: 'bgm',
    loop: true,
  },
};

/**
 * Clamp a volume value strictly into the [0, 1] range.
 */
export function clampVolume(value: number, fallback = 0): number {
  if (Number.isNaN(value)) {
    const safeFallback = Number.isFinite(fallback) ? fallback : 0;
    return Math.min(1, Math.max(0, safeFallback));
  }
  return Math.min(1, Math.max(0, value));
}

function getDefaultStorage(): Storage | null {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage;
    }
  } catch {
    return null;
  }
  return null;
}

/**
 * Safely read and normalize persisted audio preferences from Storage.
 */
export function loadAudioPreferences(storage?: Storage | null): AudioPreferences {
  const targetStorage = storage === undefined ? getDefaultStorage() : storage;
  if (!targetStorage) {
    return { ...DEFAULT_AUDIO_PREFERENCES };
  }

  try {
    const raw = targetStorage.getItem(AUDIO_PREFERENCES_STORAGE_KEY);
    if (!raw) {
      return { ...DEFAULT_AUDIO_PREFERENCES };
    }
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) {
      return { ...DEFAULT_AUDIO_PREFERENCES };
    }
    const record = parsed as Record<string, unknown>;
    return {
      bgmVolume:
        typeof record.bgmVolume === 'number'
          ? clampVolume(record.bgmVolume, DEFAULT_AUDIO_PREFERENCES.bgmVolume)
          : DEFAULT_AUDIO_PREFERENCES.bgmVolume,
      sfxVolume:
        typeof record.sfxVolume === 'number'
          ? clampVolume(record.sfxVolume, DEFAULT_AUDIO_PREFERENCES.sfxVolume)
          : DEFAULT_AUDIO_PREFERENCES.sfxVolume,
      isMuted:
        typeof record.isMuted === 'boolean' ? record.isMuted : DEFAULT_AUDIO_PREFERENCES.isMuted,
    };
  } catch {
    return { ...DEFAULT_AUDIO_PREFERENCES };
  }
}

/**
 * Safely persist audio preferences to Storage without blocking gameplay.
 */
export function saveAudioPreferences(
  preferences: AudioPreferences,
  storage?: Storage | null,
): void {
  const targetStorage = storage === undefined ? getDefaultStorage() : storage;
  if (!targetStorage) {
    return;
  }

  try {
    const normalized: AudioPreferences = {
      bgmVolume: clampVolume(preferences.bgmVolume, DEFAULT_AUDIO_PREFERENCES.bgmVolume),
      sfxVolume: clampVolume(preferences.sfxVolume, DEFAULT_AUDIO_PREFERENCES.sfxVolume),
      isMuted: Boolean(preferences.isMuted),
    };
    targetStorage.setItem(AUDIO_PREFERENCES_STORAGE_KEY, JSON.stringify(normalized));
  } catch {
    // Non-fatal if storage quota is exceeded or blocked by browser privacy settings.
  }
}

/**
 * Dedicated audio engine wrapping `@pixi/sound` with autoplay unlock,
 * non-fatal manifest preloading, visibility pause/resume, and persisted volume controls.
 */
export class AudioManager {
  private readonly storage: Storage | null | undefined;
  private readonly listeners = new Set<AudioPreferencesListener>();
  private readonly failedKeys = new Set<SoundKey>();

  private preferences: AudioPreferences;
  private initialized = false;
  private available = false;
  private unlocked = false;
  private bgmRequested = false;
  private bgmPlaying = false;
  private pausedByVisibility = false;
  private unlockListenersAttached = false;
  private visibilityListenerAttached = false;

  private readonly handleUnlockGesture = (): void => {
    this.unlock();
  };

  private readonly handleVisibilityChange = (): void => {
    if (typeof document === 'undefined') {
      return;
    }

    const isHidden = document.visibilityState === 'hidden' || document.hidden === true;
    if (isHidden) {
      if (!this.pausedByVisibility) {
        this.pausedByVisibility = true;
        this.safeSoundCall(() => {
          sound.pauseAll();
        });
      }
      return;
    }

    if (this.pausedByVisibility) {
      this.pausedByVisibility = false;
      this.safeSoundCall(() => {
        sound.resumeAll();
      });
      if (this.preferences.isMuted) {
        this.safeSoundCall(() => {
          sound.muteAll();
        });
      }
      if (this.bgmRequested && this.unlocked && !this.bgmPlaying) {
        this.playBgmInternal();
      }
    }
  };

  constructor(options: AudioManagerOptions = {}) {
    this.storage = options.storage;
    this.preferences = loadAudioPreferences(this.storage);
  }

  /**
   * Initialize `@pixi/sound`, preload static audio manifest safely,
   * and wire gesture-unlock and visibility listeners.
   */
  init(): boolean {
    if (this.initialized) {
      return this.available;
    }
    this.initialized = true;

    if (typeof window === 'undefined' || !sound) {
      this.available = false;
      return false;
    }

    try {
      const entries = Object.entries(AUDIO_MANIFEST) as Array<[SoundKey, AudioManifestEntry]>;
      for (const [key, entry] of entries) {
        if (typeof sound.exists === 'function' && sound.exists(key)) {
          continue;
        }
        sound.add(key, {
          url: entry.url,
          preload: true,
          loop: entry.loop,
          channel: entry.channel,
          loaded: (err: Error | null) => {
            if (err) {
              this.failedKeys.add(key);
            }
          },
        });
      }

      this.available = true;
      this.applyChannelVolumes();
      this.applyMuteState();
      this.attachUnlockListeners();
      this.pauseOnVisibilityHidden();
    } catch {
      this.available = false;
    }

    return this.available;
  }

  /**
   * Unlock WebAudio playback on the first user pointer or keyboard gesture.
   */
  unlock(): void {
    if (!this.initialized) {
      this.init();
    }

    this.unlocked = true;
    this.detachUnlockListeners();

    if (!this.available) {
      return;
    }

    this.safeSoundCall(() => {
      const audioContext = sound.context?.audioContext;
      if (
        audioContext &&
        audioContext.state === 'suspended' &&
        typeof audioContext.resume === 'function'
      ) {
        void Promise.resolve(audioContext.resume()).catch(() => {});
      }
    });

    if (this.bgmRequested && !this.bgmPlaying && !this.pausedByVisibility) {
      this.playBgmInternal();
    }
  }

  /**
   * Play a sound effect by key if audio is available and unlocked.
   */
  playSfx(key: SfxKey): boolean {
    if (!this.initialized) {
      this.init();
    }
    if (!this.available || !this.unlocked || this.failedKeys.has(key)) {
      return false;
    }

    return this.safePlay(key);
  }

  /**
   * Start looping the ambient parlor background track (deferring until user gesture if locked).
   */
  startBgm(): void {
    if (!this.initialized) {
      this.init();
    }
    this.bgmRequested = true;

    if (!this.available || !this.unlocked || this.pausedByVisibility || this.bgmPlaying) {
      return;
    }

    this.playBgmInternal();
  }

  /**
   * Stop the ambient parlor background track.
   */
  stopBgm(): void {
    this.bgmRequested = false;
    this.bgmPlaying = false;

    if (!this.available) {
      return;
    }

    this.safeSoundCall(() => {
      sound.stop(BGM_KEY);
    });
  }

  /**
   * Set SFX channel volume clamped to [0, 1] and persist preference.
   */
  setSfxVolume(volume: number): number {
    const clamped = clampVolume(volume, this.preferences.sfxVolume);
    this.preferences = { ...this.preferences, sfxVolume: clamped };
    this.applyChannelVolumes();
    this.persistAndNotify();
    return clamped;
  }

  /**
   * Set BGM channel volume clamped to [0, 1] and persist preference.
   */
  setBgmVolume(volume: number): number {
    const clamped = clampVolume(volume, this.preferences.bgmVolume);
    this.preferences = { ...this.preferences, bgmVolume: clamped };
    this.applyChannelVolumes();
    this.persistAndNotify();
    return clamped;
  }

  /**
   * Set global mute state and persist preference.
   */
  setMuted(muted: boolean): boolean {
    const nextMuted = Boolean(muted);
    this.preferences = { ...this.preferences, isMuted: nextMuted };
    this.applyMuteState();
    this.persistAndNotify();
    return nextMuted;
  }

  /**
   * Toggle global mute state and return the updated value.
   */
  toggleMute(): boolean {
    return this.setMuted(!this.preferences.isMuted);
  }

  /**
   * Register the document `visibilitychange` listener to pause audio when hidden and resume on return.
   * Safe to call multiple times; returns an unsubscribe cleanup function.
   */
  pauseOnVisibilityHidden(): () => void {
    if (typeof document !== 'undefined' && !this.visibilityListenerAttached) {
      document.addEventListener('visibilitychange', this.handleVisibilityChange);
      this.visibilityListenerAttached = true;
    }

    return () => {
      this.detachVisibilityListener();
    };
  }

  getPreferences(): AudioPreferences {
    return { ...this.preferences };
  }

  isUnlocked(): boolean {
    return this.unlocked;
  }

  isAvailable(): boolean {
    return this.available;
  }

  subscribe(listener: AudioPreferencesListener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  /**
   * Release DOM listeners and stop active playback.
   */
  dispose(): void {
    this.stopBgm();
    this.detachUnlockListeners();
    this.detachVisibilityListener();
    this.listeners.clear();
  }

  private playBgmInternal(): void {
    if (this.failedKeys.has(BGM_KEY)) {
      return;
    }
    const started = this.safePlay(BGM_KEY, { loop: true });
    this.bgmPlaying = started;
  }

  private safePlay(key: SoundKey, options?: { loop?: boolean }): boolean {
    try {
      const result = options ? sound.play(key, options) : sound.play(key);
      if (result && typeof (result as Promise<unknown>).then === 'function') {
        void (result as Promise<unknown>)
          .then(() => {
            if (key === BGM_KEY && (!this.bgmRequested || this.pausedByVisibility)) {
              this.bgmPlaying = false;
              this.safeSoundCall(() => {
                sound.stop(BGM_KEY);
              });
            }
          })
          .catch(() => {
            if (key === BGM_KEY) {
              this.bgmPlaying = false;
            }
          });
      }
      return true;
    } catch {
      return false;
    }
  }

  private applyChannelVolumes(): void {
    if (!this.available) {
      return;
    }
    this.safeSoundCall(() => {
      const sfxChannel = sound.channel('sfx');
      if (sfxChannel) {
        sfxChannel.volume = this.preferences.sfxVolume;
      }
      const bgmChannel = sound.channel('bgm');
      if (bgmChannel) {
        bgmChannel.volume = this.preferences.bgmVolume;
      }
    });
  }

  private applyMuteState(): void {
    if (!this.available) {
      return;
    }
    this.safeSoundCall(() => {
      if (this.preferences.isMuted) {
        sound.muteAll();
      } else {
        sound.unmuteAll();
      }
    });
  }

  private persistAndNotify(): void {
    saveAudioPreferences(this.preferences, this.storage);
    const snapshot = this.getPreferences();
    for (const listener of this.listeners) {
      listener(snapshot);
    }
  }

  private attachUnlockListeners(): void {
    if (typeof document === 'undefined' || this.unlockListenersAttached) {
      return;
    }
    const listenerOptions: AddEventListenerOptions = { capture: true, passive: true };
    document.addEventListener('pointerdown', this.handleUnlockGesture, listenerOptions);
    document.addEventListener('keydown', this.handleUnlockGesture, listenerOptions);
    document.addEventListener('touchstart', this.handleUnlockGesture, listenerOptions);
    this.unlockListenersAttached = true;
  }

  private detachUnlockListeners(): void {
    if (typeof document === 'undefined' || !this.unlockListenersAttached) {
      return;
    }
    const listenerOptions: EventListenerOptions = { capture: true };
    document.removeEventListener('pointerdown', this.handleUnlockGesture, listenerOptions);
    document.removeEventListener('keydown', this.handleUnlockGesture, listenerOptions);
    document.removeEventListener('touchstart', this.handleUnlockGesture, listenerOptions);
    this.unlockListenersAttached = false;
  }

  private detachVisibilityListener(): void {
    if (typeof document === 'undefined' || !this.visibilityListenerAttached) {
      return;
    }
    document.removeEventListener('visibilitychange', this.handleVisibilityChange);
    this.visibilityListenerAttached = false;
  }

  private safeSoundCall(action: () => void): void {
    try {
      action();
    } catch {
      // Non-fatal: audio engine degrades gracefully when WebAudio/HTMLAudio fails.
    }
  }
}

export const audioManager = new AudioManager();
