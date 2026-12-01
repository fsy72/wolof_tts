import React from 'react';

const chars = [
  { char: 'ñ', name: 'eñe' },
  { char: 'ë', name: 'e tréma' },
  { char: 'é', name: 'e accent aigu' },
  { char: 'à', name: 'a accent grave' },
  { char: 'ŋ', name: 'eng' },
];

export default function SpecialCharsToolbar({ onInsertChar, onNormalizeText }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-xs font-semibold uppercase tracking-[.13em] text-stone-500 dark:text-stone-400">
        Caractères
      </span>
      {chars.map(({ char, name }) => (
        <button
          key={char}
          type="button"
          onClick={() => onInsertChar(char)}
          title={`Insérer ${name}`}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-stone-200 bg-white text-base font-semibold text-stone-800 transition hover:border-amber-600 hover:bg-amber-50 active:scale-95 dark:border-stone-700/80 dark:bg-[#24211e] dark:text-stone-100 dark:hover:border-amber-500/70 dark:hover:bg-amber-500/15 dark:hover:text-amber-300"
        >
          {char}
        </button>
      ))}
      <button
        type="button"
        onClick={onNormalizeText}
        className="ml-1 text-xs font-medium text-stone-500 underline decoration-stone-300 underline-offset-4 transition hover:text-stone-900 dark:text-stone-400 dark:decoration-stone-700 dark:hover:text-amber-300 dark:hover:decoration-amber-400"
      >
        Passer en minuscules
      </button>
    </div>
  );
}
