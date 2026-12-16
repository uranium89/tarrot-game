import { useEffect, useState, type ChangeEvent } from 'react';
import { Music, Sparkles, Volume2, VolumeX } from 'lucide-react';
import {
  audioManager,
  type AudioManager,
  type AudioPreferences,
} from '@services/audio/AudioManager';

export interface AudioControlsProps {
  manager?: AudioManager;
  className?: string;
}

export function AudioControls({ manager = audioManager, className = '' }: AudioControlsProps) {
  const [preferences, setPreferences] = useState<AudioPreferences>(() => manager.getPreferences());

  useEffect(() => {
    manager.init();
    setPreferences(manager.getPreferences());
    return manager.subscribe(setPreferences);
  }, [manager]);

  const handleToggleMute = () => {
    const nextMuted = manager.toggleMute();
    if (!nextMuted) {
      manager.playSfx('sfx_ui_click');
    }
  };

  const handleBgmChange = (event: ChangeEvent<HTMLInputElement>) => {
    manager.setBgmVolume(Number(event.target.value));
  };

  const handleSfxChange = (event: ChangeEvent<HTMLInputElement>) => {
    manager.setSfxVolume(Number(event.target.value));
  };

  const bgmPercent = Math.round(preferences.bgmVolume * 100);
  const sfxPercent = Math.round(preferences.sfxVolume * 100);

  return (
    <aside
      aria-label="Audio controls"
      className={`inline-flex flex-wrap items-center gap-3 border border-[#231b15] bg-[#faf4e4] px-3 py-1.5 text-xs text-[#231b15] shadow-[3px_3px_0_#231b15] ${className}`.trim()}
    >
      <button
        type="button"
        onClick={handleToggleMute}
        aria-label={preferences.isMuted ? 'Unmute audio' : 'Mute audio'}
        aria-pressed={preferences.isMuted}
        title={preferences.isMuted ? 'Unmute audio' : 'Mute audio'}
        className="inline-flex cursor-pointer items-center gap-1.5 border border-[#231b15] bg-[#efe3c6] px-2 py-1 text-[11px] font-semibold tracking-wider text-[#231b15] uppercase transition-colors hover:bg-[#e5d4ad] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5822]"
      >
        {preferences.isMuted ? (
          <VolumeX className="h-3.5 w-3.5 text-[#7c5822]" aria-hidden="true" />
        ) : (
          <Volume2 className="h-3.5 w-3.5 text-[#7c5822]" aria-hidden="true" />
        )}
        <span>{preferences.isMuted ? 'Muted' : 'Sound'}</span>
      </button>

      <div className="h-4 w-px bg-[#231b15]/30" aria-hidden="true" />

      <label className="inline-flex items-center gap-1.5">
        <Music className="h-3.5 w-3.5 text-[#7c5822]" aria-hidden="true" />
        <span className="text-[11px] tracking-wider text-[#4b3c2d] uppercase">BGM</span>
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={preferences.bgmVolume}
          onChange={handleBgmChange}
          aria-label="Ambient music volume"
          className="h-1.5 w-16 cursor-pointer accent-[#7c5822]"
        />
        <span className="w-8 text-right text-[11px] text-[#6d5943] tabular-nums">
          {bgmPercent}%
        </span>
      </label>

      <label className="inline-flex items-center gap-1.5">
        <Sparkles className="h-3.5 w-3.5 text-[#7c5822]" aria-hidden="true" />
        <span className="text-[11px] tracking-wider text-[#4b3c2d] uppercase">SFX</span>
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={preferences.sfxVolume}
          onChange={handleSfxChange}
          aria-label="Sound effects volume"
          className="h-1.5 w-16 cursor-pointer accent-[#7c5822]"
        />
        <span className="w-8 text-right text-[11px] text-[#6d5943] tabular-nums">
          {sfxPercent}%
        </span>
      </label>
    </aside>
  );
}
