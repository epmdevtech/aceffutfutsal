import React from 'react';
import { institutionalPhotos } from '../../data/photo-frames';

const formationTopics = [
  {
    title: 'Iniciação ao rendimento',
    description: 'Consulte as turmas por faixa etária'
  },
  {
    title: 'Famílias e comunidade',
    description: 'Acompanhe as atividades da ACEFF'
  },
  {
    title: 'Trabalho em equipe',
    description: 'Fundamentos e convivência em quadra'
  }
];

export const HeroSection: React.FC = () => {
  // The desktop crop and vertical space follow the team and trophy in the original.
  return (
    <section
      id="hero"
      className="theme-dark relative flex min-h-[min(48rem,100svh)] items-center overflow-hidden bg-brand-dark pt-28 pb-16 sm:pt-32 lg:min-h-[max(48rem,calc(53.9vw+6rem))] lg:pt-[max(25rem,calc(25vw+6.5rem))]"
    >
      <div className="mx-auto w-full max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <div className="relative z-10">
          <h1 className="mx-auto max-w-4xl text-balance text-4xl font-black tracking-tight text-foreground sm:text-6xl">
            Formação no futsal em Toledo
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Conheça a ACEFF Futsal e saiba como entrar em contato para consultar
            as turmas.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <a href="#matricula" className="action-primary px-6 py-3 text-sm">
              Informações sobre matrículas
            </a>
            <a href="#sobre" className="action-secondary px-6 py-3 text-sm">
              Conheça a ACEFF
            </a>
          </div>
        </div>

        <div className="pointer-events-none -mx-4 mt-8 sm:-mx-6 lg:absolute lg:inset-x-0 lg:top-[min(0px,calc(5.25rem-7.86vw))] lg:bottom-0 lg:m-0">
          <img
            {...institutionalPhotos.hero}
            sizes="100vw"
            alt="Equipe da ACEFF Futsal reunida em quadra com um troféu"
            className="block h-auto w-full lg:min-h-full lg:object-cover lg:object-top"
            fetchPriority="high"
          />
          <div className="absolute inset-0 hidden bg-brand-dark/68 lg:block" />
        </div>

        <dl className="relative z-10 mx-auto mt-8 grid max-w-4xl gap-4 border-t border-line pt-6 sm:grid-cols-3 lg:mt-12">
          {formationTopics.map(({ title, description }) => (
            <div key={title}>
              <dt className="text-sm font-bold text-foreground">{title}</dt>
              <dd className="mt-1 text-sm text-muted">{description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
