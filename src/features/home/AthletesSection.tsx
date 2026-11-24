import React from 'react';
import { Sparkles, Heart } from 'lucide-react';

export const AthletesSection: React.FC = () => {
  const athleteMoments = [
    {
      id: 'atleta-foco',
      image: '/images/athletes/atleta-destaque-1.webp',
      alt: 'Jovem atleta da ACEFF Futsal uniformizado com postura focada',
      title: 'Foco e Dedicação',
      tag: 'Comprometimento',
      description:
        'A postura e a seriedade de quem compreende o valor do treinamento e do respeito às orientações da comissão técnica.'
    },
    {
      id: 'atleta-habilidade',
      image: '/images/athletes/atleta-conducao-bola.webp',
      alt: 'Atleta mirim da ACEFF conduzindo a bola com habilidade na quadra',
      title: 'Habilidade & Fundamentos',
      tag: 'Técnica Individual',
      description:
        'O controle de bola e a visão de jogo desenvolvidos desde os primeiros passos na escolinha de futsal.'
    },
    {
      id: 'comemoracao-gol',
      image: '/images/celebrations/comemoracao-gol.webp',
      alt: 'Vibração de atleta após lance decisivo em partida oficial',
      title: 'A Vibração da Conquista',
      tag: 'Emoção Esportiva',
      description:
        'Momentos espontâneos de comemoração e alegria compartilhados com toda a equipe e os torcedores.'
    },
    {
      id: 'formacao-equipe',
      image: '/images/matches/formacao-time-quadra.webp',
      alt: 'Equipe alinhada em quadra antes da partida oficial',
      title: 'União e Companheirismo',
      tag: 'Coletividade',
      description:
        'A formação perfilada em quadra que representa a força do coletivo e o orgulho de defender a ACEFF.'
    }
  ];

  return (
    <section className="py-24 bg-slate-900/40 relative border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Nossos Atletas</span>
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-100 uppercase tracking-tight">
            Talentos e Momentos em Destaque
          </h2>
          <p className="mt-4 text-slate-400 text-base leading-relaxed">
            Cada jogo e treinamento revelam a energia, o esforço e a paixão das
            novas gerações que vestem a camisa da ACEFF Futsal em Toledo.
          </p>
        </div>

        {/* Moments Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {athleteMoments.map((m) => (
            <div
              key={m.id}
              className="rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden group hover:border-amber-500/50 transition-all duration-300 shadow-xl flex flex-col justify-between"
            >
              <div>
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={m.image}
                    alt={m.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-950/80 text-amber-400 text-[11px] font-bold uppercase backdrop-blur-sm border border-slate-800">
                    {m.tag}
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="font-bold text-slate-100 text-base group-hover:text-amber-400 transition-colors">
                    {m.title}
                  </h3>
                  <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                    {m.description}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-0 border-t border-slate-900 mt-2 flex items-center justify-between text-slate-400 text-[11px]">
                <span className="flex items-center gap-1">
                  <Heart className="w-3 h-3 text-red-500" />
                  <span>ACEFF Toledo</span>
                </span>
                <span>Registro Oficial</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
