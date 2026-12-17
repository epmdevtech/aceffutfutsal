import {
  type ComponentType,
  type ReactNode,
  type RefObject,
  useEffect,
  useId,
  useRef,
  useState
} from 'react';

interface TimelineEntry {
  title: string;
  content: ReactNode;
}

interface TimelineProps {
  data: readonly TimelineEntry[];
}

type ProgressComponent = ComponentType<{
  target: RefObject<HTMLDivElement | null>;
}>;

export function Timeline({ data }: TimelineProps) {
  const target = useRef<HTMLDivElement>(null);
  const id = useId();
  const [Progress, setProgress] = useState<ProgressComponent | null>(null);

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return;

    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
    let mounted = true;

    function syncMotion() {
      if (!motion.matches) {
        setProgress(null);
        return;
      }

      void import('./timeline-progress')
        .then(({ TimelineProgress }) => {
          if (mounted && motion.matches) setProgress(() => TimelineProgress);
        })
        .catch(() => {
          // The static track stays visible if its enhancement cannot load.
        });
    }

    syncMotion();
    motion.addEventListener('change', syncMotion);
    return () => {
      mounted = false;
      motion.removeEventListener('change', syncMotion);
    };
  }, []);

  return (
    <div className="timeline" ref={target}>
      <div className="timeline-track" aria-hidden="true">
        {Progress && <Progress target={target} />}
      </div>
      {data.map(({ title, content }, index) => {
        const headingId = `${id}-period-${index}`;
        return (
          <section
            key={title}
            className="timeline-period"
            aria-labelledby={headingId}
          >
            <h2
              className="timeline-period-title"
              data-year={/^\d{4}$/.test(title) ? '' : undefined}
              id={headingId}
            >
              {title}
            </h2>
            {content}
          </section>
        );
      })}
    </div>
  );
}
