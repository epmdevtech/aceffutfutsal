import React, { useState } from 'react';
import { faqItems } from '@/data/faq';
import { HelpCircle, ChevronDown, MessageCircle } from 'lucide-react';

export const FAQSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(faqItems[0]?.id || null);

  const toggleItem = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section
      id="faq"
      className="py-24 bg-slate-900/40 relative border-t border-slate-900"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider mb-4">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Tire Suas Dúvidas</span>
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-100 uppercase tracking-tight">
            Perguntas Frequentes
          </h2>
          <p className="mt-4 text-slate-400 text-base max-w-xl mx-auto leading-relaxed">
            Respostas claras para as principais dúvidas de pais, responsáveis e
            atletas sobre a nossa escolinha de futsal.
          </p>
        </div>

        <div className="space-y-4">
          {faqItems.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="rounded-2xl bg-slate-950 border border-slate-800/80 overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-${item.id}`}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 focus:outline-none focus:ring-2 focus:ring-amber-500"
                >
                  <span className="font-bold text-slate-100 text-base sm:text-lg">
                    {item.question}
                  </span>
                  <div
                    className={`p-2 rounded-full bg-slate-900 text-amber-400 shrink-0 transform transition-transform duration-200 ${
                      isOpen ? 'rotate-180 bg-amber-500/10' : ''
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                <div
                  id={`faq-${item.id}`}
                  hidden={!isOpen}
                  className="px-6 pb-6 pt-2 text-slate-400 text-sm leading-relaxed border-t border-slate-900 animate-in fade-in-50 duration-200"
                >
                  <p>{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center p-6 rounded-2xl bg-slate-950/80 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <h3 className="font-bold text-slate-100 text-sm">
              Não encontrou sua dúvida?
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Nossa equipe de atendimento está disponível para orientar você.
            </p>
          </div>
          <a
            href="#matricula"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-900 border border-slate-700 hover:border-amber-500 text-slate-200 hover:text-amber-400 text-xs font-bold uppercase transition-colors shrink-0"
          >
            <MessageCircle className="w-4 h-4 text-amber-500" />
            <span>Falar com a Coordenação</span>
          </a>
        </div>
      </div>
    </section>
  );
};
