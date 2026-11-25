import React from 'react';
import { institutionalPhotos } from '../../data/photo-frames';

const highlights = [
  {
    value: '5–17',
    label: ['anos de idade', 'atendidos']
  },
  {
    value: '06',
    label: ['etapas de formação,', 'do SUB-07 ao SUB-17']
  },
  {
    value: 'PR',
    label: ['Toledo,', 'Jardim Panorama']
  }
];

export const HeroSection: React.FC = () => {
  return (
    <section id="hero" className="hero">
      <div className="hero__stage">
        <div className="hero__media">
          <img
            {...institutionalPhotos.hero}
            sizes="(min-width: 1024px) 50vw, 100vw"
            alt="Elenco da ACEFF Futsal reunido em quadra com o troféu de campeão"
            className="hero__image"
            fetchPriority="high"
            decoding="async"
          />
        </div>

        <div className="hero__panel">
          <p className="hero__eyebrow">ACEFF Futsal · Toledo, PR</p>

          <h1 className="hero__title">
            Do primeiro
            <br />
            drible à alta
            <br />
            competição.
          </h1>

          <p className="hero__lead">
            Formação esportiva no futsal para crianças e adolescentes de 5 a 17
            anos, em Toledo.
          </p>

          <div className="hero__actions">
            <a
              href="#matricula"
              className="hero__cta action-primary"
              data-action-icon
            >
              <span>Informações sobre matrículas</span>
              <span className="hero__arrow" aria-hidden="true">
                →
              </span>
            </a>
            <a href="#sobre" className="hero__link">
              Conheça a ACEFF
            </a>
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
