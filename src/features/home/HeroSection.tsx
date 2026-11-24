import React from 'react';
import { ChevronRight, Award, Shield, Users } from 'lucide-react';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="hero"
      className="relative min-h-[90vh] flex items-center justify-center pt-24 pb-16 overflow-hidden"
    >
      {/* Background Image with High Quality Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero/hero-champion.webp"
          alt="Equipe da ACEFF Futsal reunida na quadra com um troféu"
          className="w-full h-full object-cover object-center transform scale-105 transition-transform duration-1000"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-slate-950/60" />
        <div className="absolute inset-0 bg-radial from-transparent via-slate-950/40 to-slate-950/90" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Top Tagline */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/90 border border-amber-500/40 backdrop-blur-md text-amber-400 text-xs sm:text-sm font-extrabold uppercase tracking-widest shadow-lg mb-6">
          <Shield className="w-4 h-4 text-amber-400" />
          <span>Futsal &amp; Formação de Atletas • Toledo - PR</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-slate-100 uppercase tracking-tight max-w-5xl mx-auto leading-tight sm:leading-none">
          MAIS QUE FUTSAL.{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-500 to-red-500 block sm:inline">
            FORMAÇÃO PARA A VIDA.
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-6 text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto font-normal leading-relaxed">
          Da iniciação ao rendimento, preparando crianças e jovens dentro e fora
          das quadras com disciplina, trabalho em equipe e paixão pelo esporte.
        </p>

        {/* Action Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#matricula"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-red-700 to-amber-600 hover:from-red-600 hover:to-amber-500 text-white font-black text-sm uppercase tracking-wider px-8 py-4 rounded-full shadow-xl shadow-red-900/40 hover:shadow-amber-500/20 transform hover:-translate-y-0.5 transition-all focus:outline-none focus:ring-2 focus:ring-amber-400"
          >
            <span>Tenho interesse em uma aula experimental</span>
            <ChevronRight className="w-5 h-5" />
          </a>

          <a
            href="#sobre"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-slate-900/80 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-700 font-bold text-sm uppercase tracking-wider px-8 py-4 rounded-full backdrop-blur-md transition-all focus:outline-none focus:ring-2 focus:ring-slate-400"
          >
            <span>Conheça a ACEFF</span>
          </a>
        </div>

        {/* Quick Highlights Grid */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto pt-8 border-t border-slate-800/80">
          <div className="flex items-center justify-center gap-3 p-4 rounded-xl bg-slate-900/60 border border-slate-800/60 backdrop-blur-sm">
            <Award className="w-6 h-6 text-amber-400 shrink-0" />
            <div className="text-left">
              <span className="block font-black text-slate-100 text-sm uppercase">
                Iniciação ao Rendimento
              </span>
              <span className="text-xs text-slate-400">
                Do Sub-07 ao Sub-17
              </span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 p-4 rounded-xl bg-slate-900/60 border border-slate-800/60 backdrop-blur-sm">
            <Users className="w-6 h-6 text-amber-400 shrink-0" />
            <div className="text-left">
              <span className="block font-black text-slate-100 text-sm uppercase">
                Comunidade &amp; Família
              </span>
              <span className="text-xs text-slate-400">
                Ambiente acolhedor e seguro
              </span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 p-4 rounded-xl bg-slate-900/60 border border-slate-800/60 backdrop-blur-sm">
            <Shield className="w-6 h-6 text-amber-400 shrink-0" />
            <div className="text-left">
              <span className="block font-black text-slate-100 text-sm uppercase">
                Valores e Disciplina
              </span>
              <span className="text-xs text-slate-400">
                Educação esportiva sólida
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
