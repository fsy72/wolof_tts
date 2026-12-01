import React, { useEffect, useRef, useState } from 'react';
import { AlertCircle, ChevronDown, Loader2, SlidersHorizontal, Volume2 } from 'lucide-react';
import Navbar from './components/Navbar';
import SpecialCharsToolbar from './components/SpecialCharsToolbar';
import AudioPlayer from './components/AudioPlayer';
import SampleCards from './components/SampleCards';
import HistoryList from './components/HistoryList';

const INITIAL_TEXT = 'Suba ñun ñépp nañu dajé fii ci école bi, bu soobee Yàlla.';

export default function App() {
  const [text, setText] = useState(INITIAL_TEXT);
  const [lengthScale, setLengthScale] = useState(1);
  const [noiseScale, setNoiseScale] = useState(0.667);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState(null);
  const [audioUrl, setAudioUrl] = useState(null);
  const [currentDuration, setCurrentDuration] = useState(0);
  const [currentInferenceTime, setCurrentInferenceTime] = useState(null);
  const [history, setHistory] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('wolof_tts_history')) || [];
    } catch {
      return [];
    }
  });
  const [serverStatus, setServerStatus] = useState({ online: false, loading: true, device: 'cpu' });
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('wolof_voice_theme');
    return saved ? saved === 'dark' : window.matchMedia?.('(prefers-color-scheme: dark)').matches;
  });
  const textareaRef = useRef(null);

  useEffect(() => {
    const checkHealth = async () => {
      try {
        const res = await fetch('/api/health', { headers: { 'ngrok-skip-browser-warning': 'true' } });
        const data = res.ok ? await res.json() : {};
        setServerStatus({
          online: data.status === 'ready',
          loading: data.status === 'loading',
          device: data.device || 'cpu',
        });
      } catch {
        setServerStatus({ online: false, loading: false, device: 'cpu' });
      }
    };
    checkHealth();
    const interval = setInterval(checkHealth, 8000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('wolof_tts_history', JSON.stringify(history));
    } catch {
      /* storage unavailable */
    }
  }, [history]);

  useEffect(() => {
    localStorage.setItem('wolof_voice_theme', isDark ? 'dark' : 'light');
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  useEffect(() => () => {
    if (audioUrl?.startsWith('blob:')) URL.revokeObjectURL(audioUrl);
  }, [audioUrl]);

  const handleInsertChar = (char) => {
    const elem = textareaRef.current;
    if (!elem) return setText((value) => value + char);
    const start = elem.selectionStart;
    const end = elem.selectionEnd;
    setText(text.slice(0, start) + char + text.slice(end));
    requestAnimationFrame(() => {
      elem.focus();
      elem.setSelectionRange(start + char.length, start + char.length);
    });
  };

  const handleSynthesize = async (event) => {
    event?.preventDefault();
    const cleanText = text.trim();
    if (!cleanText) return setError('Écrivez une phrase en wolof avant de lancer la lecture.');
    setIsGenerating(true);
    setError(null);
    try {
      const response = await fetch('/api/synthesize', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'ngrok-skip-browser-warning': 'true',
        },
        body: JSON.stringify({
          text: cleanText,
          length_scale: Number(lengthScale),
          noise_scale: Number(noiseScale),
        }),
      });
      if (!response.ok) {
        const detail = await response.json().catch(() => ({}));
        throw new Error(detail.detail || 'La lecture n’a pas pu être préparée.');
      }
      const duration = Number(response.headers.get('X-Audio-Duration')) || 0;
      const inferenceTime = response.headers.get('X-Inference-Time');
      const url = URL.createObjectURL(await response.blob());
      setAudioUrl(url);
      setCurrentDuration(duration);
      setCurrentInferenceTime(inferenceTime);
      setHistory((items) => [
        {
          id: String(Date.now()),
          text: cleanText,
          audioUrl: url,
          duration,
          inferenceTime,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
        ...items.slice(0, 19),
      ]);
    } catch (err) {
      setError(err.message || 'Le service de lecture est indisponible.');
    } finally {
      setIsGenerating(false);
    }
  };

  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
  const selectText = (value) => {
    setText(value);
    requestAnimationFrame(() => textareaRef.current?.focus());
  };

  return (
    <div id="top" className="min-h-screen text-stone-900 transition-colors duration-300 dark:text-stone-100">
      <Navbar
        serverStatus={serverStatus}
        isDark={isDark}
        onToggleTheme={() => setIsDark((value) => !value)}
      />

      <main className="mx-auto w-full max-w-6xl px-5 pb-14 pt-10 sm:px-8 sm:pt-16">
        <section className="grid items-end gap-8 border-b border-stone-300 pb-10 dark:border-stone-800 lg:grid-cols-[1.4fr_.6fr]">
          <div>
            <p className="eyebrow">Lecture en wolof</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight text-stone-950 dark:text-stone-50 sm:text-5xl">
              Donnez une voix à vos mots.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-stone-600 dark:text-stone-400">
              Écrivez une phrase, ajustez le rythme si besoin, puis écoutez-la. Une expérience pensée
              pour rester simple et naturelle.
            </p>
          </div>
          <p className="border-l-2 border-amber-600 pl-4 text-sm leading-6 text-stone-600 dark:border-amber-500/80 dark:text-stone-400">
            Utilisez les caractères wolof pour une prononciation plus juste.
          </p>
        </section>

        {error && (
          <div className="mt-7 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 dark:text-red-400" />
            <div>
              <strong>Un problème est survenu.</strong>
              <p className="mt-0.5">{error}</p>
            </div>
            <button
              type="button"
              onClick={() => setError(null)}
              className="ml-auto underline underline-offset-2 hover:opacity-80"
            >
              Fermer
            </button>
          </div>
        )}

        <section className="mt-8 rounded-2xl border border-stone-300 bg-white p-5 shadow-[0_20px_60px_-35px_rgba(41,37,36,.45)] transition-colors dark:border-stone-800 dark:bg-[#1b1917] dark:shadow-[0_24px_60px_-30px_rgba(0,0,0,0.85)] sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="eyebrow">Votre texte</p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-stone-950 dark:text-stone-50">
                Que souhaitez-vous faire entendre ?
              </h2>
            </div>
            <span className="rounded-full bg-stone-100 px-3 py-1.5 text-xs font-medium text-stone-600 dark:border dark:border-stone-800 dark:bg-[#24211e] dark:text-stone-300">
              {wordCount} {wordCount > 1 ? 'mots' : 'mot'}
            </span>
          </div>

          <div className="mt-6">
            <SpecialCharsToolbar
              onInsertChar={handleInsertChar}
              onNormalizeText={() => setText((value) => value.toLowerCase())}
            />
          </div>

          <label htmlFor="wolof-input" className="sr-only">
            Texte en wolof
          </label>
          <textarea
            id="wolof-input"
            ref={textareaRef}
            rows={6}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') handleSynthesize(e);
            }}
            placeholder="Écrivez votre phrase ici…"
            className="mt-4 w-full resize-y rounded-xl border border-stone-200 bg-stone-50 p-5 text-lg leading-8 text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-amber-600 focus:bg-white focus:ring-4 focus:ring-amber-100 dark:border-stone-700/80 dark:bg-[#141210] dark:text-stone-100 dark:placeholder:text-stone-500 dark:focus:border-amber-500 dark:focus:bg-[#161412] dark:focus:ring-amber-500/20"
          />

          <div className="mt-3 flex items-center justify-between gap-3 text-xs text-stone-500 dark:text-stone-400">
            <span>Ctrl + Entrée pour écouter</span>
            <button
              type="button"
              onClick={() => setText('')}
              className="font-medium transition hover:text-stone-900 dark:hover:text-stone-100"
            >
              Effacer
            </button>
          </div>

          <div className="mt-7 border-t border-stone-200 pt-5 dark:border-stone-800">
            <button
              type="button"
              onClick={() => setShowAdvanced(!showAdvanced)}
              aria-expanded={showAdvanced}
              className="flex items-center gap-2 text-sm font-semibold text-stone-700 transition hover:text-stone-950 dark:text-stone-300 dark:hover:text-amber-400"
            >
              <SlidersHorizontal className="h-4 w-4" /> Réglages d’écoute{' '}
              <ChevronDown className={`h-4 w-4 transition ${showAdvanced ? 'rotate-180' : ''}`} />
            </button>

            {showAdvanced && (
              <div className="mt-5 grid gap-6 rounded-xl bg-stone-50 p-5 dark:border dark:border-stone-800/80 dark:bg-[#141210] sm:grid-cols-2">
                <label className="block">
                  <span className="flex justify-between text-sm font-medium text-stone-800 dark:text-stone-200">
                    Rythme{' '}
                    <output className="font-semibold tabular-nums text-amber-700 dark:text-amber-400">
                      {Number(lengthScale).toFixed(2)}
                    </output>
                  </span>
                  <input
                    type="range"
                    min="0.6"
                    max="1.6"
                    step="0.05"
                    value={lengthScale}
                    onChange={(e) => setLengthScale(e.target.value)}
                    className="range mt-3 w-full cursor-pointer"
                  />
                  <span className="mt-2 block text-xs text-stone-500 dark:text-stone-400">
                    Rapide à gauche, plus posé à droite.
                  </span>
                </label>

                <label className="block">
                  <span className="flex justify-between text-sm font-medium text-stone-800 dark:text-stone-200">
                    Intonation{' '}
                    <output className="font-semibold tabular-nums text-amber-700 dark:text-amber-400">
                      {Number(noiseScale).toFixed(2)}
                    </output>
                  </span>
                  <input
                    type="range"
                    min="0.1"
                    max="1"
                    step="0.01"
                    value={noiseScale}
                    onChange={(e) => setNoiseScale(e.target.value)}
                    className="range mt-3 w-full cursor-pointer"
                  />
                  <span className="mt-2 block text-xs text-stone-500 dark:text-stone-400">
                    Stable à gauche, plus nuancée à droite.
                  </span>
                </label>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={handleSynthesize}
            disabled={isGenerating || !text.trim()}
            className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-stone-950 px-6 py-4 text-sm font-semibold text-white transition hover:bg-amber-700 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-45 dark:bg-amber-500 dark:text-stone-950 dark:hover:bg-amber-400"
          >
            {isGenerating ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Préparation de la lecture…
              </>
            ) : (
              <>
                <Volume2 className="h-4 w-4" /> Écouter la phrase
              </>
            )}
          </button>

          {audioUrl && (
            <AudioPlayer
              audioUrl={audioUrl}
              duration={currentDuration}
              inferenceTime={currentInferenceTime}
              text={text}
            />
          )}

          <HistoryList
            history={history}
            onPlayHistory={(item) => {
              setAudioUrl(item.audioUrl);
              setCurrentDuration(item.duration);
              setCurrentInferenceTime(item.inferenceTime);
              setText(item.text);
            }}
            onSelectText={selectText}
            onClearHistory={() => setHistory([])}
          />
        </section>

        <section className="mt-12">
          <SampleCards onSelectSample={selectText} />
        </section>
      </main>

      <footer className="border-t border-stone-300 px-5 py-8 text-xs text-stone-500 dark:border-stone-800 dark:text-stone-400">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 sm:flex-row">
          <p className="text-center sm:text-left">
            Wolof Voice · Synthèse vocale propulsée par le modèle{' '}
            <a
              href="https://huggingface.co/AIHubSN/Kiriku-Wolof-TTS"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-stone-800 underline decoration-amber-600/50 underline-offset-4 transition hover:text-amber-700 dark:text-stone-200 dark:decoration-amber-400/50 dark:hover:text-amber-400"
            >
              Kiriku-Wolof-TTS
            </a>
          </p>
          <p className="text-center sm:text-right">
            Modèle développé par{' '}
            <a
              href="https://huggingface.co/AIHubSN"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-amber-700 underline decoration-amber-600/40 underline-offset-4 transition hover:text-amber-800 dark:text-amber-400 dark:decoration-amber-400/40 dark:hover:text-amber-300"
            >
              AI Hub Senegal (AIHubSN)
            </a>{' '}
            · Architecture{' '}
            <a
              href="https://arxiv.org/abs/2106.06103"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-stone-700 transition hover:text-stone-950 dark:text-stone-300 dark:hover:text-stone-100"
            >
              VITS
            </a>{' '}
            / {' '}
            <a
              href="https://github.com/coqui-ai/TTS"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-stone-700 transition hover:text-stone-950 dark:text-stone-300 dark:hover:text-stone-100"
            >
              Coqui TTS
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
