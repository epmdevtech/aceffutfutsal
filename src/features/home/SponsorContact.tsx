import { sponsorInquiry } from '../../data/sponsor-inquiry';
import { useCopyableText } from '../../lib/use-copyable-text';

export function SponsorContact({ pageHeading }: { pageHeading: boolean }) {
  const Heading = pageHeading ? 'h2' : 'h3';
  const { messageText, copyStatus, copyMessage } = useCopyableText(
    sponsorInquiry.message
  );

  return (
    <section
      id="patrocinio"
      aria-labelledby="sponsor-contact-title"
      className="relative mx-auto mt-10 grid max-w-6xl scroll-mt-24 gap-5 border border-transparent bg-background p-4 text-left sm:p-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-8 lg:mt-14 lg:p-8"
    >
      <span
        aria-hidden="true"
        data-reveal="fade-in"
        className="pointer-events-none absolute -inset-px border border-line"
      />
      <div>
        <Heading
          id="sponsor-contact-title"
          className="font-[family-name:var(--font-display)] text-3xl leading-tight font-bold text-primary sm:text-4xl"
        >
          {sponsorInquiry.heading}
        </Heading>
        <p className="mt-3 max-w-prose leading-relaxed text-muted">
          {sponsorInquiry.instructions}
        </p>
      </div>

      <div className="border-t border-line pt-4 md:border-t-0 md:border-l md:pt-0 md:pl-8">
        <p className="font-semibold text-foreground">Mensagem para empresas</p>
        <p className="mt-1 text-sm text-muted">
          Substitua [empresa] pelo nome da sua empresa antes de enviar.
        </p>
        <p
          ref={messageText}
          className="mt-2 max-w-prose border-l-2 border-line pl-3 leading-relaxed"
        >
          {sponsorInquiry.message}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={copyMessage}
            className="action-secondary px-4 py-2 text-sm"
          >
            Copiar mensagem
          </button>
          <a
            href={sponsorInquiry.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-describedby="patrocinio-nova-aba"
            className="action-primary px-4 py-2.5 text-sm"
          >
            {sponsorInquiry.label}
          </a>
        </div>
        <p role="status" className="text-sm text-primary not-empty:mt-2">
          {copyStatus}
        </p>
        <p id="patrocinio-nova-aba" className="mt-2 text-sm text-muted">
          Abre em nova aba
        </p>
      </div>
    </section>
  );
}
