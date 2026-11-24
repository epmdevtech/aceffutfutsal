import React from 'react';

const trainingTopics = [
  {
    title: 'Fundamentos com a bola',
    description: 'Passe, domínio, condução e finalização em situações de jogo.'
  },
  {
    title: 'Leitura de jogo',
    description: 'Ocupar espaços, marcar e escolher quando passar ou finalizar.'
  },
  {
    title: 'Respeito às regras',
    description: 'Conviver com colegas, adversários, árbitros e treinadores.'
  },
  {
    title: 'Trabalho em equipe',
    description:
      'Conversar em quadra, oferecer apoio e construir jogadas em conjunto.'
  },
  {
    title: 'Competição',
    description: 'Aprender com erros e lidar com vitórias e derrotas.'
  }
];

export const MethodologySection: React.FC = () => {
  return (
    <section className="border-t border-line bg-surface py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-16">
          <div>
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl md:text-5xl">
              Como se aprende futsal
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              A formação pelo futsal reúne prática com a bola, leitura de jogo e
              convivência em equipe.
            </p>

            <dl className="mt-7">
              {trainingTopics.map(({ title, description }) => (
                <div key={title} className="border-t border-line py-3">
                  <dt className="font-bold">{title}</dt>
                  <dd className="mt-1 text-sm text-muted">{description}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="space-y-6">
            <figure className="overflow-hidden rounded-panel border border-line bg-background">
              <img
                src="/images/institutional/treinador-orientacao.webp"
                alt="Treinador da ACEFF Futsal orientando atletas na quadra"
                className="h-[400px] w-full object-cover"
                loading="lazy"
              />
              <figcaption className="px-4 py-3 text-sm text-muted">
                Orientação aos atletas durante uma atividade da ACEFF.
              </figcaption>
            </figure>

            <div className="border-t border-line pt-4">
              <h3 className="font-bold">Treinos em Toledo</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Consulte a ACEFF para saber como são as atividades e quais
                turmas estão disponíveis.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
