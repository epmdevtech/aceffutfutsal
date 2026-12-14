import React from 'react';
import { institutionalPhotos } from '../../data/photo-frames';

const highlights = [
  {
    value: '5–17',
    label: ['anos de idade', 'atendidos']
  },
  {
    value: '6',
    label: ['categorias por idade,', 'do Sub-07 ao Sub-17']
  }
];

function HeroGeometry() {
  return (
    <>
      <svg
        className="hero__geometry"
        viewBox="0 0 1860 846"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <g stroke="currentColor" strokeWidth="1">
          <path d="M0 431 808 0 M11 835 350 555" opacity=".46" />
          <path d="M427 0 686 240" opacity=".35" />
          <path
            d="M828 231 Q923 25 1128 0"
            opacity=".35"
            pathLength="1"
            data-reveal="line"
          />
          <circle cx="173" cy="519" r="98" opacity=".25" />
          <path d="M0 519 H309 M173 348 V668" opacity=".27" />
          <circle cx="173" cy="519" r="5.6" fill="currentColor" opacity=".65" />
          <path
            d="M1562 846 1690 729 M1602 846 1730 729 M1642 846 1770 729 M1683 93 1790 0 M1710 93 1817 0 M1744 93 1851 0"
            opacity=".24"
          />
        </g>
        <g stroke="var(--hero-cream)" strokeWidth="1.45" strokeLinecap="round">
          <path
            d="M160 321 C173 205 251 121 384 96 M155 805 Q171 754 212 732"
            strokeDasharray="7 8"
            opacity=".63"
          />
          <path
            d="M373 90 386 95 376 106 M203 729 214 730 211 738 M112 183l18 18m0-18-18 18 M259 110l14 14m0-14-14 14 M229 716l17 17m0-17-17 17"
            opacity=".59"
          />
        </g>
      </svg>
      <svg
        className="hero__outline hero__outline--wide"
        viewBox="0 0 1860 846"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M310 774 V231 H874 L1001 95 H1859 V768 H782 L775 774 Z M775 774 L874 658"
          stroke="currentColor"
          strokeWidth="1.85"
          opacity=".96"
        />
      </svg>
      <svg
        className="hero__outline hero__outline--narrow"
        viewBox="0 0 1860 846"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M206 774 V212 H874 L1005 95 H1859 V768 H765 L758 774 Z M758 774 L874 654"
          stroke="currentColor"
          strokeWidth="1.55"
          opacity=".96"
        />
      </svg>
    </>
  );
}

export const HeroSection: React.FC = () => {
  return (
    <section id="hero" className="hero">
      <div className="hero__stage">
        <div className="hero__composition">
          <HeroGeometry />
          <div className="hero__panel">
            <svg
              className="hero__compact-outline"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
              focusable="false"
            >
              <path
                d="M.25 99.65 V.35 H99.75 V91 L91 99.65 Z"
                stroke="currentColor"
                strokeWidth="1.35"
                opacity=".85"
              />
            </svg>
            <p className="hero__eyebrow">Aceffut · Toledo, PR</p>

            <h1 className="hero__title">
              Do primeiro
              <br />
              drible à alta
              <br />
              competição.
            </h1>

            <p className="hero__lead">
              Formação esportiva no futsal para crianças e adolescentes de 5 a
              17 anos, em Toledo.
            </p>

            <div className="hero__actions">
              <a
                href="/matriculas"
                className="hero__cta action-primary"
                data-action-icon
              >
                <span>Informações sobre matrículas</span>
                <span className="hero__arrow" aria-hidden="true">
                  →
                </span>
              </a>
            </div>
          </div>

          <div className="hero__media">
            <img
              {...institutionalPhotos.hero}
              sizes="(min-width: 1920px) 1120px, (min-width: 1024px) 58vw, (min-width: 768px) min(54rem, calc(100vw - 48px)), 100vw"
              alt="Elenco da Aceffut reunido em quadra com o troféu de campeão"
              className="hero__image"
              fetchPriority="high"
              decoding="async"
            />
            <svg
              className="hero__compact-outline"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
              focusable="false"
            >
              <path
                d="M.25 12 L8 .35 H99.75 V91 L93 99.65 H.25 Z"
                stroke="currentColor"
                strokeWidth="1.15"
                opacity=".7"
              />
            </svg>
          </div>
        </div>
      </div>

      <div className="hero-strip">
        <dl className="hero-strip__inner">
          {highlights.map(({ value, label }) => (
            <div key={value} className="hero-strip__cell">
              <dt className="hero-strip__value">{value}</dt>
              <dd className="hero-strip__label">
                {label.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
