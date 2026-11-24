import React from 'react';

export const AthletesSection: React.FC = () => {
  const athleteMoments = [
    {
      id: 'atleta-foco',
      image: '/images/athletes/atleta-destaque-1.webp',
      alt: 'Jovem atleta da ACEFF Futsal uniformizado com postura focada',
      title: 'Atleta em quadra',
      description: 'Jovem atleta com o uniforme da ACEFF Futsal.'
    },
    {
      id: 'atleta-habilidade',
      image: '/images/athletes/atleta-conducao-bola.webp',
      alt: 'Atleta mirim da ACEFF conduzindo a bola com habilidade na quadra',
      title: 'Condução de bola',
      description: 'Movimento de condução de bola durante atividade em quadra.'
    },
    {
      id: 'comemoracao-gol',
      image: '/images/celebrations/comemoracao-gol.webp',
      alt: 'Atleta comemora em quadra',
      title: 'Comemoração em quadra',
      description: 'Foto de uma comemoração da ACEFF.'
    },
    {
      id: 'formacao-equipe',
      image: '/images/matches/formacao-time-quadra.webp',
      alt: 'Equipe da ACEFF alinhada em quadra',
      title: 'Equipe reunida',
      description: 'Equipe perfilada no ginásio da competição.'
    }
  ];

  return (
    <section className="py-16 md:py-20 bg-surface relative border-t border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground tracking-tight">
            Atletas da ACEFF
          </h2>
          <p className="mt-4 text-muted text-base leading-relaxed">
            Registros de treinos, jogos e momentos de equipe em Toledo.
          </p>
        </div>

        {/* Moments Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {athleteMoments.map((m) => (
            <div key={m.id} className="border-t border-line pt-4">
              <div>
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={m.image}
                    alt={m.alt}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>

                <div className="pt-4">
                  <h3 className="font-bold text-foreground text-base">
                    {m.title}
                  </h3>
                  <p className="mt-2 text-xs text-muted leading-relaxed">
                    {m.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
