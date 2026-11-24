import React from 'react';
import { ChevronRight } from 'lucide-react';

export const CompetitionsSection: React.FC = () => {
  return (
    <section
      id="competicoes"
      className="py-24 bg-slate-950 relative border-t border-slate-900"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider mb-4">
              Competições &amp; Conquistas
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-100 uppercase tracking-tight">
              A ACEFF em Quadra
            </h2>
            <p className="mt-3 text-slate-400 max-w-2xl text-base">
              A participação em campeonatos coroa a dedicação dos treinos,
              ensina a lidar com a pressão e constrói memórias inesquecíveis
              para nossos atletas.
            </p>
          </div>

          <a
            href="/campeonatos"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-900 border border-slate-800 hover:border-amber-500/50 text-slate-200 hover:text-amber-400 font-bold text-xs uppercase tracking-wider transition-colors shrink-0"
          >
            <span>Ver Todas as Competições</span>
            <ChevronRight className="w-4 h-4" />
          </a>
        </div>

        <a
          href="#galeria"
          className="block overflow-hidden rounded-2xl border border-slate-800 bg-slate-900"
        >
          <img
            src="/images/championships/campeao-equipe.webp"
            alt="Equipe da ACEFF Futsal reunida em quadra com um troféu"
            className="h-64 w-full object-cover md:h-80"
            loading="lazy"
          />
          <span className="block p-4 font-bold text-amber-400">
            Ver fotos na galeria
          </span>
        </a>
      </div>
    </section>
  );
};
