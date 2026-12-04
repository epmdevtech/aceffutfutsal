import { ChevronDown } from 'lucide-react';
import { faqItems } from '@/data/faq';

export function FAQSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="border-t border-line bg-surface py-12 md:py-16"
    >
      <div className="mx-auto w-[calc(100%-3rem)] max-w-[77.5rem]">
        <h2
          id="faq-title"
          className="font-[family-name:var(--font-display)] text-3xl leading-tight font-bold text-primary sm:text-4xl"
        >
          Perguntas Frequentes
        </h2>
        <div className="mt-5 max-w-4xl border-y border-line">
          {faqItems.map(({ id, question, answer }, index) => (
            <details
              key={id}
              name="matriculas-faq"
              open={index === 0}
              className="group border-b border-line last:border-b-0"
            >
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold text-foreground [&::-webkit-details-marker]:hidden">
                {question}
                <ChevronDown
                  aria-hidden="true"
                  className="size-4 shrink-0 text-primary group-open:rotate-180"
                />
              </summary>
              <p className="max-w-prose pb-4 text-sm leading-relaxed text-muted">
                {answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
