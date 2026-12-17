import { useState } from 'react';
import { PhotoFrame } from '../../components/ui/PhotoFrame';
import { galleryItems } from '../../data/gallery';
import type { HistoryPresentation } from '../../data/history';
import type { IndicatorPresentation } from '../../data/indicators';
import { institutionalPhotos } from '../../data/photo-frames';

const competition = galleryItems.find(
  (photo) => photo.id === 'campeao-acefut-2' && photo.publicationApproved
);

const pillars = [
  {
    id: 'formacao-integral',
    title: 'Formação integral',
    description:
      'A prática do futsal reúne fundamentos do jogo, respeito às regras e convivência em equipe.',
    photo: institutionalPhotos.groupTraining,
    alt: 'Treinador orienta os atletas reunidos em roda junto à quadra',
    caption: 'Treinamento e instrução técnica no ginásio.',
    position: '50% 0%'
  },
  {
    id: 'integracao-familiar',
    title: 'Integração familiar',
    description:
      'Pais e responsáveis fazem parte da formação e podem acompanhar as atividades dos atletas.',
    photo: institutionalPhotos.community,
    alt: 'Grupo reunido ao redor de um troféu diante do gol do ginásio',
    caption: 'Pais, responsáveis e atletas reunidos na quadra.',
    position: '50% 50%'
  },
  {
    id: 'esporte-e-comunidade',
    title: 'Esporte e comunidade',
    description:
      'O futsal aproxima atletas, famílias e a comunidade esportiva de Toledo.',
    photo: competition && {
      src: competition.src,
      srcSet: `${competition.thumbnailSmall} 320w, ${competition.thumbnail} ${competition.thumbnailWidth}w, ${competition.src} ${competition.width}w`,
      width: competition.width,
      height: competition.height
    },
    alt: competition?.alt,
    caption: 'Atletas da Aceffut erguem o troféu.',
    position: competition?.focalPoint
      ?.map((coordinate) => `${coordinate}%`)
      .join(' ')
  }
];

function AboutHistory({ milestones, editorialReview }: HistoryPresentation) {
  if (!milestones.length) return null;

  return (
    <section
      id="historia"
      className="aceff-about__history"
      aria-labelledby="history-title"
    >
      <div className="aceff-about__inner">
        <svg
          className="aceff-about__court"
          viewBox="0 0 220 160"
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          <path
            id="sobre-court-markings"
            d="M0 1H199V159M199 22a58 58 0 0 0 0 116m0-74h19v32h-19M69 0v13"
            stroke="currentColor"
          />
        </svg>
        <svg
          className="aceff-about__court aceff-about__court--start"
          viewBox="0 0 220 160"
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          <use href="#sobre-court-markings" />
        </svg>
        <h2 id="history-title" data-reveal="fade-up">
          Marcos da Aceffut
        </h2>
        {editorialReview && (
          <p className="aceff-about__history-note">
            Cronologia em revisão editorial
          </p>
        )}
        <div className="aceff-about__timeline">
          <svg
            className="aceff-about__history-line"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
            focusable="false"
          >
            <path
              className="aceff-about__line-horizontal"
              d="M0 50H100"
              pathLength="1"
              data-reveal="line"
            />
            <path
              className="aceff-about__line-vertical"
              d="M50 0V100"
              pathLength="1"
              data-reveal="line"
            />
          </svg>
          <ol
            role="list"
            aria-label="Linha do tempo da Aceffut"
            data-reveal-group="stagger"
          >
            {milestones.map(
              ({ date, dateLabel, title, description, source }) => (
                <li key={date + title}>
                  <time dateTime={date}>{dateLabel}</time>
                  <div className="aceff-about__milestone" data-reveal-item="">
                    <h3>{title}</h3>
                    <p>{description}</p>
                    <a href={source.href}>{source.label}</a>
                  </div>
                </li>
              )
            )}
          </ol>
        </div>
      </div>
    </section>
  );
}

function AboutPillars() {
  const [selection, setSelection] = useState<{
    active: string;
    previous: string;
  }>();
  const activeId = selection?.active ?? pillars[0].id;
  const previous = pillars.find(({ id }) => id === selection?.previous);

  return (
    <section
      id="pilares"
      className="aceff-about__inner aceff-about__values"
      aria-labelledby="pillars-title"
    >
      <div className="aceff-about__pillar-content">
        <h2 id="pillars-title" data-reveal="fade-up">
          Pilares da Aceffut
        </h2>
        <ul className="aceff-about__pillars" role="list">
          {pillars.map(
            ({ id, title, description, photo, alt, caption, position }) => {
              const active = id === activeId;
              const controlId = `sobre-pilar-${id}`;
              const panelId = `${controlId}-painel`;
              return (
                <li key={id} data-active={active}>
                  <h3>
                    <span className="aceff-about__pillar-static">{title}</span>
                    <button
                      id={controlId}
                      type="button"
                      aria-expanded={active}
                      aria-controls={panelId}
                      onClick={() => {
                        if (!active)
                          setSelection({ active: id, previous: activeId });
                      }}
                    >
                      {title}
                      <span aria-hidden="true">{active ? '−' : '+'}</span>
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    className="aceff-about__pillar-panel"
                    aria-hidden={selection ? !active : undefined}
                  >
                    <div className="aceff-about__pillar-expand">
                      <div className="aceff-about__pillar-body">
                        <p>{description}</p>
                      </div>
                    </div>
                    {photo && (
                      <figure className="aceff-about__pillar-photo">
                        <PhotoFrame>
                          <img
                            {...photo}
                            sizes="(min-width: 1288px) 650px, (min-width: 1024px) 50vw, calc(100vw - 3rem)"
                            alt={alt}
                            style={{ objectPosition: position }}
                            loading="lazy"
                            decoding="async"
                          />
                          {active && previous?.photo && (
                            <img
                              key={previous.photo.src}
                              className="aceff-about__pillar-previous"
                              {...previous.photo}
                              sizes="calc(100vw - 3rem)"
                              alt=""
                              aria-hidden="true"
                              style={{ objectPosition: previous.position }}
                              onAnimationEnd={() =>
                                setSelection((current) =>
                                  current && current === selection
                                    ? { active: current.active, previous: '' }
                                    : current
                                )
                              }
                            />
                          )}
                        </PhotoFrame>
                        <figcaption>{caption}</figcaption>
                      </figure>
                    )}
                  </div>
                </li>
              );
            }
          )}
        </ul>
      </div>
    </section>
  );
}

export function AboutSection({
  history,
  indicators
}: {
  history: HistoryPresentation;
  indicators: IndicatorPresentation;
}) {
  return (
    <section id="sobre" className="aceff-about" aria-labelledby="sobre-title">
      <div className="aceff-about__inner aceff-about__founders">
        <div>
          <h1 id="sobre-title" className="aceff-about__title">
            Sobre a Aceffut
          </h1>
          <p className="aceff-about__lead">
            A Aceffut atua na formação esportiva de crianças e jovens pelo
            futsal em Toledo, no Paraná.
          </p>
          <div className="aceff-about__founder-copy">
            <h2>Idealizadores</h2>
            <p>Ironei e Joel seguem à frente da associação.</p>
          </div>
        </div>
        <div className="aceff-about__founders-photo">
          <PhotoFrame>
            <img
              {...institutionalPhotos.directors}
              sizes="(min-width: 1288px) 590px, (min-width: 1024px) 45vw, calc(100vw - 4rem)"
              alt="Os dois idealizadores da Aceffut posam juntos com um troféu"
              fetchPriority="high"
              decoding="async"
            />
          </PhotoFrame>
        </div>
      </div>

      <AboutHistory {...history} />
      <AboutPillars />

      {indicators.items.length > 0 && (
        <section
          id="indicadores"
          className="aceff-about__inner aceff-about__indicators"
          aria-labelledby="indicators-title"
        >
          <h2 id="indicators-title" data-reveal="fade-up">
            Aceffut em números
          </h2>
          <p>Os números abaixo registram períodos e atividades diferentes.</p>
          {indicators.editorialReview && (
            <p className="aceff-about__indicator-notice">
              Indicadores em revisão editorial
            </p>
          )}
          <ul
            role="list"
            className="aceff-about__indicator-list"
            data-reveal-group="stagger"
          >
            {indicators.items.map(
              ({ id, title, minimum, scope, period, source }) => (
                <li key={id}>
                  <h3>{title}</h3>
                  <p className="aceff-about__indicator-value">
                    Mais de {minimum}
                  </p>
                  <p data-reveal-item="">{scope}</p>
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
    </section>
  );
}
