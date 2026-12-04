import { Instagram } from 'lucide-react';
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

const headingClass = 'mb-2 text-sm font-bold text-foreground';
const footerLinkClass =
  'inline-flex min-h-11 items-center underline-offset-4 hover:text-accent-hover hover:underline';

export function Footer({
  links,
  pathname,
  transparencyLink,
  preview
}: FooterProps) {
  const mainLocation = locationPoints[0];
  return (
    <footer className="theme-dark border-t border-line bg-background pt-12 pb-10 text-muted">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-line pb-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="flex items-start gap-3">
            <img
              src="/images/brand/logo.webp"
              alt=""
              width="150"
              height="150"
              loading="lazy"
              className="size-12 rounded-panel border border-line object-contain"
            />
            <div>
              <p className="text-xl leading-tight font-bold text-foreground">
                Aceffut
              </p>
              <p className="mt-1 text-sm text-muted">Toledo · Paraná</p>
            </div>
          </div>

          <nav aria-labelledby="footer-navigation">
            <h2 id="footer-navigation" className={headingClass}>
              Navegação
            </h2>
            <ul role="list" className="grid grid-cols-2 gap-x-3 text-sm">
              {[...links, enrollmentLink].map(({ path, label }) => {
                const current = getNavigationCurrent(pathname, path);
                return (
                  <li key={path}>
                    <a
                      href={path}
                      className={`${footerLinkClass}${current ? ' font-semibold text-accent underline' : ''}`}
                      aria-current={current}
                    >
                      {label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div>
            <h2 className={headingClass}>Contato</h2>
            <a
              href="https://www.instagram.com/aceffutfutsal/"
              target="_blank"
              rel="noopener noreferrer"
              className={`${footerLinkClass} gap-2 text-sm text-accent`}
            >
              <Instagram aria-hidden="true" className="size-4" />
              <span className="sr-only">Instagram </span>
              @aceffutfutsal
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
            <address className="mt-1 text-sm leading-relaxed not-italic">
              {mainLocation.street}
              <br />
              {mainLocation.title}
            </address>
            <a className={`${footerLinkClass} text-sm`} href={polesLink.path}>
              {polesLink.label}
            </a>
            <p className="max-w-prose text-sm leading-relaxed">
              Confirme horários e vagas com a Aceffut.
            </p>
          </div>

          <div>
            <h2 className={headingClass}>Institucional</h2>
            <ul role="list" className="text-sm">
              <li>
                <a className={footerLinkClass} href="/sobre#pilares">
                  Pilares da Aceffut
                </a>
              </li>
              {transparencyLink && (
                <li>
                  <a
                    className={footerLinkClass}
                    href={transparencyLink.path}
                    aria-current={getNavigationCurrent(
                      pathname,
                      transparencyLink.path
                    )}
                  >
                    {transparencyLink.label}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        {preview && (
          <p className="mt-5 text-xs text-muted">Prévia de demonstração.</p>
        )}

        <div className="site-footer-credits flex flex-col items-center justify-between gap-3 pt-5 text-xs text-muted sm:flex-row">
          <p>
            © {new Date().getFullYear()} Aceffut. Todos os direitos reservados.
          </p>
          <p>
            Desenvolvido por{' '}
            <a
              href="https://epmdevtech.com.br/"
              target="_blank"
              rel="noopener noreferrer"
              className={`${footerLinkClass} font-semibold whitespace-nowrap text-accent`}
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
