import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const samples = [
  ['Salaamalekum, na nga def?', 'Bonjour, comment vas-tu ?', 'Saluer'],
  ['Suba ñun ñépp nañu dajé fii ci école bi, bu soobee Yàlla.', 'Demain, nous nous réunirons ici à l’école si Dieu le veut.', 'Quotidien'],
  ['Jërëjëf ci liggéey bu rafet bi.', 'Merci pour ce beau travail.', 'Remercier'],
  ['Dama bëgg jàng làkku wolof ndax dafa neex lool.', 'Je veux apprendre le wolof car cette langue est très belle.', 'Langue'],
  ['Naka la waa kër ga def?', 'Comment va la famille ?', 'Prendre des nouvelles'],
  ['Bëccëg bii dafa sedd lool.', 'Il fait très frais aujourd’hui.', 'Temps'],
];

export default function SampleCards({ onSelectSample }) {
  return (
    <div>
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Pour commencer</p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-stone-950 dark:text-stone-50 sm:text-3xl">
            Quelques phrases
          </h2>
        </div>
        <span className="hidden text-xs text-stone-500 dark:text-stone-400 sm:block">
          Choisissez-en une pour l’écouter
        </span>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {samples.map(([wolof, french, category]) => (
          <button
            key={wolof}
            type="button"
            onClick={() => onSelectSample(wolof)}
            className="group min-h-40 rounded-xl border border-stone-300 bg-[#fbfaf7] p-5 text-left transition hover:-translate-y-0.5 hover:border-amber-600 hover:shadow-lg hover:shadow-stone-200 dark:border-stone-800 dark:bg-[#1b1917] dark:hover:border-amber-500/60 dark:hover:bg-[#221f1c] dark:hover:shadow-black/40"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[.12em] text-amber-700 dark:text-amber-400">
                {category}
              </span>
              <ArrowUpRight className="h-4 w-4 text-stone-400 transition group-hover:text-amber-700 dark:text-stone-500 dark:group-hover:text-amber-400" />
            </div>
            <p className="mt-5 text-base font-semibold leading-6 text-stone-900 dark:text-stone-100">
              {wolof}
            </p>
            <p className="mt-3 text-xs leading-5 text-stone-500 dark:text-stone-400">
              {french}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}
