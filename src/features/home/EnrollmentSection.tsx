import React, { useRef, useState } from 'react';
import { Instagram } from 'lucide-react';
import { categoryOption, type SportCategory } from '@/data/categories';

type EnrollmentSectionProps = { consultation?: { category: SportCategory } };

const steps = [
  {
    title: 'Envie uma mensagem pelo Instagram',
    description:
      'Abra o perfil da Aceffut e toque em Mensagem. Informe o nome e a idade do atleta.'
  },
  {
    title: 'Receba a indicação da categoria',
    description:
      'A Aceffut orienta sobre a categoria adequada à idade do atleta e informa as turmas disponíveis.'
  },
  {
    title: 'Combine a aula experimental',
    description:
      'Consulte a disponibilidade de uma aula experimental e combine os próximos passos diretamente com a Aceffut.'
  }
];

const generalMessage =
  'Olá! Tenho interesse em matricular meu filho(a) na Aceffut. Ele(a) tem [idade] anos. Quais turmas estão disponíveis? Gostaria também de saber sobre a possibilidade de realizar uma aula experimental.';

export const EnrollmentSection: React.FC<EnrollmentSectionProps> = ({
  consultation
}) => {
  const [copyStatus, setCopyStatus] = useState('');
  const messageText = useRef<HTMLParagraphElement>(null);
  const selectedCategory =
    consultation && categoryOption(consultation.category);
  const message = selectedCategory
    ? `${generalMessage} A categoria de interesse é ${selectedCategory}.`
    : generalMessage;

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
          <p className="aceff-enrollment__eyebrow">Matrículas</p>
          <h1 id="enrollment-title">
            Interesse em <span>matrícula</span>
          </h1>
          <p className="aceff-enrollment__lead">
            O primeiro passo é uma conversa. Entre em contato com a Aceffut pelo
            Instagram, informe a idade do atleta e conheça as categorias, os
            horários disponíveis e a possibilidade de realizar uma aula
            experimental.
          </p>
          <a
            className="aceff-enrollment__instagram"
            href="https://www.instagram.com/aceffutfutsal/"
            target="_blank"
            rel="noopener noreferrer"
            aria-describedby="enrollment-instagram-detail"
          >
            <Instagram size={20} aria-hidden="true" />
            Fale com a Aceffut pelo Instagram
          </a>
          <p
            id="enrollment-instagram-detail"
            className="aceff-enrollment__profile"
          >
            @aceffutfutsal · Atendimento por mensagem direta
            <span className="sr-only">. Abre em uma nova aba.</span>
          </p>
          <p className="aceff-enrollment__category" role="status">
            {selectedCategory && `Categoria de interesse: ${selectedCategory}`}
          </p>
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
          <h2 className="aceff-enrollment__eyebrow">Como funciona</h2>
          <ol className="aceff-enrollment__steps" role="list">
            {steps.map(({ title, description }, index) => (
              <li key={title}>
                <span className="aceff-enrollment__number" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="aceff-enrollment__message">
            <h2 className="aceff-enrollment__eyebrow">Mensagem pronta</h2>
            <p className="aceff-enrollment__message-instructions">
              Copie o texto, cole na conversa pelo Instagram e troque [idade]
              pela idade do atleta.
            </p>
            <p ref={messageText}>{message}</p>
            <div className="aceff-enrollment__copy">
              <button type="button" onClick={copyMessage}>
                Copiar mensagem
              </button>
              <p role="status">{copyStatus}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
