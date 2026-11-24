import React from 'react';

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
  return (
    <section
      id="hero"
      className="theme-dark relative flex min-h-[min(48rem,100svh)] items-center bg-brand-dark pt-28 pb-16 sm:pt-32"
    >
      <div className="absolute inset-0">
        <picture className="block h-full">
          <source
            media="(max-width: 600px) and (min-height: 720px)"
            srcSet="/images/hero/hero-champion-portrait.webp"
            width={650}
            height={780}
          />
          <img
            src="/images/hero/hero-champion.webp"
            alt="Equipe da ACEFF Futsal reunida em quadra com um troféu"
            className="h-full w-full object-cover"
            fetchPriority="high"
            width={1170}
            height={780}
          />
        </picture>
        <div className="absolute inset-0 bg-brand-dark/75" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-4 text-center sm:px-6 lg:px-8">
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

        <dl className="mx-auto mt-12 grid max-w-4xl gap-4 border-t border-line pt-6 sm:grid-cols-3">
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
