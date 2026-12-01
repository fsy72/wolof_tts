import React from 'react';
import { History, Play, Trash2 } from 'lucide-react';

export default function HistoryList({ history, onPlayHistory, onSelectText, onClearHistory }) {
  if (!history?.length) return null;

  return (
    <section className="mt-8 border-t border-stone-200 pt-6 dark:border-stone-800">
      <div className="flex items-center justify-between">
        <h3 className="flex items-center gap-2 text-sm font-semibold text-stone-800 dark:text-stone-200">
          <History className="h-4 w-4 text-amber-700 dark:text-amber-400" /> Lectures récentes
        </h3>
        <button
          type="button"
          onClick={onClearHistory}
          className="flex items-center gap-1 text-xs text-stone-500 transition hover:text-red-700 dark:text-stone-400 dark:hover:text-red-400"
        >
          <Trash2 className="h-3.5 w-3.5" /> Effacer
        </button>
      </div>

      <div className="mt-3 max-h-52 space-y-2 overflow-y-auto pr-1">
        {history.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-3 rounded-lg border border-transparent bg-stone-50 p-3 transition dark:border-stone-800/80 dark:bg-[#141210] dark:hover:border-stone-700"
          >
            <button
              type="button"
              onClick={() => onPlayHistory(item)}
              aria-label="Écouter cette phrase"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-stone-900 text-white transition hover:bg-amber-700 dark:bg-stone-800 dark:text-amber-400 dark:hover:bg-amber-500 dark:hover:text-stone-950"
            >
              <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
            </button>
            <button
              type="button"
              onClick={() => onSelectText(item.text)}
              className="min-w-0 flex-1 text-left"
            >
              <p className="truncate text-sm font-medium text-stone-800 dark:text-stone-100">
                {item.text}
              </p>
              <p className="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                {item.timestamp}
                {item.duration ? ` · ${item.duration.toFixed(1)} s` : ''}
              </p>
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
