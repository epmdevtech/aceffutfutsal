import React from 'react';
import { Target, Heart, ShieldCheck } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="sobre"
      className="py-24 bg-slate-900/60 relative overflow-hidden border-t border-b border-slate-900"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Images Grid */}
          <div className="space-y-4">
            <div className="relative rounded-2xl overflow-hidden border border-slate-800 shadow-2xl group">
              <img
                src="/images/institutional/idealizadores.webp"
                srcSet="/images/thumbnails/idealizadores-thumb.webp 475w, /images/institutional/idealizadores.webp 1080w"
                sizes="(min-width: 1280px) 37rem, (min-width: 1024px) calc(50vw - 4rem), calc(100vw - 2rem)"
                alt="Idealizadores e liderança da ACEFF Futsal em momento institucional"
                className="w-full h-[420px] object-cover object-top group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
                decoding="async"
                fetchPriority="low"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-slate-950/85 backdrop-blur-md border border-slate-800">
                <span className="text-xs uppercase font-extrabold text-amber-500 tracking-wider">
                  Liderança &amp; Propósito
                </span>
                <p className="text-sm font-semibold text-slate-200 mt-0.5">
                  Idealizadores e coordenadores dedicados ao futuro esportivo de
                  Toledo.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl overflow-hidden border border-slate-800/80 shadow-lg">
                <img
                  src="/images/institutional/familia-aceffut.webp"
                  srcSet="/images/thumbnails/familia-aceffut-thumb.webp 600w, /images/institutional/familia-aceffut.webp 1170w"
                  sizes="(min-width: 1280px) 18rem, (min-width: 1024px) calc(25vw - 2.5rem), calc(50vw - 1.5rem)"
                  alt="Comunidade de pais, responsáveis e atletas da ACEFF Futsal reunidos"
                  className="w-full h-40 object-cover hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  fetchPriority="low"
                />
              </div>
              <div className="rounded-xl overflow-hidden border border-slate-800/80 shadow-lg">
                <img
                  src="/images/institutional/treino-quadra.webp"
                  srcSet="/images/thumbnails/treino-quadra-thumb.webp 600w, /images/institutional/treino-quadra.webp 1920w"
                  sizes="(min-width: 1280px) 18rem, (min-width: 1024px) calc(25vw - 2.5rem), calc(50vw - 1.5rem)"
                  alt="Treinamento e instrução técnica no ginásio de futsal"
                  className="w-full h-40 object-cover hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  fetchPriority="low"
                />
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider mb-4">
              A Nossa História
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-100 uppercase tracking-tight leading-tight">
              Compromisso Real com o Futuro dos Jovens em Toledo
            </h2>
            <p className="mt-6 text-slate-300 leading-relaxed text-base sm:text-lg">
              A <strong>ACEFF Futsal</strong> nasceu do sonho e da determinação
              de profissionais apaixonados pelo esporte que enxergaram no futsal
              uma poderosa ferramenta de transformação social, desenvolvimento
              físico e educação de valores para crianças e jovens em Toledo –
              Paraná.
            </p>
            <p className="mt-4 text-slate-400 leading-relaxed text-sm sm:text-base">
              Atuamos desde os primeiros passos com a bola, acolhendo meninos e
              meninas com carinho e método didático, até o acompanhamento de
              atletas que disputam torneios regionais e estaduais com alto nível
              de competitividade e postura exemplar.
            </p>

            {/* Core Values */}
            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-950 border border-slate-800/80">
                <Target className="w-6 h-6 text-amber-500 shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-slate-100 text-sm uppercase">
                    Formação Integral
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 mt-1">
                    Trabalho técnico contínuo focado em inteligência tática,
                    respeito às regras e superação de limites.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-950 border border-slate-800/80">
                <Heart className="w-6 h-6 text-amber-500 shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-slate-100 text-sm uppercase">
                    Integração Familiar
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 mt-1">
                    Um ambiente esportivo onde pais, mães e responsáveis
                    participam ativamente da jornada dos filhos.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-950 border border-slate-800/80">
                <ShieldCheck className="w-6 h-6 text-amber-500 shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-slate-100 text-sm uppercase">
                    Orgulho de Toledo
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 mt-1">
                    Representamos nosso município com dedicação, honrando as
                    marcas parceiras e a nossa torcida.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
