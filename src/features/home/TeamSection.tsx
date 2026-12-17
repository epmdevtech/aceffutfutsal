import { PhotoFrame } from '../../components/ui/PhotoFrame';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { TeamPresentation } from '../../data/team';
import { getScrollBehavior } from '../../lib/media-query';
import { observeResize } from '../../lib/observe-resize';

type VisibleProfiles = { first: number; last: number };

export function TeamSection({ profiles, demonstration }: TeamPresentation) {
  const track = useRef<HTMLUListElement>(null);
  const [visible, setVisible] = useState<VisibleProfiles>({
    first: 0,
    last: 0
  });

  function updateVisible() {
    const list = track.current;
    if (!list) return;
    const viewport = list.getBoundingClientRect();
    const indices = Array.from(list.children).flatMap((card, index) => {
      const { left, right } = card.getBoundingClientRect();
      return left >= viewport.left - 1 && right <= viewport.right + 1
        ? [index]
        : [];
    });
    if (!indices.length) return;
    const first = indices[0];
    const last = indices[indices.length - 1];
    setVisible((current) =>
      current.first === first && current.last === last
        ? current
        : { first, last }
    );
  }

  useEffect(() => {
    const list = track.current;
    if (!list) return;
    const stopObserving = observeResize(list, updateVisible);
    if (stopObserving) return stopObserving;

    updateVisible();
    window.addEventListener('resize', updateVisible);
    return () => window.removeEventListener('resize', updateVisible);
  }, []);

  function goTo(index: number) {
    const list = track.current;
    const card = list?.children[index];
    if (!list || !(card instanceof HTMLElement)) return;
    list.scrollTo({
      left: card.offsetLeft,
      behavior: getScrollBehavior()
    });
  }

  function handleKey(event: KeyboardEvent<HTMLUListElement>) {
    switch (event.key) {
      case 'ArrowLeft':
        goTo(Math.max(0, visible.first - 1));
        break;
      case 'ArrowRight':
        if (visible.last < profiles.length - 1) goTo(visible.first + 1);
        break;
      case 'Home':
        goTo(0);
        break;
      case 'End':
        goTo(profiles.length - 1);
        break;
      default:
        return;
    }
    event.preventDefault();
  }

  return (
    <section
      id="equipe"
      className="team-section relative"
      aria-labelledby="team-title"
    >
      <div className="team-section__inner">
        <header className="team-section__intro">
          <div>
            <p className="team-section__eyebrow">Equipe Aceffut</p>
            <h1 id="team-title">
              Quem faz a formação <span>acontecer.</span>
            </h1>
          </div>
          <p className="team-section__lead" data-reveal="fade-up">
            Conheça as pessoas que contribuem para a formação esportiva e o
            desenvolvimento dos atletas, dentro e fora das quadras.
          </p>
        </header>
        <div className="team-section__toolbar">
          {demonstration && (
            <p className="team-section__notice">{demonstration.notice}</p>
          )}
          <div className="team-section__controls">
            <button
              type="button"
              aria-label="Perfil anterior"
              aria-controls="team-profiles"
              aria-disabled={visible.first === 0}
              onClick={() => {
                if (visible.first > 0) goTo(visible.first - 1);
              }}
            >
              <ArrowLeft size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Próximo perfil"
              aria-controls="team-profiles"
              aria-disabled={visible.last >= profiles.length - 1}
              onClick={() => {
                if (visible.last < profiles.length - 1) goTo(visible.first + 1);
              }}
            >
              <ArrowRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
        <p id="team-keyboard" className="sr-only">
          Use as setas para navegar pelos perfis.
        </p>
        <p role="status" className="sr-only">
          Perfis {visible.first + 1} a {visible.last + 1} de {profiles.length}.
        </p>
        <ul
          id="team-profiles"
          ref={track}
          className="team-section__profiles"
          role="list"
          aria-label={demonstration?.listLabel ?? 'Perfis da equipe'}
          aria-describedby="team-keyboard"
          tabIndex={0}
          onScroll={updateVisible}
          onKeyDown={handleKey}
        >
          {profiles.map(({ id, name, role, kind, bio, portrait }) => (
            <li key={id} className="team-section__profile">
              <PhotoFrame>
                <img
                  src={portrait.src}
                  alt={`Retrato ${kind === 'demonstrative' ? 'fictício ' : ''}de ${name}`}
                  width="600"
                  height="800"
                  loading="lazy"
                  decoding="async"
                />
              </PhotoFrame>
              <h2>{name}</h2>
              <p className="team-section__role">{role}</p>
              <p>{bio}</p>
            </li>
          ))}
        </ul>
      </div>
      <span
        aria-hidden="true"
        data-reveal="fade-in"
        className="pointer-events-none absolute inset-x-6 bottom-6 mx-auto h-px max-w-[77.5rem] bg-[var(--team-line)]"
      />
    </section>
  );
}
