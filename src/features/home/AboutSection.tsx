import React from 'react';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="sobre"
      className="py-16 md:py-20 bg-surface relative overflow-hidden border-t border-b border-line"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Images Grid */}
          <div className="space-y-4">
            <div className="relative rounded-panel overflow-hidden border border-line group">
              <img
                src="/images/institutional/idealizadores.webp"
                srcSet="/images/thumbnails/idealizadores-thumb.webp 475w, /images/institutional/idealizadores.webp 1080w"
                sizes="(min-width: 1280px) 37rem, (min-width: 1024px) calc(50vw - 4rem), calc(100vw - 2rem)"
                alt="Idealizadores e liderança da ACEFF Futsal em momento institucional"
                className="w-full h-[420px] object-cover object-top"
                loading="lazy"
                decoding="async"
                fetchPriority="low"
              />

              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-panel bg-background border border-line">
                <span className="text-xs uppercase font-extrabold text-accent tracking-wider">
                  Registro institucional
                </span>
                <p className="text-sm font-semibold text-foreground mt-0.5">
                  Idealizadores e comunidade da ACEFF Futsal.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-panel overflow-hidden border border-line">
                <img
                  src="/images/institutional/familia-aceffut.webp"
                  srcSet="/images/thumbnails/familia-aceffut-thumb.webp 600w, /images/institutional/familia-aceffut.webp 1170w"
                  sizes="(min-width: 1280px) 18rem, (min-width: 1024px) calc(25vw - 2.5rem), calc(50vw - 1.5rem)"
                  alt="Comunidade de pais, responsáveis e atletas da ACEFF Futsal reunidos"
                  className="w-full h-40 object-cover"
                  loading="lazy"
                  decoding="async"
                  fetchPriority="low"
                />
              </div>
              <div className="rounded-panel overflow-hidden border border-line">
                <img
                  src="/images/institutional/treino-quadra.webp"
                  srcSet="/images/thumbnails/treino-quadra-thumb.webp 600w, /images/institutional/treino-quadra.webp 1920w"
                  sizes="(min-width: 1280px) 18rem, (min-width: 1024px) calc(25vw - 2.5rem), calc(50vw - 1.5rem)"
                  alt="Treinamento e instrução técnica no ginásio de futsal"
                  className="w-full h-40 object-cover"
                  loading="lazy"
                  decoding="async"
                  fetchPriority="low"
                />
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground tracking-tight leading-tight">
              Sobre a ACEFF Futsal
            </h2>
            <p className="mt-6 text-muted leading-relaxed text-base sm:text-lg">
              A ACEFF Futsal atua na formação esportiva de crianças e jovens em
              Toledo, Paraná.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted">
              As fotos registram treinos, jogos e encontros da comunidade.
              Consulte a coordenação para conhecer as atividades.
            </p>

            <div className="mt-8 space-y-4">
              <div className="border-t border-line py-3">
                <div>
                  <h3 className="font-bold text-foreground text-sm uppercase">
                    Formação Integral
                  </h3>
                  <p className="text-xs sm:text-sm text-muted mt-1">
                    Fundamentos do futsal, respeito às regras e convivência em
                    equipe.
                  </p>
                </div>
              </div>

              <div className="border-t border-line py-3">
                <div>
                  <h3 className="font-bold text-foreground text-sm uppercase">
                    Integração Familiar
                  </h3>
                  <p className="text-xs sm:text-sm text-muted mt-1">
                    Pais e responsáveis podem acompanhar as atividades dos
                    atletas.
                  </p>
                </div>
              </div>

              <div className="border-t border-line py-3">
                <div>
                  <h3 className="font-bold text-foreground text-sm uppercase">
                    Futsal em Toledo
                  </h3>
                  <p className="text-xs sm:text-sm text-muted mt-1">
                    Acompanhe as fotos e notícias das equipes da ACEFF.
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
