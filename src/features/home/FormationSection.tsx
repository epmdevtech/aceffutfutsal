import React from 'react';
import { sportCategories } from '@/data/categories';
import { CheckCircle2, ChevronRight, Info } from 'lucide-react';

export const FormationSection: React.FC = () => {
  return (
    <section id="formacao" className="py-24 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-block px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider mb-4">
            Categorias de Base
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-100 uppercase tracking-tight">
            Etapas da Formação Esportiva
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400 leading-relaxed">
            Estrutura pedagógica desenvolvida para respeitar a maturidade física
            e cognitiva de cada atleta, garantindo aprendizado contínuo da
            infância à adolescência.
          </p>
        </div>

        {/* Categories Grid */}
        <div
          id="categorias"
          className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {sportCategories.map((cat, idx) => (
            <div
              key={cat.id}
              className="rounded-2xl bg-slate-900/80 border border-slate-800 p-6 flex flex-col justify-between hover:border-amber-500/50 hover:bg-slate-900 transition-all duration-300 group hover:-translate-y-1 shadow-lg"
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                  <span className="font-black text-2xl text-amber-500 uppercase tracking-wider">
                    {cat.name}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-bold">
                    {cat.range}
                  </span>
                </div>

                <div className="mt-4">
                  <h3 className="font-bold text-slate-100 text-sm uppercase group-hover:text-amber-400 transition-colors">
                    {cat.focus}
                  </h3>
                  <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                <ul className="mt-6 space-y-2.5">
                  {cat.highlights.map((h, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-xs text-slate-300"
                    >
                      <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-4 border-t border-slate-800/60 flex items-center justify-between">
                <span className="text-[11px] text-slate-400 font-medium">
                  Etapa {idx + 1} de 6
                </span>
                <a
                  href="#matricula"
                  className="inline-flex items-center gap-1 text-xs font-bold text-amber-400 hover:text-amber-300 uppercase tracking-wider group-hover:translate-x-1 transition-transform"
                >
                  <span>Consultar vaga</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Important Disclaimer Card */}
        <div className="mt-12 p-4 sm:p-5 rounded-xl bg-slate-900/50 border border-slate-800 flex items-start gap-3 max-w-4xl mx-auto">
          <Info className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
          <p className="text-xs text-slate-400 leading-relaxed">
            <strong>Aviso Institucional:</strong> Os dias de treino, horários e
            disponibilidades de vagas para cada turma são informados e
            confirmados diretamente pela coordenação da ACEFF Futsal via
            atendimento no WhatsApp, adaptando-se ao ano letivo e ao calendário
            de campeonatos.
          </p>
        </div>
      </div>
    </section>
  );
};
