import React from 'react';
import { sportCategories } from '@/data/categories';
import { Info } from 'lucide-react';

export const FormationSection: React.FC = () => {
  return (
    <section id="formacao" className="py-16 md:py-20 bg-background relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground tracking-tight">
            Etapas da Formação Esportiva
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted leading-relaxed">
            Exemplos de faixas etárias e atividades no futsal de base. Consulte
            a ACEFF para confirmar as turmas disponíveis.
          </p>
        </div>

        {/* Categories Grid */}
        <div
          id="categorias"
          className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {sportCategories.map((cat) => (
            <div
              key={cat.id}
              className="border-t border-line py-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-line">
                  <span className="font-black text-2xl text-accent uppercase tracking-wider">
                    {cat.name}
                  </span>
                  <span className="px-3 py-1 rounded-panel bg-accent-soft text-accent text-xs font-bold">
                    {cat.range}
                  </span>
                </div>

                <div className="mt-4">
                  <h3 className="font-bold text-foreground text-sm uppercase group-hover:text-accent-hover transition-colors">
                    {cat.focus}
                  </h3>
                  <p className="mt-2 text-xs text-muted leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                <ul className="mt-5 list-disc space-y-1.5 pl-4">
                  {cat.highlights.map((h, i) => (
                    <li key={i} className="text-sm text-muted">
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-4 border-t border-line flex items-center justify-between">
                <a
                  href="#matricula"
                  className="text-sm font-semibold text-accent underline underline-offset-4"
                >
                  <span>Consultar vaga</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Important Disclaimer Card */}
        <div className="mt-12 p-4 sm:p-5 rounded-panel bg-surface border border-line flex items-start gap-3 max-w-4xl mx-auto">
          <Info className="w-5 h-5 text-accent shrink-0 mt-0.5" />
          <p className="text-xs text-muted leading-relaxed">
            Confirme com a coordenação os dias de treino, os horários e a
            disponibilidade de vagas.
          </p>
        </div>
      </div>
    </section>
  );
};
