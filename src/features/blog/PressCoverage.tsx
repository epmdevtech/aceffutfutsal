import { gazetaDeToledoCoverage } from '../../data/press';
import { formatDate } from '../../lib/utils';
import { EditorialLink } from './EditorialLinks';

const pressId = 'aceffut-na-midia';
export const pressNavigation = {
  path: `/noticias#${pressId}`,
  label: 'Aceffut na mídia'
};

export function PressCoverage() {
  const { date, href, outlet, title } = gazetaDeToledoCoverage;
  return (
    <section
      id={pressId}
      aria-labelledby="press-title"
      className="mt-12 scroll-mt-28 border-t border-line pt-6"
    >
      <h2
        id="press-title"
        data-reveal="fade-up"
        className="font-[family-name:var(--font-display)] text-3xl leading-tight font-bold text-primary sm:text-4xl"
      >
        {pressNavigation.label}
      </h2>
      <div className="mt-2 flex flex-wrap items-center gap-x-6 border-b border-line py-2">
        <EditorialLink path={href} label={title} />
        <p className="text-sm text-muted" data-reveal="fade-up">
          {outlet} · <time dateTime={date}>{formatDate(date)}</time>
        </p>
      </div>
    </section>
  );
}
