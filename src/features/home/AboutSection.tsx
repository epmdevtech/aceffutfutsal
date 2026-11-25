import React from 'react';
import { institutionalPhotos } from '../../data/photo-frames';
import './about.css';

const founders = ['Ironei', 'Joel'];

const pillars = [
  {
    number: '01',
    title: 'Formação integral',
    description:
      'Fundamentos do futsal, respeito às regras e convivência em equipe.'
  },
  {
    number: '02',
    title: 'Integração familiar',
    description:
      'Pais e responsáveis podem acompanhar as atividades dos atletas.'
  },
  {
    number: '03',
    title: 'Futsal em Toledo',
    description: 'Acompanhe as fotos e notícias das equipes da ACEFF.'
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

export const AboutSection: React.FC = () => (
  <section id="sobre" className="aceff-about" aria-labelledby="sobre-title">
    <div className="aceff-about__inner">
      <div className="aceff-about__intro">
        <div>
          <p className="aceff-about__eyebrow">Sobre a ACEFF</p>
          <h2 id="sobre-title" className="aceff-about__title">
            Sobre a <span>ACEFF Futsal</span>
          </h2>
        </div>
        <p className="aceff-about__lead">
          A ACEFF atua na formação esportiva de crianças e jovens em Toledo,
          Paraná, com fundamentos do futsal, respeito às regras e convivência em
          equipe.
        </p>
      </div>

      <div className="aceff-about__founders">
        <div className="aceff-about__founders-photo">
          <img
            {...institutionalPhotos.directors}
            sizes="(min-width: 1288px) 640px, (min-width: 768px) calc(52vw - 25px), calc(100vw - 40px)"
            alt="Os dois idealizadores da ACEFF Futsal posam juntos com um troféu"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="aceff-about__panel">
          <p className="aceff-about__eyebrow">Os idealizadores</p>
          <h3 className="aceff-about__panel-title">
            Quem idealizou a ACEFF e segue à frente dela
          </h3>
          <p className="aceff-about__statement">
            Ironei e Joel são os idealizadores da ACEFF Futsal, um projeto
            voltado à formação esportiva de crianças e jovens, valorizando o
            aprendizado, o respeito e a convivência em equipe.
          </p>

          <dl className="aceff-about__founder-list">
            {founders.map((name) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>Idealizador da ACEFF Futsal</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <ul className="aceff-about__pillars" role="list">
        {pillars.map(({ number, title, description }) => (
          <li key={number}>
            <p className="aceff-about__pillar-number" aria-hidden="true">
              {number}
            </p>
            <h3>{title}</h3>
            <p>{description}</p>
          </li>
        ))}
      </ul>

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
