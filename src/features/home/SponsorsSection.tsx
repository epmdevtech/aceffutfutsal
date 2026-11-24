import React from 'react';
import { sponsors } from '@/data/sponsors';
import { ExternalLink, HelpCircle } from 'lucide-react';

export const SponsorsSection: React.FC = () => {
  return (
    <section
      id="patrocinadores"
      className="py-16 md:py-20 bg-surface relative border-t border-line"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground tracking-tight">
            Apoiadores
          </h2>
          <p className="mt-4 text-muted text-base leading-relaxed">
            Referências registradas nas atividades divulgadas da ACEFF Futsal.
          </p>
        </div>

        {/* Disclaimer Note */}
        <div className="mb-12 p-4 rounded-panel bg-background border border-line flex items-start gap-3 max-w-3xl mx-auto text-xs text-muted">
          <HelpCircle className="w-4 h-4 text-accent shrink-0 mt-0.5" />
          <p>
            Marcas vistas em uniformes ou divulgações. Os vínculos atuais
            aguardam confirmação da ACEFF.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {sponsors.map((sp) => (
            <div
              key={sp.id}
              className="border-t border-line py-4 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-accent-soft text-accent">
                    {sp.isConfirmed ? sp.role : 'Vínculo a confirmar'}
                  </span>
                  <span className="text-[10px] text-muted">{sp.category}</span>
                </div>

                <h3 className="font-bold text-foreground text-sm mt-2 group-hover:text-accent-hover transition-colors">
                  {sp.name}
                </h3>
                <p className="text-xs text-muted mt-1">{sp.handle}</p>
                <p className="text-[11px] text-muted mt-2 italic">
                  {sp.statusNote}
                </p>
              </div>

              {sp.instagramUrl && (
                <div className="mt-4 pt-3 border-t border-line flex items-center justify-end">
                  <a
                    href={sp.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-muted hover:text-accent-hover transition-colors"
                  >
                    <span>
                      Ver no Instagram
                      <span className="sr-only">: {sp.name}</span>
                    </span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-16 text-center p-8 border-t border-line max-w-4xl mx-auto">
          <h3 className="text-xl sm:text-2xl font-black text-foreground uppercase">
            Parcerias com a ACEFF
          </h3>
          <p className="mt-2 text-xs sm:text-sm text-muted max-w-xl mx-auto">
            Entre em contato com a ACEFF para conversar sobre apoio ao futsal.
          </p>
          <a
            href="#matricula"
            className="action-primary mt-6 px-6 py-3 text-sm"
          >
            Fale com a ACEFF
          </a>
        </div>
      </div>
    </section>
  );
};
