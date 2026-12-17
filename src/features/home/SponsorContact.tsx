import { Check, Copy, Instagram } from 'lucide-react';
import { sponsorInquiry } from '../../data/sponsor-inquiry';
import { useCopyableText } from '../../lib/use-copyable-text';

const copyLabels = {
  idle: 'Copiar mensagem',
  success: 'Mensagem copiada',
  error: 'Não foi possível copiar'
};

export function SponsorContact({ pageHeading }: { pageHeading: boolean }) {
  const Heading = pageHeading ? 'h2' : 'h3';
  const PanelHeading = pageHeading ? 'h3' : 'h4';
  const { messageText, copyState, copyMessage } = useCopyableText(
    sponsorInquiry.message,
    2500
  );
  const CopyIcon = copyState === 'success' ? Check : Copy;
  const copyAnnouncement =
    copyState === 'error'
      ? 'Não foi possível copiar. Copie a mensagem manualmente.'
      : copyState === 'success'
        ? copyLabels.success
        : '';

  return (
    <section
      id="patrocinio"
      aria-labelledby="sponsor-contact-title"
      className="sponsor-contact"
    >
      <svg
        className="sponsor-contact__divider"
        viewBox="0 0 1440 8"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M0 1H830L840 6H900L912 1H1440"
          pathLength="1"
          data-reveal="line"
          data-reveal-on-scroll=""
        />
      </svg>
      <svg
        className="sponsor-contact__court"
        viewBox="0 0 300 300"
        aria-hidden="true"
        focusable="false"
      >
        <circle cx="150" cy="150" r="139" />
        <path d="M11 150H143m14 0h132" />
        <circle cx="150" cy="150" r="7" />
      </svg>

      <div className="sponsor-layout sponsor-contact__inner">
        <div className="sponsor-contact__intro" data-reveal="fade-up">
          <Heading id="sponsor-contact-title">{sponsorInquiry.heading}</Heading>
          <p>{sponsorInquiry.instructions}</p>
        </div>

        <div className="sponsor-contact__panel">
          <div data-reveal="fade-in">
            <PanelHeading>Mensagem para empresas</PanelHeading>
            <p className="sponsor-contact__hint">
              {copyState === 'error'
                ? 'Selecione o texto e copie a mensagem manualmente.'
                : 'Substitua [empresa] pelo nome da sua empresa antes de enviar.'}
            </p>
            <p ref={messageText} className="sponsor-contact__message">
              {sponsorInquiry.message}
            </p>
          </div>
          <p className="sponsor-contact__manual">
            Selecione o texto para copiar a mensagem manualmente.
          </p>
          <div className="sponsor-contact__actions">
            <button
              type="button"
              onClick={copyMessage}
              className="sponsor-contact__copy"
            >
              <CopyIcon size={20} aria-hidden="true" />
              <span className="sponsor-contact__copy-label">
                <span
                  className="sponsor-contact__copy-reserve"
                  aria-hidden="true"
                >
                  {copyLabels.error}
                </span>
                <span>{copyLabels[copyState]}</span>
              </span>
            </button>
            <a
              href={sponsorInquiry.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-describedby="patrocinio-nova-aba"
              className="sponsor-contact__instagram"
            >
              <Instagram size={21} aria-hidden="true" />
              {sponsorInquiry.label}
            </a>
          </div>
          <p role="status" aria-live="polite" className="sr-only">
            {copyAnnouncement}
          </p>
          <p id="patrocinio-nova-aba" className="sr-only">
            Abre em nova aba
          </p>
        </div>
      </div>
    </section>
  );
}
