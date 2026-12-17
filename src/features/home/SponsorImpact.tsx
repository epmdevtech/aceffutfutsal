import { ArrowUpRight } from 'lucide-react';
import { PhotoFrame } from '../../components/ui/PhotoFrame';
import { galleryItems } from '../../data/gallery';
import { pratiContraturnoReport, toledoSeasonReport } from '../../data/press';

const impactPhoto = galleryItems.find(
  (photo) => photo.id === 'volta-olimpica' && photo.publicationApproved
);

// Resumos históricos autorizados para Apoiadores pela SPEC-039.
const impact = [
  {
    title: 'Título Sub-12',
    period: 'Temporada 2025',
    date: '2025',
    description:
      'A Aceffut conquistou o título Sub-12 do Estadual Novo Futsal Paraná.',
    source: {
      path: toledoSeasonReport.href,
      label: 'Prefeitura de Toledo'
    }
  },
  {
    title: 'Mais de 150 inscritos',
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
    <section aria-labelledby="sponsor-impact-title" className="sponsor-impact">
      <div className="sponsor-layout sponsor-impact__inner">
        {impactPhoto && (
          <div className="sponsor-impact__photo" data-reveal="fade-in">
            <PhotoFrame>
              <img
                src={impactPhoto.src}
                srcSet={`${impactPhoto.thumbnailSmall} 320w, ${impactPhoto.thumbnail} ${impactPhoto.thumbnailWidth}w, ${impactPhoto.src} ${impactPhoto.width}w`}
                sizes="(min-width: 1288px) 540px, (min-width: 1024px) 43vw, calc(100vw - 3rem)"
                width={impactPhoto.width}
                height={impactPhoto.height}
                alt={impactPhoto.alt}
                style={{
                  objectPosition: impactPhoto.focalPoint
                    ?.map((point) => `${point}%`)
                    .join(' ')
                }}
                loading="lazy"
                decoding="async"
              />
            </PhotoFrame>
          </div>
        )}
        <div>
          <Heading id="sponsor-impact-title">
            Atuação esportiva e social
          </Heading>
          <div className="sponsor-impact__records" data-reveal-group="stagger">
            {impact.map(({ title, period, date, description, source }) => (
              <article key={date} data-reveal-item="">
                <div className="sponsor-impact__record-heading">
                  <RecordHeading>{title}</RecordHeading>
                  <time dateTime={date}>{period}</time>
                </div>
                <p>{description}</p>
                <a href={source.path}>
                  {source.label}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
