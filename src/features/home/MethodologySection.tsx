import { PhotoFrame } from '../../components/ui/PhotoFrame';
import React from 'react';
import { ArrowRight } from 'lucide-react';
import { institutionalPhotos } from '../../data/photo-frames';

const trainingTopics = [
  {
    title: 'Fundamentos com a bola',
    description: 'Passe, domínio, condução e finalização em situações de jogo.'
  },
  {
    title: 'Leitura de jogo',
    description: 'Ocupar espaços, marcar e escolher quando passar ou finalizar.'
  },
  {
    title: 'Respeito às regras',
    description: 'Conviver com colegas, adversários, árbitros e treinadores.'
  },
  {
    title: 'Trabalho em equipe',
    description:
      'Conversar em quadra, oferecer apoio e construir jogadas em conjunto.'
  },
  {
    title: 'Competição',
    description: 'Aprender com erros e lidar com vitórias e derrotas.'
  }
];

export const MethodologySection: React.FC = () => (
  <section className="aceff-methodology" aria-labelledby="methodology-title">
    <header className="aceff-methodology__intro">
      <div>
        <h1>Formação no futsal</h1>
        <h2 id="methodology-title">Como se aprende futsal</h2>
      </div>
      <p className="aceff-methodology__lead">
        A formação pelo futsal reúne prática com a bola, leitura de jogo e
        convivência em equipe.
      </p>
    </header>

    <div className="aceff-methodology__content">
      <ol
        className="aceff-methodology__pillars"
        role="list"
        data-reveal-group="stagger"
      >
        {trainingTopics.map(({ title, description }, index) => (
          <li
            key={title}
            className="aceff-methodology__pillar"
            data-reveal-item=""
          >
            <span className="aceff-methodology__number" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3>{title}</h3>
            <p>{description}</p>
          </li>
        ))}
      </ol>

      <div className="aceff-methodology__training">
        <PhotoFrame className="aceff-methodology__frame">
          <img
            {...institutionalPhotos.groupTraining}
            className="aceff-methodology__photo"
            sizes="(min-width: 1288px) 440px, (min-width: 768px) 36vw, (min-width: 488px) 440px, calc(100vw - 48px)"
            alt="Treinador da Aceffut orienta os atletas reunidos junto à quadra"
            loading="lazy"
          />
        </PhotoFrame>
        <h3>Treinos em Toledo</h3>
        <p data-reveal="fade-up">
          Consulte a Aceffut para saber como são as atividades e quais turmas
          estão disponíveis.
        </p>
        <a href="#formacao">
          Ver etapas por idade <ArrowRight size={16} aria-hidden="true" />
        </a>
      </div>
    </div>
  </section>
);
