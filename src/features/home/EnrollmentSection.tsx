import React, { useRef, useState } from 'react';
import { Instagram } from 'lucide-react';
import { categoryOption, type SportCategory } from '@/data/categories';

type EnrollmentSectionProps = { consultation?: { category: SportCategory } };

export const EnrollmentSection: React.FC<EnrollmentSectionProps> = ({
  consultation
}) => {
  const [copyStatus, setCopyStatus] = useState('');
  const messageText = useRef<HTMLParagraphElement>(null);
  const selectedCategory =
    consultation && categoryOption(consultation.category);
  const groups = selectedCategory
    ? `as turmas da categoria ${selectedCategory}`
    : 'as turmas de futsal';
  const message = `Olá! Gostaria de consultar ${groups} para um atleta de [idade] anos. É possível agendar uma aula experimental?`;

  async function copyMessage() {
    setCopyStatus('');
    try {
      await navigator.clipboard.writeText(message);
      setCopyStatus('Mensagem copiada!');
    } catch {
      const selection = window.getSelection();
      if (selection && messageText.current) {
        const range = document.createRange();
        range.selectNodeContents(messageText.current);
        selection.removeAllRanges();
        selection.addRange(range);
      }
      setCopyStatus('Copie a mensagem manualmente.');
    }
  }

  return (
    <section
      id="matricula"
      className="aceff-enrollment"
      aria-labelledby="enrollment-title"
    >
      <div className="aceff-enrollment__panel">
        <div className="aceff-enrollment__contact">
          <h1 id="enrollment-title">Matrículas</h1>
          <p className="aceff-enrollment__lead">
            Consulte as turmas de futsal e a possibilidade de uma aula
            experimental em Toledo.
          </p>
          {selectedCategory && (
            <p className="aceff-enrollment__category" role="status">
              Categoria de interesse: {selectedCategory}
            </p>
          )}
          <a
            className="aceff-enrollment__category-link"
            href="/formacao#categorias"
          >
            {selectedCategory
              ? 'Ver outras categorias'
              : 'Consultar categorias'}
          </a>
        </div>

        <div className="aceff-enrollment__guide">
          <div className="aceff-enrollment__message">
            <h2>Mensagem pronta</h2>
            <p className="aceff-enrollment__message-instructions">
              Copie o texto e substitua [idade] pela idade do atleta ao enviar a
              mensagem.
            </p>
            <p ref={messageText} className="aceff-enrollment__message-text">
              {message}
            </p>
            <div className="aceff-enrollment__actions">
              <button
                type="button"
                onClick={copyMessage}
                className="action-secondary px-4 py-2 text-sm"
              >
                Copiar mensagem
              </button>
              <a
                className="action-primary gap-2 px-4 py-2.5 text-center text-sm"
                href="https://www.instagram.com/aceffutfutsal/"
                target="_blank"
                rel="noopener noreferrer"
                aria-describedby="enrollment-instagram-detail"
              >
                <Instagram size={18} aria-hidden="true" className="shrink-0" />
                Fale com a Aceffut pelo Instagram
              </a>
            </div>
            <p role="status" className="aceff-enrollment__copy-status">
              {copyStatus}
            </p>
            <p
              id="enrollment-instagram-detail"
              className="aceff-enrollment__profile"
            >
              @aceffutfutsal · Abre em nova aba
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
