import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { TeamProfile } from '../../data/team';

type VisibleProfiles = { first: number; last: number };

export function TeamSection({
  profiles
}: {
  profiles: readonly TeamProfile[];
}) {
  const demonstration = profiles.some(({ kind }) => kind === 'demonstrative');
  const section = useRef<HTMLElement>(null);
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
    const size = new ResizeObserver(updateVisible);
    size.observe(list);
    const frame = requestAnimationFrame(() => {
      if (window.location.hash === '#equipe') {
        section.current?.scrollIntoView({
          block: 'start',
          behavior: 'instant'
        });
      }
    });
    return () => {
      size.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  function goTo(index: number) {
    const list = track.current;
    const card = list?.children[index];
    if (!list || !(card instanceof HTMLElement)) return;
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    list.scrollTo({
      left: card.offsetLeft,
      behavior: reduceMotion ? 'instant' : 'smooth'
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
      ref={section}
      className="team-section"
      aria-labelledby="team-title"
    >
      <div className="team-section__inner">
        <header className="team-section__intro">
          <div>
            <p className="team-section__eyebrow">Equipe Aceffut</p>
            <h2 id="team-title">
              Quem faz a formação <span>acontecer.</span>
            </h2>
          </div>
          <p className="team-section__lead">
            Conheça as pessoas que contribuem para a formação esportiva e o
            desenvolvimento dos atletas, dentro e fora das quadras.
          </p>
        </header>
        <div className="team-section__toolbar">
          {demonstration && (
            <p className="team-section__notice">
              Conteúdo demonstrativo para apresentação institucional. Os perfis
              e retratos são fictícios e não representam a equipe oficial da
              Aceffut.
            </p>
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
          aria-label={
            demonstration ? 'Perfis demonstrativos' : 'Perfis da equipe'
          }
          aria-describedby="team-keyboard"
          tabIndex={0}
          onScroll={updateVisible}
          onKeyDown={handleKey}
        >
          {profiles.map(({ id, name, role, kind, bio, portrait }) => (
            <li key={id} className="team-section__profile">
              <img
                src={portrait.src}
                alt={`Retrato ${kind === 'demonstrative' ? 'fictício ' : ''}de ${name}`}
                width="600"
                height="800"
                loading="lazy"
                decoding="async"
              />
              <h3>{name}</h3>
              <p className="team-section__role">{role}</p>
              <p>{bio}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
