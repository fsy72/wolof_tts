import React, { useEffect, useRef, useState } from 'react';
import { Download, Pause, Play, RotateCcw, Volume2 } from 'lucide-react';

const formatTime = (seconds) => {
  if (!Number.isFinite(seconds)) return '0:00';
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
};

export default function AudioPlayer({ audioUrl, duration, text }) {
  const audio = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [total, setTotal] = useState(duration || 0);

  useEffect(() => {
    setPlaying(false);
    setTime(0);
    setTotal(duration || 0);
    audio.current?.load();
  }, [audioUrl, duration]);

  const toggle = () => {
    if (!audio.current) return;
    if (audio.current.paused) audio.current.play().catch(() => {});
    else audio.current.pause();
  };

  const download = () => {
    const link = document.createElement('a');
    link.href = audioUrl;
    link.download = `lecture-wolof-${Date.now()}.wav`;
    link.click();
  };

  return (
    <section className="mt-7 rounded-xl border border-amber-200 bg-amber-50 p-5 transition-colors dark:border-amber-500/25 dark:bg-[#231d16]">
      <audio
        ref={audio}
        src={audioUrl}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => {
          setPlaying(false);
          setTime(0);
        }}
        onTimeUpdate={() => setTime(audio.current?.currentTime || 0)}
        onLoadedMetadata={() => setTotal(audio.current?.duration || duration || 0)}
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-700 text-white dark:bg-amber-500 dark:text-stone-950">
            <Volume2 className="h-4 w-4" />
          </span>
          <div>
            <p className="text-sm font-semibold text-stone-900 dark:text-stone-100">
              Votre lecture est prête
            </p>
            <p className="text-xs text-stone-600 dark:text-stone-400">
              {text.length} caractères
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={download}
          className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-stone-700 transition hover:bg-amber-100/70 hover:text-amber-800 dark:text-stone-300 dark:hover:bg-amber-500/15 dark:hover:text-amber-300"
        >
          <Download className="h-4 w-4" /> Télécharger
        </button>
      </div>

      <input
        aria-label="Position de lecture"
        type="range"
        min="0"
        max={total || 1}
        step="0.01"
        value={time}
        onChange={(e) => {
          const value = Number(e.target.value);
          setTime(value);
          if (audio.current) audio.current.currentTime = value;
        }}
        className="range mt-5 w-full cursor-pointer"
      />

      <div className="mt-1 flex justify-between text-xs text-stone-500 dark:text-stone-400">
        <span>{formatTime(time)}</span>
        <span>{formatTime(total)}</span>
      </div>

      <div className="mt-4 flex items-center gap-2">
        <button
          type="button"
          onClick={toggle}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-stone-950 text-white transition hover:bg-amber-700 active:scale-95 dark:bg-amber-500 dark:text-stone-950 dark:hover:bg-amber-400"
          aria-label={playing ? 'Mettre en pause' : 'Lire'}
        >
          {playing ? <Pause className="h-4 w-4 fill-current" /> : <Play className="ml-0.5 h-4 w-4 fill-current" />}
        </button>
        <button
          type="button"
          onClick={() => {
            if (audio.current) {
              audio.current.currentTime = 0;
              audio.current.play().catch(() => {});
            }
          }}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-300 bg-white text-stone-600 transition hover:text-stone-950 dark:border-stone-700 dark:bg-[#1b1917] dark:text-stone-300 dark:hover:border-amber-500/60 dark:hover:text-amber-300"
          aria-label="Recommencer"
        >
          <RotateCcw className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
