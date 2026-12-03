import React from 'react';
import type { HistoryPresentation } from '../../data/history';
import type { IndicatorPresentation } from '../../data/indicators';
import { institutionalPhotos } from '../../data/photo-frames';

const founders = ['Ironei', 'Joel'];

const pillars = [
  {
    title: 'Formação integral',
    description:
      'A prática do futsal reúne fundamentos do jogo, respeito às regras e convivência em equipe.'
  },
  {
    title: 'Integração familiar',
    description:
      'Pais e responsáveis fazem parte da formação e podem acompanhar as atividades dos atletas.'
  },
  {
    title: 'Esporte e comunidade',
    description:
      'O futsal aproxima atletas, famílias e a comunidade esportiva de Toledo.'
  }
];

const scenes = [
  {
    photo: institutionalPhotos.community,
    position: 'community',
    alt: 'Grupo reunido ao redor de um troféu diante do gol do ginásio',
    caption: 'Pais, responsáveis e atletas reunidos na quadra.'
  },
  {
    photo: institutionalPhotos.groupTraining,
    position: 'training',
    alt: 'Treinador orienta os atletas reunidos em roda junto à quadra',
    caption: 'Treinamento e instrução técnica no ginásio.'
  }
];

export const AboutSection: React.FC<{
  history: HistoryPresentation;
  indicators: IndicatorPresentation;
}> = ({ history, indicators }) => (
  <section id="sobre" className="aceff-about" aria-labelledby="sobre-title">
    <div className="aceff-about__inner">
      <div className="aceff-about__intro">
        <div>
          <p className="aceff-about__eyebrow">Sobre a Aceffut</p>
          <h1 id="sobre-title" className="aceff-about__title">
            Sobre a <span>Aceffut</span>
          </h1>
        </div>
        <p className="aceff-about__lead">
          A Aceffut atua na formação esportiva de crianças e jovens em Toledo,
          Paraná, com fundamentos do futsal, respeito às regras e convivência em
          equipe.
        </p>
      </div>

      <div className="aceff-about__founders">
        <div className="aceff-about__founders-photo">
          <img
            {...institutionalPhotos.directors}
            sizes="(min-width: 1288px) 640px, (min-width: 768px) calc(52vw - 25px), calc(100vw - 40px)"
            alt="Os dois idealizadores da Aceffut posam juntos com um troféu"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="aceff-about__panel">
          <p className="aceff-about__eyebrow">Os idealizadores</p>
          <h2 className="aceff-about__panel-title">
            Quem idealizou a Aceffut e segue à frente dela
          </h2>
          <p className="aceff-about__statement">
            Ironei e Joel são os idealizadores da Aceffut, um projeto voltado à
            formação esportiva de crianças e jovens, valorizando o aprendizado,
            o respeito e a convivência em equipe.
          </p>

          <dl className="aceff-about__founder-list">
            {founders.map((name) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>Idealizador da Aceffut</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {history.milestones.length > 0 && (
        <section
          id="historia"
          className="aceff-about__history"
          aria-labelledby="history-title"
        >
          <h2 id="history-title">Marcos da Aceffut</h2>
          {history.editorialReview && (
            <p className="aceff-about__history-note">
              Cronologia em revisão editorial
            </p>
          )}
          <ol role="list" aria-label="Linha do tempo da Aceffut">
            {history.milestones.map(
              ({ date, dateLabel, title, description, source }) => (
                <li key={date + title}>
                  <time dateTime={date}>{dateLabel}</time>
                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                    <a href={source.href}>{source.label}</a>
                  </div>
                </li>
              )
            )}
          </ol>
        </section>
      )}

      <section
        id="pilares"
        className="aceff-about__values"
        aria-labelledby="pillars-title"
      >
        <h2 id="pillars-title" className="aceff-about__pillars-title">
          Pilares da Aceffut
        </h2>
        <ul className="aceff-about__pillars" role="list">
          {pillars.map(({ title, description }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ul>
      </section>

      {indicators.items.length > 0 && (
        <section
          id="indicadores"
          className="aceff-about__indicators"
          aria-labelledby="indicators-title"
        >
          <h2 id="indicators-title">Aceffut em números</h2>
          <p>Os números abaixo registram períodos e atividades diferentes.</p>
          {indicators.editorialReview && (
            <p className="aceff-about__indicator-notice">
              Indicadores em revisão editorial
            </p>
          )}
          <ul role="list" className="aceff-about__indicator-list">
            {indicators.items.map(
              ({ id, title, minimum, scope, period, source }) => (
                <li key={id}>
                  <h3>{title}</h3>
                  <p className="aceff-about__indicator-value">
                    Mais de {minimum}
                  </p>
                  <p>{scope}</p>
                  <a href={source.href}>
                    {source.label} ·{' '}
                    <time dateTime={period.dateTime}>{period.label}</time>
                  </a>
                </li>
              )
            )}
          </ul>
        </section>
      )}

      <div className="aceff-about__scenes">
        {scenes.map(({ photo, position, alt, caption }) => (
          <figure key={position} className={`aceff-about__scene--${position}`}>
            <img
              {...photo}
              sizes="(min-width: 1288px) 604px, (min-width: 768px) calc(50vw - 40px), calc(100vw - 40px)"
              alt={alt}
              loading="lazy"
              decoding="async"
            />
            <figcaption>{caption}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);
