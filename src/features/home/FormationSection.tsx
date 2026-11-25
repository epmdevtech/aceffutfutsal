import React, { useEffect, useRef, useState } from 'react';
import { formationPhases, sportCategories } from '@/data/categories';
import type { FormationMedia, SportCategory } from '@/data/categories';

type FormationSectionProps = {
  media: FormationMedia;
  onConsult?: (category: SportCategory) => void;
};

const initialCategory = sportCategories.findIndex(({ id }) => id === 'sub-11');
const focusDimensions = ['Lúdico', 'Técnico', 'Competitivo'];

export function FormationSection({ media, onConsult }: FormationSectionProps) {
  const [activeIndex, setActiveIndex] = useState(initialCategory);
  const [focusedIndex, setFocusedIndex] = useState(initialCategory);
  const section = useRef<HTMLElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const category = sportCategories[activeIndex];
  const photo = media.photos.find(({ id }) => id === category.photoId);
  const name = category.name.toLocaleUpperCase('pt-BR');

  useEffect(() => {
    const hash = window.location.hash;
    if (hash !== '#formacao' && hash !== '#categorias') return;

    // The client replaces the shorter prerendered content above this section.
    const frame = requestAnimationFrame(() => {
      const target =
        hash === '#categorias'
          ? section.current?.querySelector('#categorias')
          : section.current;
      target?.scrollIntoView({ block: 'start', behavior: 'instant' });
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  function moveFocus(
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) {
    const lastIndex = sportCategories.length - 1;
    const destinations: Record<string, number> = {
      ArrowLeft: index === 0 ? lastIndex : index - 1,
      ArrowRight: index === lastIndex ? 0 : index + 1,
      Home: 0,
      End: lastIndex
    };
    if (!Object.hasOwn(destinations, event.key)) return;
    event.preventDefault();
    tabs.current[destinations[event.key]]?.focus();
  }

  return (
    <section
      id="formacao"
      ref={section}
      className="formation-journey"
      aria-labelledby="formation-title"
    >
      <div className="formation-journey__body">
        <div className="formation-intro">
          <p className="formation-intro__eyebrow">
            Formação de atletas · Futsal de base
          </p>
          <h2 id="formation-title">Etapas da Formação Esportiva</h2>
          <p className="formation-intro__subtitle">
            Do primeiro contato com a bola até a competição adulta: um caminho
            pensado para cada idade.
          </p>
        </div>

        <div id="categorias" className="formation-phases">
          {formationPhases.map((phase) => (
            <div key={phase.id} data-active={category.phase === phase.id}>
              <span>{phase.name}</span>
              <span className="formation-phases__range">{phase.range}</span>
            </div>
          ))}
        </div>

        <div
          className="formation-timeline"
          role="tablist"
          aria-label="Categorias da formação esportiva"
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setFocusedIndex(activeIndex);
            }
          }}
        >
          <div className="formation-timeline__track" aria-hidden="true">
            <div
              style={{
                transform: `scaleX(${activeIndex / (sportCategories.length - 1)})`
              }}
            />
          </div>
          {sportCategories.map((option, index) => (
            <button
              key={option.id}
              ref={(node) => {
                tabs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`formation-tab-${option.id}`}
              aria-controls="formation-panel"
              aria-selected={index === activeIndex}
              tabIndex={index === focusedIndex ? 0 : -1}
              data-past={index < activeIndex}
              onFocus={() => setFocusedIndex(index)}
              onClick={() => {
                setActiveIndex(index);
                setFocusedIndex(index);
              }}
              onKeyDown={(event) => moveFocus(event, index)}
            >
              <span className="formation-timeline__marker" aria-hidden="true" />
              <strong>{option.name.toLocaleUpperCase('pt-BR')}</strong>
              <span className="formation-timeline__age">
                {option.range.replace(/ anos$/, '')} <span>anos</span>
              </span>
            </button>
          ))}
        </div>

        <p className="sr-only" role="status">
          {name} selecionada, {category.range}.
        </p>

        <div
          className="formation-panel"
          id="formation-panel"
          role="tabpanel"
          aria-labelledby={`formation-tab-${category.id}`}
          tabIndex={0}
        >
          <div className="formation-panel__image">
            {photo && (
              <img
                key={photo.id}
                src={photo.thumbnail}
                srcSet={`${photo.thumbnailSmall} 320w, ${photo.thumbnail} ${photo.thumbnailWidth}w`}
                sizes="(min-width: 1216px) 576px, (min-width: 960px) 47vw, calc(100vw - 2rem)"
                width={photo.width}
                height={photo.height}
                alt={photo.alt}
                style={{ objectPosition: category.photoPosition }}
                loading="lazy"
                decoding="async"
              />
            )}
            <span className="formation-panel__number" aria-hidden="true">
              {category.id.slice(-2)}
            </span>
          </div>
          <div className="formation-panel__content">
            <p className="formation-panel__age">{category.range}</p>
            <h3>{name}</h3>
            <p className="formation-panel__stage">{category.focus}</p>
            <p className="formation-panel__description">
              {category.description}
            </p>
            <ul
              className="formation-panel__skills"
              aria-label="Competências de referência"
            >
              {category.highlights.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
            {media.demo && (
              <div className="formation-focus">
                <p>Foco da etapa</p>
                <ul aria-label="Dimensões de foco sem avaliação informada">
                  {focusDimensions.map((focus) => (
                    <li key={focus}>{focus}</li>
                  ))}
                </ul>
                <small>Demonstração visual · ênfases a confirmar</small>
              </div>
            )}
            <div className="formation-contact">
              <a href="#matricula" onClick={() => onConsult?.(category)}>
                Consultar vagas para {name}
              </a>
              <p>Consulte a Aceffut para confirmar as turmas disponíveis.</p>
              <small>Faixas etárias e atividades de referência.</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
