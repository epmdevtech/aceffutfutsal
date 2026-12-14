import { pratiContraturnoReport, toledoSeasonReport } from '../../data/press';
import { EditorialLink } from '../blog/EditorialLinks';

// Resumos históricos autorizados para Apoiadores pela SPEC-039.
const impact = [
  {
    title: 'Competições de base',
    period: 'Temporada 2025',
    date: '2025',
    description:
      'A Aceffut conquistou o título Sub-12 do Estadual Novo Futsal Paraná.',
    source: {
      path: toledoSeasonReport.href,
      label: 'Balanço da Prefeitura de Toledo'
    }
  },
  {
    title: 'Futsal no contraturno escolar',
    period: 'Junho de 2024',
    date: '2024-06',
    description:
      'A Prati-Donaduzzi registrou mais de 150 inscritos no projeto de futsal no contraturno escolar nos ginásios do Jardim Europa e do Coopagro, em Toledo.',
    source: {
      path: pratiContraturnoReport.href,
      label: 'Prati-Donaduzzi via Sindusfarma'
    }
  }
];

export function SponsorImpact({ pageHeading }: { pageHeading: boolean }) {
  const Heading = pageHeading ? 'h2' : 'h3';
  const RecordHeading = pageHeading ? 'h3' : 'h4';

  return (
    <section
      aria-labelledby="sponsor-impact-title"
      className="mx-auto mt-16 max-w-6xl text-left sm:mt-20"
    >
      <Heading
        id="sponsor-impact-title"
        className="font-[family-name:var(--font-display)] text-3xl leading-tight font-bold text-primary sm:text-4xl"
      >
        Atuação esportiva e social
      </Heading>
      <div className="mt-4 grid divide-y divide-line border-y border-line md:grid-cols-2 md:divide-x md:divide-y-0">
        {impact.map(({ title, period, date, description, source }) => (
          <article
            key={date}
            className="py-4 md:py-6 md:first:pr-8 md:last:pl-8"
          >
            <time dateTime={date} className="text-sm font-semibold text-muted">
              {period}
            </time>
            <RecordHeading className="mt-1 text-xl font-bold">
              {title}
            </RecordHeading>
            <p
              className="mt-2 max-w-prose leading-relaxed text-foreground"
              data-reveal="fade-up"
            >
              {description}
            </p>
            <div className="mt-1">
              <EditorialLink {...source} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
