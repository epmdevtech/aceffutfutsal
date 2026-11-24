import React from 'react';

export const CompetitionsSection: React.FC = () => {
  return (
    <section
      id="competicoes"
      className="py-16 md:py-20 bg-background relative border-t border-line"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground tracking-tight">
              A ACEFF em quadra
            </h2>
            <p className="mt-3 text-muted max-w-2xl text-base">
              Acompanhe as competições e veja fotos das equipes em quadra.
            </p>
          </div>

          <a
            href="/campeonatos"
            className="action-secondary shrink-0 px-5 py-2 text-sm"
          >
            <span>Ver campeonatos</span>
          </a>
        </div>

        <a
          href="#galeria"
          className="block overflow-hidden rounded-panel border border-line bg-surface"
        >
          <img
            src="/images/championships/campeao-equipe.webp"
            alt="Equipe da ACEFF Futsal reunida em quadra com um troféu"
            className="h-64 w-full object-cover md:h-80"
            loading="lazy"
          />
          <span className="block p-4 font-bold text-accent">
            Ver fotos na galeria
          </span>
        </a>
      </div>
    </section>
  );
};
