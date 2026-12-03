import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import {
  enrollmentLink,
  type NavigationProps
} from '../../app/site-navigation';

export function Header({ links, pathname }: NavigationProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const mobilePanel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const focusFirstLink = requestAnimationFrame(() => {
      mobilePanel.current?.querySelector<HTMLAnchorElement>('a')?.focus();
    });
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const desktop = window.matchMedia('(min-width: 1280px)');
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setIsMobileMenuOpen(false);
    };
    desktop.addEventListener('change', closeOnDesktop);

    return () => {
      cancelAnimationFrame(focusFirstLink);
      document.body.style.overflow = previousOverflow;
      desktop.removeEventListener('change', closeOnDesktop);
    };
  }, [isMobileMenuOpen]);

  const currentPage = (path: string) =>
    pathname === path ? 'page' : undefined;
  const isActive = (path: string) =>
    pathname === path ||
    (path === '/noticias' && pathname.startsWith('/noticias/'));

  return (
    <header
      className="site-header"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsMobileMenuOpen(false);
        }
      }}
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || !isMobileMenuOpen) return;
        event.preventDefault();
        setIsMobileMenuOpen(false);
        menuButton.current?.focus();
      }}
    >
      <div className="site-header__inner">
        <a className="site-brand" href="/">
          <img
            className="site-brand__crest"
            src="/images/brand/aceff-crest-v2.webp"
            alt=""
            width="136"
            height="136"
          />
          <span className="site-brand__text">
            <span className="site-brand__name">Aceffut</span>
            <span className="site-brand__place">Toledo · Paraná</span>
          </span>
          <span className="sr-only">Página inicial</span>
        </a>

        <nav className="site-nav" aria-label="Navegação Principal">
          {links.map(({ path, label }) => (
            <a
              key={path}
              className="site-nav__link"
              href={path}
              aria-current={currentPage(path)}
              data-active={isActive(path) || undefined}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="site-header__actions">
          <a
            className="site-header__cta"
            href={enrollmentLink.path}
            aria-current={currentPage(enrollmentLink.path)}
          >
            {enrollmentLink.label}
          </a>
          <button
            ref={menuButton}
            type="button"
            className="site-header__menu-button"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            aria-controls="mobile-menu"
            aria-expanded={isMobileMenuOpen}
            aria-label={
              isMobileMenuOpen
                ? 'Fechar menu de navegação'
                : 'Abrir menu de navegação'
            }
          >
            {isMobileMenuOpen ? (
              <X aria-hidden="true" />
            ) : (
              <Menu aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className="site-mobile"
        ref={mobilePanel}
        hidden={!isMobileMenuOpen}
      >
        <nav className="site-mobile__nav" aria-label="Navegação Mobile">
          {links.map(({ path, label }) => (
            <a
              key={path}
              className="site-mobile__link"
              href={path}
              aria-current={currentPage(path)}
              data-active={isActive(path) || undefined}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {label}
            </a>
          ))}
          <a
            className="site-mobile__cta action-primary"
            href={enrollmentLink.path}
            aria-current={currentPage(enrollmentLink.path)}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            {enrollmentLink.label}
          </a>
        </nav>
      </div>
    </header>
  );
}
