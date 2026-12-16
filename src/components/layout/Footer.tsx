import { ArrowRight, Instagram, MapPin } from 'lucide-react';
import {
  enrollmentLink,
  getNavigationCurrent,
  polesLink,
  type NavigationLink,
  type NavigationProps
} from '../../app/site-navigation';
import { locationPoints } from '../../data/location';

type FooterProps = NavigationProps & {
  transparencyLink?: NavigationLink;
  preview: boolean;
};

const primaryPaths = new Set([
  '/',
  '/formacao',
  '/galeria',
  enrollmentLink.path
]);
const pillarsLink: NavigationLink = {
  path: '/sobre#pilares',
  label: 'Pilares da Aceffut'
};

export function Footer({
  links,
  pathname,
  transparencyLink,
  preview
}: FooterProps) {
  const mainLocation = locationPoints[0];
  const allLinks = [...links, enrollmentLink];
  const primaryLinks = allLinks.filter(({ path }) => primaryPaths.has(path));
  const institutionalLinks = [
    ...allLinks.filter(({ path }) => !primaryPaths.has(path)),
    pillarsLink,
    ...(transparencyLink ? [transparencyLink] : [])
  ];

  function renderNavigationLink({ path, label }: NavigationLink) {
    const current = getNavigationCurrent(pathname, path);
    return (
      <li key={path}>
        <a className="site-footer__link" href={path} aria-current={current}>
          {label}
        </a>
      </li>
    );
  }

  return (
    <footer className="site-footer" id="site-footer">
      <div className="site-footer__divider" aria-hidden="true">
        <svg
          viewBox="0 0 1440 18"
          preserveAspectRatio="none"
          fill="none"
          focusable="false"
        >
          <path
            d="M0 9H742L760 15H1068L1088 9H1440"
            stroke="currentColor"
            strokeWidth="1.25"
            vectorEffect="non-scaling-stroke"
            data-reveal="line"
            pathLength="1"
          />
          <path
            d="M1088 9L1102 3H1206L1222 9"
            stroke="currentColor"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
            opacity="0.55"
          />
        </svg>
      </div>

      <div className="site-footer__geometry" aria-hidden="true">
        <svg
          className="site-footer__geometry-circle"
          viewBox="0 0 400 400"
          fill="none"
          focusable="false"
        >
          <circle
            cx="220"
            cy="200"
            r="170"
            stroke="currentColor"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M220 20V380"
            stroke="currentColor"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <svg
          className="site-footer__geometry-diagonals"
          viewBox="0 0 220 200"
          fill="none"
          focusable="false"
        >
          <path
            d="M10 190L190 10M40 190L220 10M70 190L250 10"
            stroke="currentColor"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <svg
          className="site-footer__geometry-angular"
          viewBox="0 0 220 160"
          fill="none"
          focusable="false"
        >
          <path
            d="M0 120L100 20H220M100 20V120M100 20L60 60M60 120H180"
            stroke="currentColor"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>

      <div className="site-footer__inner">
        <div className="site-footer__grid">
          <div className="site-footer__identity" data-reveal="fade-up">
            <a className="site-footer__brand" href="/">
              <img
                className="site-footer__crest"
                src="/images/brand/aceff-crest-v2.webp"
                alt=""
                width="136"
                height="136"
                loading="lazy"
                decoding="async"
              />
              <span className="site-footer__brand-text">
                <span className="site-footer__brand-name">Aceffut</span>
                <span className="site-footer__brand-place">
                  Toledo · Paraná
                </span>
              </span>
              <span className="sr-only">Página inicial</span>
            </a>
            <p className="site-footer__description">
              Formação esportiva no futsal para crianças e adolescentes de 5 a
              17 anos.
            </p>
            <a
              className="site-footer__social"
              href="https://www.instagram.com/aceffutfutsal/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram @aceffutfutsal (abre em nova aba)"
            >
              <Instagram
                aria-hidden="true"
                className="site-footer__social-icon"
              />
              <span>@aceffutfutsal</span>
            </a>
          </div>

          <nav
            className="site-footer__navigation"
            aria-labelledby="footer-navigation"
          >
            <h2 id="footer-navigation" className="site-footer__heading">
              Navegação
            </h2>
            <div className="site-footer__nav-groups">
              <ul
                className="site-footer__nav-group"
                role="list"
                data-reveal="fade-in"
              >
                {primaryLinks.map(renderNavigationLink)}
              </ul>
              <ul
                className="site-footer__nav-group"
                role="list"
                data-reveal="fade-in"
              >
                {institutionalLinks.map(renderNavigationLink)}
              </ul>
            </div>
          </nav>

          <div className="site-footer__contacts" data-reveal="fade-in">
            <h2 className="site-footer__heading">Contato</h2>
            <address className="site-footer__address">
              <MapPin
                aria-hidden="true"
                className="site-footer__address-icon"
              />
              <span>
                {mainLocation.street}
                <br />
                {mainLocation.locality}
              </span>
            </address>
            <a
              className="site-footer__link site-footer__poles"
              href={polesLink.path}
            >
              {polesLink.label}
            </a>
            <p className="site-footer__guidance">
              Confirme horários e vagas com a Aceffut.
            </p>
            <a className="site-footer__enrollment" href={enrollmentLink.path}>
              <span>Informações sobre matrículas</span>
              <ArrowRight
                aria-hidden="true"
                className="site-footer__enrollment-arrow"
              />
            </a>
          </div>
        </div>

        {preview && (
          <p className="site-footer__preview">Prévia de demonstração.</p>
        )}

        <div className="site-footer__bottom">
          <p>
            © {new Date().getFullYear()} Aceffut. Todos os direitos reservados.
          </p>
          <p>
            Desenvolvido por{' '}
            <a
              href="https://epmdevtech.com.br/"
              target="_blank"
              rel="noopener noreferrer"
              className="site-footer__credit"
            >
              EPM DevTech
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
