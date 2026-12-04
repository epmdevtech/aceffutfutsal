import React, { useState } from 'react';
import { faqItems } from '@/data/faq';
import { ChevronDown } from 'lucide-react';

export const FAQSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(faqItems[0]?.id || null);

  const toggleItem = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section
      id="faq"
      className="py-16 md:py-20 bg-surface relative border-t border-line"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground tracking-tight">
            Perguntas Frequentes
          </h2>
          <p className="mt-4 text-muted text-base max-w-xl mx-auto leading-relaxed">
            Respostas claras para as principais dúvidas de pais, responsáveis e
            atletas sobre a nossa escolinha de futsal.
          </p>
        </div>

        <div className="space-y-4">
          {faqItems.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="border-b border-line">
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-${item.id}`}
                  className="w-full px-2 py-5 text-left flex items-center justify-between gap-4"
                >
                  <span className="font-bold text-foreground text-base sm:text-lg">
                    {item.question}
                  </span>
                  <div
                    className={`text-accent shrink-0 transition-transform duration-150 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                <div
                  id={`faq-${item.id}`}
                  hidden={!isOpen}
                  className="px-2 pb-5 text-muted text-sm leading-relaxed"
                >
                  <p>{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center p-6 rounded-panel bg-background border border-line flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <h3 className="font-bold text-foreground text-sm">
              Não encontrou sua dúvida?
            </h3>
            <p className="text-xs text-muted mt-0.5">
              Nossa equipe de atendimento está disponível para orientar você.
            </p>
          </div>
          <a
            href="#matricula"
            className="action-secondary shrink-0 px-5 py-2 text-sm"
          >
            <span>Ver opções de contato</span>
          </a>
        </div>
      </div>
    </section>
  );
};
