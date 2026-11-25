import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Copy, Navigation } from 'lucide-react';
import { directionsUrl, locationPoints } from '@/data/location';
import { LocationMap } from './LocationMap';
import './location.css';

export const LocationSection: React.FC = () => {
  const [activeId, setActiveId] = useState(locationPoints[0].id);
  const [copyStatus, setCopyStatus] = useState('');
  const selectionVersion = useRef(0);
  const focusPanel = useRef<string | null>(null);
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.location.hash !== '#localizacao') return;
    const frame = requestAnimationFrame(() =>
      section.current?.scrollIntoView({ block: 'start', behavior: 'instant' })
    );
    return () => cancelAnimationFrame(frame);
  }, []);

  function select(id: string, focus = false) {
    if (id === activeId) return;
    selectionVersion.current += 1;
    setCopyStatus('');
    if (focus) focusPanel.current = id;
    setActiveId(id);
  }

  async function copyAddress(address: string) {
    const version = ++selectionVersion.current;
    setCopyStatus('');
    let status: string;
    try {
      await navigator.clipboard.writeText(address);
      status = 'Endereço copiado!';
    } catch {
      status = 'Selecione o endereço acima para copiá-lo manualmente.';
    }
    if (selectionVersion.current === version) setCopyStatus(status);
  }

  return (
    <section
      id="localizacao"
      ref={section}
      className="aceff-location"
      aria-labelledby="location-title"
    >
      <div className="aceff-location__inner">
        <div>
          <p className="aceff-location__eyebrow">Localização</p>
          <h2 id="location-title">Onde fica a Aceffut</h2>
          <p className="aceff-location__lead">
            Atendemos em dois polos em Toledo, Paraná: o endereço principal e
            uma parceria com o Colégio Vicentino Incomar.
          </p>

          <div className="aceff-location__poles">
            {locationPoints.map((point) => {
              const selected = point.id === activeId;
              const headingId = `location-${point.id}-title`;
              return (
                <article
                  key={point.id}
                  aria-labelledby={headingId}
                  className="aceff-location__pole"
                  data-active={selected}
                >
                  <div>
                    <p className="aceff-location__eyebrow">{point.label}</p>
                    <h3
                      id={headingId}
                      tabIndex={-1}
                      ref={(heading) => {
                        if (heading && focusPanel.current === point.id) {
                          focusPanel.current = null;
                          heading.focus({ preventScroll: true });
                        }
                      }}
                    >
                      {point.title}
                    </h3>
                    <address>
                      <span>{point.street}</span>
                      {selected ? <br /> : ' · '}
                      <span>{point.locality}</span>
                    </address>
                  </div>
                  {selected ? (
                    <div className="aceff-location__details">
                      <p>Categorias e horários: consulte a coordenação.</p>
                      <div className="aceff-location__actions">
                        <a
                          href={directionsUrl(point)}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Navigation size={16} aria-hidden="true" />
                          Traçar rota
                          <span className="sr-only"> (abre em nova aba)</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => void copyAddress(point.fullAddress)}
                        >
                          <Copy size={16} aria-hidden="true" />
                          Copiar endereço
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      className="aceff-location__select"
                      type="button"
                      aria-describedby={headingId}
                      aria-controls="aceff-location-map"
                      onClick={() => select(point.id, true)}
                    >
                      <ArrowRight size={20} aria-hidden="true" />
                      Ver no mapa
                    </button>
                  )}
                </article>
              );
            })}
          </div>
          <p className="aceff-location__status" role="status">
            {copyStatus}
          </p>
          <p className="aceff-location__notice">
            Antes de comparecer, confirme o local, a turma e o horário com a
            coordenação.
          </p>
        </div>
        <LocationMap activeId={activeId} onSelect={select} />
      </div>
    </section>
  );
};
