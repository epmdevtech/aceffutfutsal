import React from 'react';
import { Shield, Zap, Award, Compass, HeartHandshake } from 'lucide-react';

export const MethodologySection: React.FC = () => {
  const pillars = [
    {
      icon: Zap,
      title: 'Fundamentos Técnicos',
      description:
        'Domínio de bola, passe com as duas pernas, finalização e leitura espacial trabalhados desde o início.'
    },
    {
      icon: Compass,
      title: 'Inteligência Tática',
      description:
        'Compreensão de coberturas, transições rápidas e tomada de decisão dinâmica sob pressão.'
    },
    {
      icon: Shield,
      title: 'Disciplina e Respeito',
      description:
        'Pontualidade, respeito a árbitros, adversários, companheiros de equipe e comissão técnica.'
    },
    {
      icon: HeartHandshake,
      title: 'Trabalho em Equipe',
      description:
        'A certeza de que nenhuma jogada individual supera a força e a união do grupo unido.'
    },
    {
      icon: Award,
      title: 'Espírito Competitivo Saudável',
      description:
        'Vencer com humildade e aprender com as adversidades, encarando o erro como degrau de aprendizado.'
    }
  ];

  return (
    <section className="py-24 bg-slate-900/50 border-t border-slate-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Text and Pillars */}
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider mb-4">
              Pilares da ACEFF
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-100 uppercase tracking-tight leading-tight">
              Metodologia de Ensino Focada no Atleta
            </h2>
            <p className="mt-4 text-slate-400 leading-relaxed text-base">
              Acreditamos que a formação esportiva verdadeira vai além de
              táticas em quadra. Ela molda o caráter, a resiliência emocional e
              a capacidade do jovem de cooperar em comunidade.
            </p>

            <div className="mt-8 space-y-4">
              {pillars.map((p, i) => {
                const Icon = p.icon;
                return (
                  <div
                    key={i}
                    className="flex items-start gap-4 p-4 rounded-xl bg-slate-950/80 border border-slate-800"
                  >
                    <div className="p-2.5 rounded-lg bg-amber-500/10 text-amber-400 shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-100 text-sm uppercase">
                        {p.title}
                      </h3>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                        {p.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Images */}
          <div className="space-y-6">
            <div className="relative rounded-2xl overflow-hidden border border-slate-800 shadow-2xl group">
              <img
                src="/images/institutional/treinador-orientacao.webp"
                alt="Treinador da ACEFF Futsal orientando atletas na quadra"
                className="w-full h-[400px] object-cover object-center group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-slate-950/90 backdrop-blur-md border border-slate-800">
                <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                  Apoio e Diálogo
                </span>
                <p className="text-sm text-slate-200 mt-1 font-semibold">
                  Acompanhamento técnico próximo, encorajando o desenvolvimento
                  contínuo de cada jogador.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-gradient-to-br from-red-950/40 via-slate-900 to-slate-950 border border-red-900/30">
              <h4 className="font-black text-amber-400 text-base uppercase tracking-wider">
                Compromisso com Toledo
              </h4>
              <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                Nossa metodologia é construída diariamente com base na realidade
                local, valorizando os talentos de Toledo e incentivando a
                prática contínua de atividades saudáveis.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
