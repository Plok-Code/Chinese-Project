'use client';

import { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Volume2 } from 'lucide-react';

export interface MetronomeProps {
  defaultBpm?: number;
  minBpm?: number;
  maxBpm?: number;
}

export default function Metronome({
  defaultBpm = 120,
  minBpm = 40,
  maxBpm = 200,
}: MetronomeProps) {
  const [bpm, setBpm] = useState(defaultBpm);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);

  const createBeep = (frequency: number = 800, duration: number = 0.1) => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext ||
        (window as Window & { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext)();
    }

    const oscillator = audioContextRef.current.createOscillator();
    const gainNode = audioContextRef.current.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContextRef.current.destination);

    oscillator.frequency.setValueAtTime(
      frequency,
      audioContextRef.current.currentTime
    );
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(0, audioContextRef.current.currentTime);
    gainNode.gain.linearRampToValueAtTime(
      volume,
      audioContextRef.current.currentTime + 0.01
    );
    gainNode.gain.linearRampToValueAtTime(
      0,
      audioContextRef.current.currentTime + duration
    );

    oscillator.start(audioContextRef.current.currentTime);
    oscillator.stop(audioContextRef.current.currentTime + duration);
  };

  const startMetronome = () => {
    const interval = (60 / bpm) * 1000;

    const tick = () => {
      createBeep();
    };

    tick(); // First beat immediately
    intervalRef.current = setInterval(tick, interval);
  };

  const stopMetronome = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const toggleMetronome = () => {
    if (isPlaying) {
      stopMetronome();
    } else {
      startMetronome();
    }
    setIsPlaying(!isPlaying);
  };

  const resetBpm = () => {
    setBpm(defaultBpm);
    if (isPlaying) {
      stopMetronome();
      setTimeout(() => {
        if (isPlaying) startMetronome();
      }, 50);
    }
  };

  useEffect(() => {
    if (isPlaying) {
      stopMetronome();
      startMetronome();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bpm]);

  useEffect(() => {
    return () => {
      stopMetronome();
    };
  }, []);

  const handleBpmChange = (value: string) => {
    const numValue = parseInt(value);
    if (!isNaN(numValue) && numValue >= minBpm && numValue <= maxBpm) {
      setBpm(numValue);
    }
  };

  return (
    <div className="bg-surface rounded-xl shadow-lg border border-trait p-6 max-w-md mx-auto">
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-encre mb-2">🎵 Métronome</h3>
        <p className="text-encre-2">
          Entraîneur de rythme pour la prononciation
        </p>
      </div>

      {/* BPM Display */}
      <div className="text-center mb-6">
        <div className="text-6xl font-bold text-lien mb-2">{bpm}</div>
        <div className="text-encre-2 uppercase tracking-wide text-sm">
          Battements par minute
        </div>
      </div>

      {/* BPM Controls */}
      <div className="mb-6">
        <div className="flex items-center justify-center mb-4 space-x-4">
          <button
            onClick={() => handleBpmChange((bpm - 5).toString())}
            disabled={bpm <= minBpm}
            className="bg-papier-2 hover:bg-trait disabled:opacity-50 disabled:cursor-not-allowed px-4 py-2 rounded-lg font-semibold"
          >
            -5
          </button>
          <button
            onClick={() => handleBpmChange((bpm - 1).toString())}
            disabled={bpm <= minBpm}
            className="bg-papier-2 hover:bg-trait disabled:opacity-50 disabled:cursor-not-allowed px-3 py-2 rounded-lg"
          >
            -1
          </button>
          <button
            onClick={() => handleBpmChange((bpm + 1).toString())}
            disabled={bpm >= maxBpm}
            className="bg-papier-2 hover:bg-trait disabled:opacity-50 disabled:cursor-not-allowed px-3 py-2 rounded-lg"
          >
            +1
          </button>
          <button
            onClick={() => handleBpmChange((bpm + 5).toString())}
            disabled={bpm >= maxBpm}
            className="bg-papier-2 hover:bg-trait disabled:opacity-50 disabled:cursor-not-allowed px-4 py-2 rounded-lg font-semibold"
          >
            +5
          </button>
        </div>

        {/* BPM Range Slider */}
        <div className="mb-4">
          <input
            type="range"
            min={minBpm}
            max={maxBpm}
            value={bpm}
            onChange={(e) => handleBpmChange(e.target.value)}
            className="w-full h-2 bg-trait rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-xs text-encre-2 mt-1">
            <span>{minBpm}</span>
            <span>{maxBpm}</span>
          </div>
        </div>

        {/* Direct Input */}
        <div className="text-center">
          <input
            type="number"
            value={bpm}
            onChange={(e) => handleBpmChange(e.target.value)}
            min={minBpm}
            max={maxBpm}
            className="w-20 text-center border border-trait rounded-md px-2 py-1"
          />
        </div>
      </div>

      {/* Volume Control */}
      <div className="mb-6">
        <div className="flex items-center space-x-3">
          <Volume2 className="h-5 w-5 text-encre-2" />
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="flex-1 h-2 bg-trait rounded-lg appearance-none cursor-pointer"
          />
          <span className="text-sm text-encre-2 w-8">
            {Math.round(volume * 100)}%
          </span>
        </div>
      </div>

      {/* Control Buttons */}
      <div className="flex justify-center space-x-4">
        <button
          onClick={toggleMetronome}
          className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-colors ${
            isPlaying
              ? 'bg-laque-fonce hover:bg-laque text-sur-laque'
              : 'bg-laque hover:bg-laque-fonce text-sur-laque'
          }`}
        >
          {isPlaying ? (
            <>
              <Pause className="h-5 w-5" /> <span>Arrêter</span>
            </>
          ) : (
            <>
              <Play className="h-5 w-5" /> <span>Jouer</span>
            </>
          )}
        </button>

        <button
          onClick={resetBpm}
          className="flex items-center space-x-2 px-4 py-3 bg-neutre hover:bg-neutre-fonce text-sur-laque rounded-lg font-semibold transition-colors"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Reset</span>
        </button>
      </div>

      {/* Tempo Indicators */}
      <div className="mt-6 text-center">
        <div className="text-sm text-encre-2">
          {bpm < 60 && 'Largo - Très lent'}
          {bpm >= 60 && bpm < 76 && 'Adagio - Lent'}
          {bpm >= 76 && bpm < 108 && 'Andante - Modéré'}
          {bpm >= 108 && bpm < 120 && 'Moderato - Modérément vif'}
          {bpm >= 120 && bpm < 168 && 'Allegro - Vif'}
          {bpm >= 168 && 'Presto - Très vif'}
        </div>
      </div>
    </div>
  );
}
