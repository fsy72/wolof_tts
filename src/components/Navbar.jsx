import React from 'react';
import { Moon, Sun } from 'lucide-react';

export default function Navbar({ serverStatus, isDark, onToggleTheme }) {
  const label = serverStatus.online
    ? 'Service disponible'
    : serverStatus.loading
      ? 'Mise en route'
      : 'Service indisponible';

  return (
    <header className="sticky top-0 z-30 border-b border-stone-300 bg-[#f7f5f0]/90 backdrop-blur-md transition-colors dark:border-stone-800 dark:bg-[#121110]/85">
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="flex items-center gap-3 text-stone-950 transition-colors dark:text-stone-50"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 text-[#fffbeb] shadow-sm">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
              <rect x="3" y="6.5" width="2.5" height="11" rx="1.25" />
              <rect x="6.75" y="9" width="2.5" height="6" rx="1.25" opacity="0.9" />
              <rect x="10.75" y="4.5" width="2.5" height="15" rx="1.25" />
              <rect x="14.75" y="9" width="2.5" height="6" rx="1.25" opacity="0.9" />
              <rect x="18.5" y="6.5" width="2.5" height="11" rx="1.25" />
            </svg>
          </span>
          <span className="text-xl font-bold tracking-tight">
            Wolof Voice
          </span>
        </a>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium text-stone-600 dark:border dark:border-stone-800 dark:bg-[#1b1917] dark:text-stone-300 sm:flex">
            <span
              className={`h-2 w-2 rounded-full ${
                serverStatus.online
                  ? 'bg-emerald-600 dark:bg-emerald-400'
                  : serverStatus.loading
                    ? 'animate-pulse bg-amber-500'
                    : 'bg-red-500'
              }`}
            />
            {label}
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-300 bg-white text-stone-700 transition hover:border-amber-600 hover:text-amber-800 dark:border-stone-700/80 dark:bg-[#1b1917] dark:text-stone-200 dark:hover:border-amber-500 dark:hover:text-amber-400"
            title={isDark ? 'Passer au thème clair' : 'Passer au thème sombre'}
            aria-label={isDark ? 'Passer au thème clair' : 'Passer au thème sombre'}
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
