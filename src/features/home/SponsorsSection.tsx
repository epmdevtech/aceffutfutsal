import React from 'react';
import { sponsors } from '@/data/sponsors';
import { Shield, ExternalLink, HelpCircle } from 'lucide-react';

export const SponsorsSection: React.FC = () => {
  return (
    <section
      id="patrocinadores"
      className="py-24 bg-slate-900/50 relative border-t border-slate-900"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider mb-4">
            <Shield className="w-3.5 h-3.5" />
            <span>Parcerias &amp; Apoio</span>
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-100 uppercase tracking-tight">
            Marcas que Fortalecem o Esporte em Toledo
          </h2>
          <p className="mt-4 text-slate-400 text-base leading-relaxed">
            Reconhecimento institucional aos apoiadores, cooperativas, empresas
            e parceiros identificados que incentivam as categorias de formação
            da ACEFF Futsal.
          </p>
        </div>

        {/* Disclaimer Note */}
        <div className="mb-12 p-4 rounded-xl bg-slate-950/80 border border-slate-800 flex items-start gap-3 max-w-3xl mx-auto text-xs text-slate-400">
          <HelpCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
          <p>
            <strong>Aviso de Transparência:</strong> As marcas e perfis abaixo
            representam referências visuais e parceiros históricos presentes nos
            uniformes e divulgações. A estrutura está preparada para receber
            logotipos oficiais e links validados com a diretoria.
          </p>
        </div>

        {/* Sponsors Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {sponsors.map((sp) => (
            <div
              key={sp.id}
              className="p-5 rounded-2xl bg-slate-950 border border-slate-800/80 hover:border-amber-500/40 hover:bg-slate-900/60 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-400">
                    {sp.role}
                  </span>
                  <span className="text-[10px] text-slate-400">
                    {sp.category}
                  </span>
                </div>

                <h3 className="font-bold text-slate-100 text-sm mt-2 group-hover:text-amber-400 transition-colors">
                  {sp.name}
                </h3>
                <p className="text-xs text-slate-400 mt-1">{sp.handle}</p>
                <p className="text-[11px] text-slate-400 mt-2 italic">
                  {sp.statusNote}
                </p>
              </div>

              {sp.instagramUrl && (
                <div className="mt-4 pt-3 border-t border-slate-900 flex items-center justify-end">
                  <a
                    href={sp.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-400 hover:text-amber-400 transition-colors"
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

        {/* Sponsor Call to Action */}
        <div className="mt-16 text-center p-8 rounded-3xl bg-gradient-to-r from-red-950/40 via-slate-900 to-amber-950/30 border border-slate-800 max-w-4xl mx-auto">
          <h3 className="text-xl sm:text-2xl font-black text-slate-100 uppercase">
            Sua Marca Apoiando o Futuro do Futsal
          </h3>
          <p className="mt-2 text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
            Deseja patrocinar uma categoria ou estampar sua empresa nos
            uniformes da ACEFF? Entre em contato com a coordenação esportiva.
          </p>
          <a
            href="#matricula"
            className="mt-6 inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-xs uppercase tracking-wider px-6 py-3 rounded-full shadow-lg shadow-amber-500/20 transition-all"
          >
            Falar com a Diretoria
          </a>
        </div>
      </div>
    </section>
  );
};
